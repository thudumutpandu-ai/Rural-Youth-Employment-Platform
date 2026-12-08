
const Application = require("../models/Application");
const Job = require("../models/Job");

// APPLY FOR A JOB
const applyForJob = async (req, res) => {
  try {
    const { jobId } = req.params;
    const { coverLetter, experience } = req.body;

    // Logged-in youth details
    const userId = req.user.id || req.user._id;

    const youth = await require("../models/User").findById(userId);

    if (!youth) {
      return res.status(404).json({
        success: false,
        message: "Youth account not found"
      });
    }

    if (youth.role !== "youth") {
      return res.status(403).json({
        success: false,
        message: "Only youth users can apply for jobs"
      });
    }

    // Check job
    const job = await Job.findOne({
      _id: jobId,
      isActive: true
    });

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found or no longer active"
      });
    }

    // Prevent duplicate applications
    const existingApplication = await Application.findOne({
      youth: youth._id,
      job: job._id
    });

    if (existingApplication) {
      return res.status(400).json({
        success: false,
        message: "You have already applied for this job"
      });
    }

    // Create application
    const application = await Application.create({
      youth: youth._id,
      job: job._id,
      fullName: youth.name,
      email: youth.email,
      phone: youth.phone,
      education: youth.education,
      skills: Array.isArray(youth.skills)
        ? youth.skills.join(", ")
        : youth.skills || "",
      experience: experience || "Fresher",
      coverLetter: coverLetter || ""
    });

    res.status(201).json({
      success: true,
      message: "Job application submitted successfully!",
      application
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Application submission failed",
      error: error.message
    });
  }
};


// GET MY APPLICATIONS
const getMyApplications = async (req, res) => {
  try {
    const userId = req.user.id || req.user._id;

    const applications = await Application.find({
      youth: userId
    })
      .populate("job")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: applications.length,
      applications
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to fetch applications",
      error: error.message
    });
  }
};


module.exports = {
  applyForJob,
  getMyApplications
};
