const { mongoose } = require("mongoose");

const JobSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 256 },
    company: { type: String, required: true, trim: true, maxlength: 180 },
    location: { type: String, default: '', maxlength: 180 },
    type: { type: String, default: 'Full Time', maxlength: 60 },
    experience: { type: String, default: '', maxlength: 60 },
    salary: { type: String, default: '', maxlength: 80 },
    applyUrl: { type: String, default: '', maxlength: 2048 },
    description: { type: String, required: true, maxlength: 5000 },
    requirements: { type: String, default: '', maxlength: 3000 },
    // Optional: reference to employer user
    employerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: false },
  },
  { timestamps: true, collection: 'job_portal_jobs' }
);

JobSchema.index({ company: 1 });
JobSchema.index({ title: 1 });

module.exports = mongoose.model('Job', JobSchema);
