const mongoose = require("mongoose");

const schema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
    unique: true
  },

  fullName: String,
  email: String,

  profilePhoto: String,

  preferences: {
    preferredRole: String,
    preferredLocation: String,
    workMode: String,
    employmentType: String,
    noticePeriod: String,
    openToRelocation: Boolean,
    expectedCTC: String,
    currentCTC: String
  },

  education: {
    level: String,
    degree: String,
    specialization: String,
    startYear: Number,
    passingYear: Number,
    score: String,
    college: String,
    city: String
  },

  skills: {
    primary: [String],
    secondary: [String],
    experienceLevel: String,
    tools: [String],
    highlights: String
  },

  languages: [
    {
      name: String,
      proficiency: String
    }
  ],

  internships: [
    {
      company: String,
      role: String,
      duration: String,
      location: String,
      techStack: [String],
      responsibilities: String,
      achievements: String
    }
  ],

  projects: [
    {
      name: String,
      role: String,
      duration: String,
      techStack: [String],
      liveLink: String,
      repoLink: String,
      description: String
    }
  ],

  summary: {
    headline: String,
    about: String,
    contactEmail: String,
    contactPhone: String,
    linkedin: String,
    github: String,
    portfolio: String
  },

  resume: {
    resumeUrl: String,
    resumeLink: String,
    coverNote: String
  },

  profileCompletion: {
    type: Number,
    default: 0
  },

  isProfileComplete: {
    type: Boolean,
    default: false
  }

}, 
{ timestamps: true },
);

module.exports = mongoose.model("EmployeeProfile", schema);