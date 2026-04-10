const mongoose = require("mongoose");
const Job = require("./JobModule.js");

const createJob = async (req, res) => {
  const Company = require("../profile-backend/empmodule.js");

  try {
    const { title, location, type, experience, salary, applyUrl, description, requirements, employerId } = req.body;

    if (!title || !description || !employerId) {
      return res.status(400).json({
        message: "Required fields missing: title, company, description, employerId"
      });
    }

    const companyProfile = await Company.findOne({ employerId });

    if (!companyProfile) {
      return res.status(400).json({ message: "Create company profile first" });
    }

    const company = companyProfile.companyName;


    const job = await Job.create({
      title: String(title).trim().slice(0, 256),
      company: String(company).trim().slice(0, 180),
      location: String(location || "").trim().slice(0, 180),
      type: String(type || "Full Time").trim().slice(0, 60),
      experience: String(experience || "").trim().slice(0, 60),
      salary: String(salary || "").trim().slice(0, 80),
      applyUrl: String(applyUrl || "").trim().slice(0, 2048),
      description: String(description).trim().slice(0, 5000),
      requirements: String(requirements || "").trim().slice(0, 3000),
      employerId                    // ✅ SAVE IT
    });

    return res.status(201).json({
      message: "Job created successfully",
      job: { id: job._id }
    });

  } catch (error) {
    console.error("CREATE JOB ERROR:", error);
    return res.status(500).json({ message: "Server error while creating job." });
  }
};

const fetchJobs = async (req, res) => {
  try {
    const { id, employerId } = req.query;

    if (!employerId) {
      return res.status(400).json({ message: "employerId required" });
    }

    // Single job (edit page)
    if (id) {
      const job = await Job.findOne({ _id: id, employerId }).lean();
      if (!job) {
        return res.status(404).json({ message: "Job not found" });
      }
      return res.json({ success: true, job });
    }

    // All jobs of logged-in employer
    const jobs = await Job.find({ employerId })
      .sort({ createdAt: -1 })
      .lean();

    res.json({ success: true, jobs });

  } catch (err) {
    console.error("FETCH JOB ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};

const updateJob = async (req, res) => {
  try {
    const { id } = req.params;
    const { employerId } = req.body;

    if (!id || !employerId) {
      return res.status(400).json({ message: "Invalid request" });
    }

    const updated = await Job.findOneAndUpdate(
      { _id: id, employerId },   // 🔒 ownership check
      { $set: req.body },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "Job not found or unauthorized" });
    }

    res.json({ success: true, job: updated });

  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

const deleteJob = async (req, res) => {
  try {
    const { id } = req.params;
    const { employerId } = req.query;

    if (!id || !employerId) {
      return res.status(400).json({ message: "Invalid request" });
    }

    const result = await Job.deleteOne({ _id: id, employerId });

    if (result.deletedCount === 0) {
      return res.status(404).json({ message: "Job not found or unauthorized" });
    }

    res.json({ success: true, message: "Job deleted" });

  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

const getJobCount = async (req, res) => {
  try {
    const { employerId } = req.query;

    if (!employerId) {
      return res.status(400).json({ message: "employerId required" });
    }

    const count = await Job.countDocuments({ employerId });
    res.json({ count });

  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// 🌍 PUBLIC – all jobs for jobseekers
const fetchAllJobs = async (req, res) => {
  try {
    const jobs = await Job.find({})
      .sort({ createdAt: -1 })
      .lean();

    res.status(200).json(jobs);
  } catch (err) {
    console.error("FETCH ALL JOBS ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};

const getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }
    res.json({ job });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};


module.exports = { createJob, fetchJobs, updateJob, deleteJob, getJobCount, fetchAllJobs, getJobById };
