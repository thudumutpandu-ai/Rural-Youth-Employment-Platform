
const express = require("express");

const router = express.Router();

const {
  register,
  login,
  getProfile
} = require("../controllers/authController");

const { protect } = require("../middleware/authMiddleware");

// Registration API
router.post("/register", register);

// Login API
router.post("/login", login);

// User Profile API
router.get("/profile", protect, getProfile);

module.exports = router;
