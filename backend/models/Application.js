
const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
  {
    youth: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    job: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Job",
      required: true
    },

    fullName: {
      type: String,
      required: true
    },

    email: {
      type: String,
      required: true
    },

    phone: {
      type: String,
      required: true
    },

    education: {
      type: String,
      default: ""
    },

    experience: {
      type: String,
      default: "Fresher"
    },

    skills: {
      type: String,
      default: ""
    },

    coverLetter: {
      type: String,
      default: ""
    },

    status: {
      type: String,
      enum: ["Pending", "Accepted", "Rejected"],
      default: "Pending"
    }
  },
  {
    timestamps: true
  }
);

// One youth cannot apply to the same job twice
applicationSchema.index(
  { youth: 1, job: 1 },
  { unique: true }
);

module.exports = mongoose.model("Application", applicationSchema);
