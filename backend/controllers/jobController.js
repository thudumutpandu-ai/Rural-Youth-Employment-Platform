const Job = require("../models/Job");

const JOB_TYPES = [
  "Full-time",
  "Part-time",
  "Contract",
  "Internship",
  "Remote",
  "Local"
];

// GET ALL JOBS (login required - see routes/jobRoutes.js)
const getJobs = async (req, res) => {
  try {
    const { search, location, jobType } = req.query;

    const filter = { isActive: true };
    const and = [];

    if (jobType && jobType !== "All") {
      filter.jobType = jobType;
    }

    if (search) {
      and.push({
        $or: [
          { title: { $regex: search, $options: "i" } },
          { company: { $regex: search, $options: "i" } },
          { description: { $regex: search, $options: "i" } },
          { skills: { $regex: search, $options: "i" } }
        ]
      });
    }

    if (location) {
      and.push({
        $or: [
          { "location.village": { $regex: location, $options: "i" } },
          { "location.city": { $regex: location, $options: "i" } },
          { "location.district": { $regex: location, $options: "i" } },
          { "location.state": { $regex: location, $options: "i" } },
          { "location.address": { $regex: location, $options: "i" } }
        ]
      });
    }

    if (and.length > 0) {
      filter.$and = and;
    }

    const jobs = await Job.find(filter).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: jobs.length,
      jobs
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to fetch jobs",
      error: error.message
    });
  }
};

// GET SINGLE JOB (login required)
const getJobById = async (req, res) => {
  try {
    const job = await Job.findOne({
      _id: req.params.id,
      isActive: true
    });

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found"
      });
    }

    res.status(200).json({
      success: true,
      job
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to fetch job",
      error: error.message
    });
  }
};

// POST A NEW JOB (employer / admin only)
// Newly posted jobs automatically show up in every youth's notifications.
const createJob = async (req, res) => {
  try {
    const {
      title,
      company,
      description,
      location,
      salaryMin,
      salaryMax,
      jobType,
      qualification,
      skills,
      vacancies,
      contactEmail
    } = req.body;

    if (!title || !company || !description) {
      return res.status(400).json({
        success: false,
        message: "Title, company and description are required"
      });
    }

    if (jobType && !JOB_TYPES.includes(jobType)) {
      return res.status(400).json({
        success: false,
        message: `Job type must be one of: ${JOB_TYPES.join(", ")}`
      });
    }

    const skillList = Array.isArray(skills)
      ? skills
      : String(skills || "")
          .split(",")
          .map((skill) => skill.trim())
          .filter(Boolean);

    const job = await Job.create({
      title,
      company,
      description,
      location:
        typeof location === "string" ? { address: location } : location,
      salaryMin,
      salaryMax,
      jobType: jobType || "Full-time",
      qualification,
      skills: skillList,
      vacancies,
      contactEmail
    });

    res.status(201).json({
      success: true,
      message: "Job posted successfully",
      job
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to post job",
      error: error.message
    });
  }
};

module.exports = {
  getJobs,
  getJobById,
  createJob
};
