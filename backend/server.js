
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const requiredEnvironmentVariables = ["MONGODB_URI", "JWT_SECRET"];
const missingEnvironmentVariables = requiredEnvironmentVariables.filter(
  (name) => !process.env[name]
);

if (missingEnvironmentVariables.length > 0) {
  console.error(
    `Missing required environment variable(s): ${missingEnvironmentVariables.join(", ")}`
  );
  process.exit(1);
}

const connectDB = require("./config/db");

const app = express();

// ================================
// CORS CONFIGURATION
// ================================


const allowedOrigins = [
  "http://localhost:3002",
  "http://localhost:3000",
  "https://rural-youth-employment-platform.onrender.com"
];

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("CORS blocked: " + origin));
    }
  },
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

// ================================
// MIDDLEWARE
// ================================

app.use(express.json());

// ================================
// HOME ROUTE
// ================================

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Rural Youth Employment Platform API is running!"
  });
});

// ================================
// HEALTH CHECK
// ================================

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Backend is working successfully"
  });
});

// ================================
// AUTHENTICATION ROUTES
// ================================

app.use("/api/auth", require("./routes/authRoutes"));

// ================================
// YOUTH ROUTES
// ================================

app.use("/api/youth", require("./routes/youthRoutes"));

// ================================
// JOB ROUTES
// ================================

app.use("/api/jobs", require("./routes/jobRoutes"));

// ================================
// APPLICATION ROUTES
// ================================

app.use("/api/applications", require("./routes/applicationRoutes"));

// ================================
// NOTIFICATION ROUTES
// ================================

app.use("/api/notifications", require("./routes/notificationRoutes"));

// ================================
// INVALID ROUTE HANDLER
// ================================

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`
  });
});

// ================================
// ERROR HANDLER
// ================================

app.use((err, req, res, next) => {
  console.error("Server Error:", err.message);

  res.status(500).json({
    success: false,
    message: err.message || "Internal Server Error"
  });
});

// ================================
// SERVER START
// ================================

const startServer = async () => {
  try {
    await connectDB();

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log("=================================");
      console.log("RURAL YOUTH EMPLOYMENT PLATFORM");
      console.log("=================================");
      console.log(`Server running at http://localhost:${PORT}`);
      console.log("MongoDB connection ready");
      console.log("Authentication API ready");
      console.log("Youth Profile API ready");
      console.log("Jobs + Notifications API ready");
      console.log("CORS configured for frontend ports 3000 and 3002");
      console.log("=================================");
    });

  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
