
const express = require("express");
const router = express.Router();

const {
  applyForJob,
  getMyApplications
} = require("../controllers/applicationController");

const { protect } = require("../middleware/authMiddleware");

// Apply for a job
router.post("/:jobId/apply", protect, applyForJob);

// Get logged-in youth applications
router.get("/my-applications", protect, getMyApplications);

module.exports = router;
