
const mongoose = require("mongoose");
const User = require("../models/User");
const Job = require("../models/Job");

// GET YOUTH PROFILE
exports.getYouthProfile = async (req, res) => {
  try {
    const user = await User.findOne({
      _id: req.user.id,
      role: "youth"
    }).select("-password -password_hash");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "Youth profile not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Youth profile fetched successfully",
      user
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// UPDATE YOUTH PROFILE
exports.updateYouthProfile = async (req, res) => {
  try {
    const allowedFields = [
      "name",
      "phone",
      "education",
      "skills",
      "location"
    ];

    const updates = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    });

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please provide profile details to update"
      });
    }

    const user = await User.findOneAndUpdate(
      {
        _id: req.user.id,
        role: "youth"
      },
      { $set: updates },
      {
        new: true,
        runValidators: true
      }
    ).select("-password -password_hash");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "Youth profile not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Youth profile updated successfully",
      user
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// GET SAVED JOBS
exports.getSavedJobs = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate({
      path: "savedJobs",
      match: { isActive: true }
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    res.status(200).json({
      success: true,
      count: user.savedJobs.length,
      jobs: user.savedJobs
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// SAVE / UNSAVE A JOB (toggle)
exports.toggleSavedJob = async (req, res) => {
  try {
    const { jobId } = req.params;

    if (!mongoose.isValidObjectId(jobId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid job id"
      });
    }

    const job = await Job.findOne({ _id: jobId, isActive: true });

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found"
      });
    }

    const alreadySaved = await User.exists({
      _id: req.user.id,
      savedJobs: job._id
    });

    await User.updateOne(
      { _id: req.user.id },
      alreadySaved
        ? { $pull: { savedJobs: job._id } }
        : { $addToSet: { savedJobs: job._id } }
    );

    res.status(200).json({
      success: true,
      saved: !alreadySaved,
      message: alreadySaved ? "Job removed from saved" : "Job saved"
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
