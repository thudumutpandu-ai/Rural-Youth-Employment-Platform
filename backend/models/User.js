const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true
    },

    phone: {
      type: String,
      required: true
    },

    password: {
      type: String,
      required: true
    },

    role: {
      type: String,
      enum: ["youth", "employer", "admin"],
      default: "youth"
    },

    education: {
      type: String,
      default: ""
    },

    skills: {
      type: [String],
      default: []
    },

    location: {
      type: String,
      default: ""
    },

    // Jobs the youth has bookmarked
    savedJobs: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Job"
      }
    ],

    // Last time the user opened / cleared the notifications page.
    // Anything newer than this is shown as "new".
    notificationsSeenAt: {
      type: Date,
      default: null
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("User", userSchema);
