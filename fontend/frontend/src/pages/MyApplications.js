import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AppNavbar from "../components/AppNavbar";
import { getMyApplications } from "../services/api";
import { getLocation, timeAgo } from "../utils/jobHelpers";
import "../styles/portal.css";

export default function MyApplications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getMyApplications();
        setApplications(data.applications || []);
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load your applications."
        );
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  return (
    <div className="portal-page">
      <AppNavbar />

      <main className="portal-container">
        <div className="portal-heading">
          <div>
            <span>TRACK YOUR PROGRESS</span>
            <h1>My Applications</h1>
            <p>{applications.length} job application(s) submitted.</p>
          </div>

          <Link to="/jobs" className="portal-button">
            Find More Jobs →
          </Link>
        </div>

        {error && <div className="portal-error">{error}</div>}

        {loading ? (
          <div className="portal-loading">Loading your applications...</div>
        ) : applications.length === 0 && !error ? (
          <div className="portal-empty">
            <div className="big-icon">📄</div>
            <h3>No applications yet</h3>
            <p>Apply for a job and it will show up here with its status.</p>
            <Link to="/jobs" className="portal-button">
              Browse Jobs
            </Link>
          </div>
        ) : (
          <div className="portal-card-list">
            {applications.map((item) => {
              const job = item.job;
              const status = (item.status || "Pending").toLowerCase();

              return (
                <article className="portal-job-card" key={item._id}>
                  <div>
                    <h3>{job?.title || "Job no longer available"}</h3>
                    <p>
                      {job
                        ? `${job.company} · ${getLocation(job)}`
                        : "This job has been removed."}
                    </p>
                    <small>Applied {timeAgo(item.createdAt)}</small>
                  </div>

                  <div className="portal-job-actions">
                    <span className={`status-badge ${status}`}>
                      {item.status}
                    </span>

                    {job && (
                      <Link
                        to={`/jobs/${job._id}`}
                        className="portal-button outline"
                      >
                        View Job
                      </Link>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
