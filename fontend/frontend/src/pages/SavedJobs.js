import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AppNavbar from "../components/AppNavbar";
import { getSavedJobs, toggleSavedJob } from "../services/api";
import { formatSalary, getLocation } from "../utils/jobHelpers";
import "../styles/portal.css";

export default function SavedJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getSavedJobs();
        setJobs(data.jobs || []);
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load saved jobs."
        );
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  const removeJob = async (jobId) => {
    try {
      await toggleSavedJob(jobId);
      setJobs((previous) => previous.filter((job) => job._id !== jobId));
    } catch (err) {
      setError(err.response?.data?.message || "Could not remove the job.");
    }
  };

  return (
    <div className="portal-page">
      <AppNavbar />

      <main className="portal-container">
        <div className="portal-heading">
          <div>
            <span>BOOKMARKED</span>
            <h1>Saved Jobs</h1>
            <p>Jobs you saved to apply for later.</p>
          </div>

          <Link to="/jobs" className="portal-button">
            Find More Jobs →
          </Link>
        </div>

        {error && <div className="portal-error">{error}</div>}

        {loading ? (
          <div className="portal-loading">Loading saved jobs...</div>
        ) : jobs.length === 0 && !error ? (
          <div className="portal-empty">
            <div className="big-icon">🔖</div>
            <h3>No saved jobs</h3>
            <p>Tap "Save" on any job to keep it here.</p>
            <Link to="/jobs" className="portal-button">
              Browse Jobs
            </Link>
          </div>
        ) : (
          <div className="portal-card-list">
            {jobs.map((job) => (
              <article className="portal-job-card" key={job._id}>
                <div>
                  <h3>{job.title}</h3>
                  <p>
                    {job.company} · {getLocation(job)}
                  </p>
                  <small>
                    {job.jobType} · 💰 {formatSalary(job)} / month
                  </small>
                </div>

                <div className="portal-job-actions">
                  <Link to={`/jobs/${job._id}`} className="portal-button">
                    View & Apply
                  </Link>

                  <button
                    type="button"
                    className="save-button saved"
                    onClick={() => removeJob(job._id)}
                  >
                    Remove
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
