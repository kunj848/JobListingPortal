const mongoose = require("mongoose");
const User = require("./empmodule");

const newCompany = async (req, res) => {

  console.log("CREATE BODY:", req.body);

  try {
    const {
      companyName,
      industry,
      companySize,
      location,
      website,
      hrName,
      email,
      phoneNumber,
      foundedOn,
      about
    } = req.body;


    if (!employerId || !mongoose.Types.ObjectId.isValid(employerId)) {
      return res.status(401).json({
        message: "Invalid employer session"
      });
    }

    const existing = await User.findOne({ employerId });
    if (existing) {
      return res.status(400).json({
        message: "Profile already exists"
      });
    }

    if (!companyName || !industry || !companySize || !location || !website || !hrName || !email || !phoneNumber || !foundedOn || !about) {
      return res.status(400).json({
        message: "All fields are required."
      });
    }

    const cexist = await User.findOne({ companyName });
    if (cexist) {
      return res.status(400).json({
        message: "Company by this name already exists"
      });
    }

    const mailExist = await User.findOne({ email });
    if (mailExist) {
      return res.status(400).json({
        message: "Mail already registered."
      });
    }

    const phoneExist = await User.findOne({ phoneNumber });
    if (phoneExist) {
      return res.status(400).json({
        message: "Phone Number already registered."
      });
    }

    const company = await User.create({
      employerId: new mongoose.Types.ObjectId(employerId),
      companyName,
      industry,
      companySize,
      location,
      website,
      hrName,
      email,
      phoneNumber: Number(phoneNumber),
      foundedOn: new Date(foundedOn),
      about
    });


    res.status(201).json({
      message: "Company registered Successfully.",
      company: {
        id: company._id,
        companyName: company.companyName,
        email: company.email,
      },
    });
  } catch (e) {
    console.error("Signup error:", e);
    res.status(500).json({
      message: e.message || "Server error"
    });
  }
};

const fetchCompany = async (req, res) => {
  try {

    const { employerId } = req.query;

    if (!employerId) {
      return res.status(401).json({ message: "Unauthorized employer" });
    }

    // ✅ Increment impressions + return updated doc
    const company = await User.findOneAndUpdate(
      { employerId: new mongoose.Types.ObjectId(employerId) },
      { $inc: { impressions: 1 } },
      { new: true }
    );

    res.status(200).json({
      success: true,
      company
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};



const updateCompany = async (req, res) => {
  console.log("UPDATE BODY:", req.body);

  try {
    const { id } = req.params;

    const {
      companyName,
      industry,
      companySize,
      location,
      website,
      hrName,
      email,
      phoneNumber,
      foundedOn,
      about
    } = req.body;

    const company = await User.findById(id);

    if (!company) {
      return res.status(404).json({
        success: false,
        message: "Company not found"
      });
    }

    // Update fields only if provided
    if (companyName !== undefined) company.companyName = companyName;
    if (industry !== undefined) company.industry = industry;
    if (companySize !== undefined) company.companySize = companySize;
    if (location !== undefined) company.location = location;
    if (website !== undefined) company.website = website;
    if (hrName !== undefined) company.hrName = hrName;
    if (email !== undefined) company.email = email;
    if (phoneNumber !== undefined) company.phoneNumber = phoneNumber;
    if (about !== undefined) company.about = about;

    if (foundedOn !== undefined) {
      company.foundedOn = new Date(foundedOn);
    }


    const updatedCompany = await company.save();

    res.status(200).json({
      success: true,
      message: "Company profile updated successfully",
      company: updatedCompany
    });

  } catch (error) {
    console.error("UPDATE COMPANY ERROR:", error);
    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};

const deleteCompany = async (req, res) => {
  try {
    const { id } = req.params;

    const company = await User.findById(id);

    if (!company) {
      return res.status(404).json({
        success: false,
        message: "Company not found"
      });
    }

    await company.deleteOne();

    res.status(200).json({
      success: true,
      message: "Company deleted successfully"
    });

  } catch (error) {
    console.error("DELETE COMPANY ERROR:", error);
    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};

const getCompanyImpressions = async (req, res) => {
  try {

    const { employerId } = req.query;

    const company = await User.findOne({ employerId });

    res.json({
      count: company?.impressions || 0
    });

  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};


module.exports = { newCompany, fetchCompany, updateCompany, deleteCompany, getCompanyImpressions };