const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema({
  jobId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true
  },

  employerId: {
  type: mongoose.Schema.Types.ObjectId,
  required: true
},

  jobTitle: {
    type: String,
    required: true
  },
  companyName: {
    type: String,
    required: true
  },

  applicantId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true
  },
  applicantName: {
    type: String,
    required: true
  },
  applicantEmail: {
    type: String,
    required: true
  },

applicantPhone: {
  type: String,
  default: ""
},

resumeUrl: {
  type: String,
  default: ""
},


  resumeBase64: {
    type: String,
    required: true
  },
  coverLetter: {
    type: String,
    default: ""
  },

  status: {
    type: String,
    enum: ["Applied", "Reviewed", "Selected", "Rejected", "Withdrawn"],
    default: "Applied"
  },

  appliedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Application", applicationSchema);
