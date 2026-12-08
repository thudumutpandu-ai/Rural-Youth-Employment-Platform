const express = require("express");

const router = express.Router();

const {
  getYouthProfile,
  updateYouthProfile,
  getSavedJobs,
  toggleSavedJob
} = require("../controllers/youthController");

const { protect } = require("../middleware/authMiddleware");

// GET YOUTH PROFILE
router.get("/profile", protect, getYouthProfile);

// UPDATE YOUTH PROFILE
router.put("/profile", protect, updateYouthProfile);

// SAVED JOBS
router.get("/saved", protect, getSavedJobs);
router.put("/saved/:jobId", protect, toggleSavedJob);

module.exports = router;
