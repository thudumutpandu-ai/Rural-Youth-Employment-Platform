import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AppNavbar from "../components/AppNavbar";
import { getNotifications, markNotificationsRead } from "../services/api";
import { timeAgo } from "../utils/jobHelpers";
import "../styles/portal.css";

export default function YouthNotifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      try {
        const data = await getNotifications();

        if (cancelled) return;

        // Keep the "new" highlight on screen for this visit ...
        setNotifications(data.notifications || []);

        // ... but mark everything as read so the bell clears
        if ((data.unreadCount || 0) > 0) {
          await markNotificationsRead();
          window.dispatchEvent(new Event("notifications-read"));
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err.response?.data?.message || "Unable to load notifications."
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    load();

    return () => {
      cancelled = true;
    };
  }, []);

  const newCount = notifications.filter((item) => item.isNew).length;

  return (
    <div className="portal-page">
      <AppNavbar />

      <main className="portal-container">
        <div className="portal-heading">
          <div>
            <span>STAY UPDATED</span>
            <h1>Notifications</h1>
            <p>
              {newCount > 0
                ? `${newCount} new update${newCount > 1 ? "s" : ""} since your last visit.`
                : "New jobs and application updates appear here."}
            </p>
          </div>

          <Link to="/jobs" className="portal-button">
            Browse Jobs →
          </Link>
        </div>

        {error && <div className="portal-error">{error}</div>}

        {loading ? (
          <div className="portal-loading">Loading notifications...</div>
        ) : notifications.length === 0 && !error ? (
          <div className="portal-empty">
            <div className="big-icon">🔔</div>
            <h3>No notifications yet</h3>
            <p>When new jobs are posted, you will see them here.</p>
          </div>
        ) : (
          <div className="notification-list">
            {notifications.map((item) => {
              const content = (
                <>
                  <div className="notification-icon">
                    {item.type === "new_job" ? "💼" : "📬"}
                  </div>

                  <div className="notification-body">
                    <strong>{item.title}</strong>
                    <p>{item.message}</p>
                    <small>{timeAgo(item.createdAt)}</small>
                  </div>

                  {item.isNew && <span className="new-pill">NEW</span>}
                </>
              );

              const className = `notification-item ${item.isNew ? "unread" : ""}`;

              return item.jobId ? (
                <Link
                  key={item.id}
                  to={`/jobs/${item.jobId}`}
                  className={className}
                >
                  {content}
                </Link>
              ) : (
                <div key={item.id} className={className}>
                  {content}
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
