const express = require("express");
const router = express.Router();
const CompanyProfile = require("./profile-backend/empmodule.js");

router.get("/company/count", async (req, res) => {
  try {
    const { employerId } = req.query;

    if (!employerId) {
      return res.status(400).json({ message: "employerId required" });
    }

    const count = await CompanyProfile.countDocuments({ employerId });
    res.json({ count });

  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// Imports
const signupController = require("./SignUp/controller");
const loginController = require("./SignUp/loginController.js");
const empProfile = require("./profile-backend/empcontroller");
const jobProfile = require("./profile-backend/jobcontroller");
const jobCreation = require("./JobListing-backend/jobsController.js");
const applicationController = require("./JobListing-backend/jobAppController.js");

// SIGNUP
router.post("/signup", signupController.newUser);
router.get("/settings/:id", signupController.getEmployerSettings);
router.put("/deactivate/:id", signupController.deactivateAccount);
router.delete("/delete/:id", signupController.deleteAccount);
router.put("/change-password", signupController.changePassword);
router.put("/twofactor", signupController.toggleTwoFactor);

//login
router.post("/login/send-otp", loginController.sendLoginOtp);
router.post("/login/verify-otp", loginController.verifyLoginOtp);

//Employer Profile
router.post("/company/create", empProfile.newCompany);
router.get("/company/fetch", empProfile.fetchCompany);
router.put("/company/update/:id", empProfile.updateCompany);
router.delete("/company/delete/:id", empProfile.deleteCompany);
router.get("/company/impressions", empProfile.getCompanyImpressions);

//Jobseeker Profile
router.post("/jobseeker/profile", jobProfile.upload.single("resume"), jobProfile.saveProfile);
router.get("/jobseeker/profile/:userId", jobProfile.getProfile);

//job creation
router.post("/company/jobcreation", jobCreation.createJob);
router.get("/company/jobfetch", jobCreation.fetchJobs);
router.put("/company/jobupdate/:id", jobCreation.updateJob);
router.delete("/company/jobdelete/:id", jobCreation.deleteJob);
router.get("/company/jobcount", jobCreation.getJobCount);
router.get("/jobs", jobCreation.fetchAllJobs);
router.get("/company/job/:id", jobCreation.getJobById);

//job application
router.post("/applications/apply", applicationController.applyForJob);
router.get("/applications/my/:userId", applicationController.getMyApplications);
router.put("/applications/withdraw/:id", applicationController.withdrawApplication);

// applicant profile for employer view
router.get("/applications/:id/profile", applicationController.getApplicantProfile);


// Employer
router.get("/applications/job/:jobId", applicationController.getApplicationsByJob);
router.put("/applications/status/:id", applicationController.updateApplicationStatus);
router.get("/applications/count",applicationController.getApplicationCountForEmployer);
router.get("/applications/employer/:employerId", applicationController.getApplicationsForEmployer);
router.delete("/applications/delete/:id", applicationController.deleteApplication);

// export
module.exports = router;
