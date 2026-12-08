
import React, { useCallback, useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  getJobs,
  getMyApplications,
  getNotifications,
  getSavedJobs,
  getYouthProfile,
  updateYouthProfile
} from "../services/api";
import { logout } from "../utils/auth";
import NotificationBell from "../components/NotificationBell";
import { getLocation, isNewJob } from "../utils/jobHelpers";
import "./YouthDashboard.css";
import "../styles/portal.css";

function YouthDashboard() {
  const navigate = useNavigate();

  const [profile, setProfile] = useState(null);
  const [originalProfile, setOriginalProfile] = useState(null);
  const [editing, setEditing] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [summary, setSummary] = useState({
    applications: 0,
    saved: 0,
    unread: 0,
    latestJobs: []
  });

  const loadProfile = useCallback(async () => {
    try {
      const data = await getYouthProfile();

      if (data?.success && data?.user) {
        setProfile(data.user);
        setOriginalProfile(data.user);
        setMessage("");
      } else {
        setMessage(
          data?.message || "Could not load youth profile."
        );
      }
    } catch (error) {
      const status = error.response?.status;

      if (status === 401 || status === 403) {
        logout();
        navigate("/youth/login");
      } else {
        setMessage(
          error.response?.data?.message ||
            error.message ||
            "Unable to load profile. Please try again."
        );
      }
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      setLoading(false);
      navigate("/youth/login");
      return;
    }

    loadProfile();
  }, [navigate, loadProfile]);

  // Counts for the quick cards + latest jobs
  useEffect(() => {
    if (!localStorage.getItem("token")) return;

    const loadSummary = async () => {
      const [applications, saved, notifications, jobs] =
        await Promise.allSettled([
          getMyApplications(),
          getSavedJobs(),
          getNotifications(),
          getJobs()
        ]);

      const value = (result) =>
        result.status === "fulfilled" ? result.value : {};

      setSummary({
        applications: value(applications).count || 0,
        saved: value(saved).count || 0,
        unread: value(notifications).unreadCount || 0,
        latestJobs: (value(jobs).jobs || []).slice(0, 3)
      });
    };

    loadSummary();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setProfile((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handleCancel = () => {
    setProfile(originalProfile);
    setEditing(false);
    setMessage("");
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setMessage("");
    setSaving(true);

    try {
      const data = await updateYouthProfile({
        name: profile.name,
        phone: profile.phone,
        education: profile.education,
        location: profile.location
      });

      if (data?.success) {
        const updatedProfile = data.user || profile;

        setProfile(updatedProfile);
        setOriginalProfile(updatedProfile);
        setEditing(false);
        setMessage(
          data.message || "Profile updated successfully!"
        );
      } else {
        setMessage(
          data?.message || "Profile update failed."
        );
      }
    } catch (error) {
      const status = error.response?.status;

      if (status === 401 || status === 403) {
        logout();
        navigate("/youth/login");
      } else {
        setMessage(
          error.response?.data?.message ||
            error.message ||
            "Profile update failed."
        );
      }
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/youth/login");
  };

  if (loading) {
    return (
      <div className="dashboard-loading">
        Loading your profile...
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="dashboard-loading">
        <h2>Profile not available</h2>
        <p>{message || "Please log in and try again."}</p>
        <button type="button" onClick={() => navigate("/youth/login")}>
          Go to Login
        </button>
        <button type="button" onClick={loadProfile}>
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      <aside className="dashboard-sidebar">
        <h2>🌱 RuralConnect</h2>
        <p className="sidebar-label">YOUTH PORTAL</p>

        <Link to="/">🏠 Home</Link>
        <a href="#profile">👤 My Profile</a>
        <Link to="/jobs">💼 Find Jobs</Link>
        <Link to="/youth/applications">📄 My Applications</Link>
        <Link to="/youth/saved">🔖 Saved Jobs</Link>
        <Link to="/youth/notifications">
          🔔 Notifications{summary.unread > 0 ? ` (${summary.unread})` : ""}
        </Link>

        <button type="button" onClick={handleLogout}>
          ↪ Logout
        </button>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-header">
          <div>
            <h1>Youth Dashboard</h1>
            <p>Welcome to your career journey!</p>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <NotificationBell />

            <div className="dashboard-avatar">
              {profile.name?.charAt(0)?.toUpperCase() || "Y"}
            </div>
          </div>
        </header>

        {message && (
          <div
            className="dashboard-message"
            role="status"
            aria-live="polite"
          >
            {message}
          </div>
        )}

        <section className="welcome-panel">
          <div>
            <span>YOUR FUTURE STARTS HERE</span>
            <h2>Welcome, {profile.name || "Youth Member"}!</h2>
            <p>
              Explore opportunities and build your
              professional future.
            </p>
          </div>
          <div className="welcome-emoji">🚀</div>
        </section>

        <section className="dashboard-stats">
          <div>
            <span>👤</span>
            <h3>Youth Member</h3>
            <p>Account Type</p>
          </div>

          <div>
            <span>🎓</span>
            <h3>{profile.education || "Not added"}</h3>
            <p>Education</p>
          </div>

          <div>
            <span>📍</span>
            <h3>{profile.location || "Not added"}</h3>
            <p>Location</p>
          </div>
        </section>

        <section className="profile-panel" id="profile">
          <div className="profile-heading">
            <div>
              <h2>My Profile</h2>
              <p>Your profile information</p>
            </div>

            {!editing && (
              <button
                type="button"
                onClick={() => {
                  setOriginalProfile(profile);
                  setMessage("");
                  setEditing(true);
                }}
              >
                Edit Profile
              </button>
            )}

            {editing && (
              <button type="button" onClick={handleCancel}>
                Cancel
              </button>
            )}
          </div>

          <form onSubmit={handleUpdate} className="profile-form">
            <div>
              <label htmlFor="profile-name">Full Name</label>
              <input
                id="profile-name"
                name="name"
                value={profile.name || ""}
                onChange={handleChange}
                disabled={!editing || saving}
                required
              />
            </div>

            <div>
              <label htmlFor="profile-email">Email Address</label>
              <input
                id="profile-email"
                type="email"
                value={profile.email || ""}
                disabled
              />
            </div>

            <div>
              <label htmlFor="profile-phone">Phone Number</label>
              <input
                id="profile-phone"
                name="phone"
                type="tel"
                value={profile.phone || ""}
                onChange={handleChange}
                disabled={!editing || saving}
              />
            </div>

            <div>
              <label htmlFor="profile-education">Education</label>
              <input
                id="profile-education"
                name="education"
                value={profile.education || ""}
                onChange={handleChange}
                disabled={!editing || saving}
              />
            </div>

            <div>
              <label htmlFor="profile-location">Location</label>
              <input
                id="profile-location"
                name="location"
                value={profile.location || ""}
                onChange={handleChange}
                disabled={!editing || saving}
              />
            </div>

            {editing && (
              <button
                className="save-profile"
                type="submit"
                disabled={saving}
              >
                {saving ? "Saving..." : "Save Profile Changes"}
              </button>
            )}
          </form>
        </section>

        <section
          className="opportunity-panel"
          id="opportunities"
        >
          <h2>Explore Your Opportunities</h2>
          <p>Browse jobs, track applications and stay updated.</p>

          <div className="quick-grid">
            <Link to="/jobs" className="quick-card">
              <span>💼</span>
              <strong>Find Jobs</strong>
              <small>Browse all categories</small>
            </Link>

            <Link to="/youth/applications" className="quick-card">
              <span>📄</span>
              <strong>{summary.applications}</strong>
              <small>My Applications</small>
            </Link>

            <Link to="/youth/saved" className="quick-card">
              <span>🔖</span>
              <strong>{summary.saved}</strong>
              <small>Saved Jobs</small>
            </Link>

            <Link to="/youth/notifications" className="quick-card">
              <span>🔔</span>
              <strong>{summary.unread}</strong>
              <small>New Notifications</small>
            </Link>
          </div>

          {summary.latestJobs.length > 0 && (
            <div className="latest-jobs">
              <h3>Latest jobs</h3>

              {summary.latestJobs.map((job) => (
                <Link key={job._id} to={`/jobs/${job._id}`}>
                  <span>
                    {job.title}
                    {isNewJob(job) && (
                      <span className="job-new-badge">NEW</span>
                    )}
                  </span>
                  <small>
                    {job.company} · {getLocation(job)}
                  </small>
                </Link>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default YouthDashboard;
