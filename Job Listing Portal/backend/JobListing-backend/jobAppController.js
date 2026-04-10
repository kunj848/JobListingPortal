const Application = require("./jobAppModule.js");
const Job = require("../JobListing-backend/JobModule.js");
const Profile = require("../profile-backend/jobmodule.js");

/**
 * APPLY FOR A JOB
 * POST /users/applications/apply
 */
const applyForJob = async (req, res) => {
console.log("APPLY BODY:", req.body);

  try {

    const { jobId, applicantId } = req.body;

    if (!jobId || !applicantId) {
      return res.status(400).json({ ok:false, message:"Missing fields" });
    }

    const job = await Job.findById(jobId);
    if (!job) return res.status(404).json({ ok:false, message:"Job not found" });

    const profile = await Profile.findOne({ userId: applicantId });

    if (!profile) {
      return res.status(400).json({
        ok:false,
        message:"Complete your profile before applying"
      });
    }

    const alreadyApplied = await Application.findOne({ jobId, applicantId });
    if (alreadyApplied) return res.status(409).json({ ok:false, message:"Already applied" });

    const application = await Application.create({

      jobId: job._id,
      employerId: job.employerId,
      jobTitle: job.title,
      companyName: job.company,

      applicantId,

      applicantName: profile.fullName,
      applicantEmail: profile.email || profile.summary?.contactEmail || "",
      applicantPhone: profile.summary?.contactPhone || "",

      resumeUrl: profile.resume?.resumeUrl || "",
      resumeBase64: "N/A",

      status:"Applied"

    });

    res.json({ ok:true, application });

  } catch(err){
res.status(500).send(err.toString());
}
};

/**
 * GET APPLICATIONS FOR LOGGED-IN JOBSEEKER
 * GET /users/applications/my/:userId
 */
const getMyApplications = async (req, res) => {
  try {
    const { userId } = req.params;

    const applications = await Application.find({
      applicantId: userId
    }).sort({ appliedAt: -1 });

    res.json({
      ok: true,
      applications
    });

  } catch (err) {
    console.error("GET APPLICATIONS ERROR:", err);
    res.status(500).json({
      ok: false,
      message: "Server error"
    });
  }
};

/**
 * GET APPLICATIONS FOR A JOB (EMPLOYER)
 * GET /users/applications/job/:jobId
 */
const getApplicationsByJob = async (req, res) => {
  try {
    const { jobId } = req.params;

    const applications = await Application.find({ jobId });

    res.json({
      ok: true,
      applications
    });

  } catch (err) {
    console.error("GET JOB APPLICATIONS ERROR:", err);
    res.status(500).json({
      ok: false,
      message: "Server error"
    });
  }
};

/**
 * UPDATE APPLICATION STATUS
 * PUT /users/applications/status/:id
 */
const updateApplicationStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const application = await Application.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    res.json({
      ok: true,
      application
    });

  } catch (err) {
    console.error("UPDATE STATUS ERROR:", err);
    res.status(500).json({
      ok: false,
      message: "Server error"
    });
  }
};

/**
 * GET TOTAL APPLICATION COUNT FOR EMPLOYER
 * GET /users/applications/count?employerId=xxx
 */
const getApplicationCountForEmployer = async (req, res) => {
  try {
    const { employerId } = req.query;

    if (!employerId) {
      return res.status(400).json({ message: "employerId required" });
    }

    const count = await Application.countDocuments({
  employerId,
  status: { $nin: ["Withdrawn", "Rejected"] }
});


    res.json({ ok: true, count });

  } catch (err) {
    console.error("APPLICATION COUNT ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * WITHDRAW APPLICATION (JOBSEEKER)
 * PUT /users/applications/withdraw/:id
 */
const withdrawApplication = async (req, res) => {
  try {
    const { id } = req.params;

    console.log("Withdraw request for:", id);

    const application = await Application.findByIdAndUpdate(
      id,
      { status: "Withdrawn" },
      { new: true, runValidators: true }
    );

    if (!application) {
      return res.status(404).json({
        ok: false,
        message: "Application not found"
      });
    }

    res.json({
      ok: true,
      message: "Application withdrawn",
      application
    });

  } catch (err) {

    // 🔥 THIS shows REAL error
    console.error("WITHDRAW ERROR FULL:", err);

    res.status(500).json({
      ok: false,
      message: err.message,       // <-- send real message
      stack: err.stack           // <-- optional (remove later)
    });
  }
};



/**
 * GET APPLICANT PROFILE FOR AN APPLICATION (EMPLOYER VIEW)
 * GET /users/applications/:id/profile?employerId=xxx
 */
const getApplicantProfile = async (req, res) => {
  try {
    const { id } = req.params;
    const { employerId } = req.query;

    const application = await Application.findById(id);
    if (!application) {
      return res.status(404).json({ ok: false, message: "Application not found" });
    }

    // If employerId provided, ensure the requester owns this application
    if (employerId && application.employerId.toString() !== employerId) {
      return res.status(403).json({ ok: false, message: "Forbidden" });
    }

    // Fetch the jobseeker profile
    const profile = await Profile.findOne({ userId: application.applicantId });

    return res.json({ ok: true, application, profile });

  } catch (err) {
    console.error("GET APPLICANT PROFILE ERROR:", err);
    res.status(500).json({ ok: false, message: "Server error" });
  }
};

/**
 * GET APPLICATIONS FOR LOGGED-IN EMPLOYER
 * GET /users/applications/employer/:employerId
 */
const getApplicationsForEmployer = async (req, res) => {
  try {

    const { employerId } = req.params;

    const applications = await Application.find({
      employerId,
      status: { $nin: ["Withdrawn", "Rejected"] }
    }).sort({ appliedAt: -1 });

    res.json(applications);

  } catch (err) {
    console.error("EMPLOYER APPLICATIONS ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};

const deleteApplication = async (req,res)=>{
try{
await Application.findByIdAndDelete(req.params.id);
res.json({ok:true});
}catch(err){
res.status(500).json({ok:false});
}
};

module.exports = {
  applyForJob,
  getMyApplications,
  getApplicationsByJob,
  updateApplicationStatus,
  getApplicationCountForEmployer,
  withdrawApplication,
  getApplicantProfile,
  getApplicationsForEmployer,
  deleteApplication
};
