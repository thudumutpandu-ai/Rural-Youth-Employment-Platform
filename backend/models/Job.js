
const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  company: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  location: {
    village: String,
    city: String,
    district: String,
    state: String,
    address: String
  },
  salaryMin: Number,
  salaryMax: Number,
  jobType: {
    type: String,
    default: "Full-time"
  },
  qualification: String,
  skills: [String],
  vacancies: Number,
  contactEmail: String,
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model("Job", jobSchema);
