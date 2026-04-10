const Profile = require("./jobmodule");
const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({
  destination: "uploads/resumes",
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage });

// ================================
// CREATE OR UPDATE PROFILE (C + U)
// ================================
const saveProfile = async (req, res) => {
  try {
    const { userId } = req.body;

    if (!userId) {
      return res.status(400).json({
        success: false,
        message: "userId is required"
      });
    }

    let profile = await Profile.findOne({ userId });

    // ================= UPDATE =================
    if (profile) {

      Object.assign(profile, req.body);

      // ✅ ADD HERE (STEP 2)
      if (req.file) {
        profile.resume = profile.resume || {};
        profile.resume.resumeUrl = `/uploads/resumes/${req.file.filename}`;
      }


      await profile.save();

      return res.status(200).json({
        success: true,
        operation: "update",
        message: "Profile updated successfully",
        profile
      });
    }

    // ================= CREATE =================
    profile = new Profile(req.body);

    // ✅ ADD HERE TOO (STEP 2)
    if (req.file) {
      profile.resume = profile.resume || {};
      profile.resume.resumeUrl = `/uploads/resumes/${req.file.filename}`;
    }


    await profile.save();

    res.status(201).json({
      success: true,
      operation: "create",
      message: "Profile created successfully",
      profile
    });

  } catch (error) {
    console.error("SAVE PROFILE ERROR:", error);
    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};


const getProfile = async (req, res) => {
  try {
    const { userId } = req.params;

    const profile = await Profile.findOne({ userId });

    res.json(profile);

  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { saveProfile, getProfile, upload };
