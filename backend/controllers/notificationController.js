const Job = require("../models/Job");
const User = require("../models/User");
const Application = require("../models/Application");

// How far back notifications are shown
const RECENT_DAYS = 30;

const placeOf = (job) => {
  const loc = job.location || {};

  return (
    [loc.village, loc.city, loc.district].filter(Boolean)[0] ||
    loc.address ||
    ""
  );
};

// GET /api/notifications
// New jobs + application status updates for the logged-in user.
// Nothing needs to be "sent": any job added to the database (API, seed
// script or MongoDB Compass) becomes a notification automatically.
exports.getNotifications = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select(
      "notificationsSeenAt createdAt"
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    const seenAt = user.notificationsSeenAt || user.createdAt;
    const since = new Date(Date.now() - RECENT_DAYS * 24 * 60 * 60 * 1000);

    const [jobs, applications] = await Promise.all([
      Job.find({ isActive: true, createdAt: { $gte: since } })
        .sort({ createdAt: -1 })
        .limit(30)
        .select("title company jobType location createdAt"),

      Application.find({
        youth: user._id,
        status: { $in: ["Accepted", "Rejected"] },
        updatedAt: { $gte: since }
      })
        .sort({ updatedAt: -1 })
        .limit(20)
        .populate("job", "title company")
    ]);

    const jobNotifications = jobs.map((job) => {
      const place = placeOf(job);

      return {
        id: `job-${job._id}`,
        type: "new_job",
        title: `New job: ${job.title}`,
        message: `${job.company} is hiring (${job.jobType})${
          place ? ` in ${place}` : ""
        }.`,
        jobId: job._id,
        createdAt: job.createdAt,
        isNew: job.createdAt > seenAt
      };
    });

    const applicationNotifications = applications.map((item) => ({
      id: `application-${item._id}`,
      type: "application_status",
      title: `Application ${item.status.toLowerCase()}`,
      message: item.job
        ? `Your application for ${item.job.title} at ${item.job.company} was ${item.status.toLowerCase()}.`
        : `Your application was ${item.status.toLowerCase()}.`,
      jobId: item.job ? item.job._id : null,
      createdAt: item.updatedAt,
      isNew: item.updatedAt > seenAt
    }));

    const notifications = [
      ...jobNotifications,
      ...applicationNotifications
    ].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    res.status(200).json({
      success: true,
      unreadCount: notifications.filter((item) => item.isNew).length,
      notifications
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to load notifications",
      error: error.message
    });
  }
};

// PUT /api/notifications/read  - mark everything as seen
exports.markNotificationsRead = async (req, res) => {
  try {
    await User.findByIdAndUpdate(req.user.id, {
      notificationsSeenAt: new Date()
    });

    res.status(200).json({
      success: true,
      message: "Notifications marked as read"
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to update notifications",
      error: error.message
    });
  }
};
