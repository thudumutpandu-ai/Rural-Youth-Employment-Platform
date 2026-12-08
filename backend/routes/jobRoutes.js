const express = require("express");
const router = express.Router();

const {
  getJobs,
  getJobById,
  createJob
} = require("../controllers/jobController");

const { protect, authorize } = require("../middleware/authMiddleware");

// Jobs are visible only after login
router.get("/", protect, getJobs);
router.get("/:id", protect, getJobById);

// Only employers / admins can post new jobs
router.post("/", protect, authorize("employer", "admin"), createJob);

module.exports = router;
