
import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import AppNavbar from "../components/AppNavbar";
import {
  applyForJob,
  getJobById,
  getMyApplications,
  getSavedJobs,
  toggleSavedJob
} from "../services/api";
import { isNewJob } from "../utils/jobHelpers";
import "./JobDetails.css";
import "../styles/portal.css";

function JobDetails() {
  const { id } = useParams();

  const [job, setJob] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const [application, setApplication] = useState(null);
  const [saved, setSaved] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [applyForm, setApplyForm] = useState({
    experience: "Fresher",
    coverLetter: ""
  });
  const [applying, setApplying] = useState(false);
  const [feedback, setFeedback] = useState({ type: "", text: "" });

  // Has the user already applied for / saved this job?
  useEffect(() => {
    const loadUserState = async () => {
      try {
        const [applications, savedJobs] = await Promise.all([
          getMyApplications(),
          getSavedJobs()
        ]);

        setApplication(
          (applications.applications || []).find(
            (item) => item.job && item.job._id === id
          ) || null
        );

        setSaved(
          (savedJobs.jobs || []).some((item) => item._id === id)
        );
      } catch (err) {
        // Not critical - the job details can still be shown
      }
    };

    loadUserState();
  }, [id]);

  const handleApply = async (e) => {
    e.preventDefault();
    setApplying(true);
    setFeedback({ type: "", text: "" });

    try {
      const data = await applyForJob(id, applyForm);

      setApplication(data.application || { status: "Pending" });
      setShowForm(false);
      setFeedback({
        type: "success",
        text: data.message || "Application submitted successfully!"
      });
    } catch (err) {
      const text =
        err.response?.data?.message || "Could not submit your application.";

      if (text.toLowerCase().includes("already applied")) {
        setApplication({ status: "Pending" });
      }

      setFeedback({ type: "error", text });
    } finally {
      setApplying(false);
    }
  };

  const handleSave = async () => {
    try {
      const data = await toggleSavedJob(id);
      setSaved(data.saved);
    } catch (err) {
      setFeedback({
        type: "error",
        text: err.response?.data?.message || "Could not save this job."
      });
    }
  };

  useEffect(() => {
    const loadJob = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getJobById(id);
        setJob(response?.job || response?.data?.job || response);
      } catch (err) {
        setError(
          err.response?.data?.message || "Job not found"
        );
      } finally {
        setLoading(false);
      }
    };

    loadJob();
  }, [id]);

  if (loading) {
    return (
      <main className="job-details-page">
        <AppNavbar />
        <div className="details-message">
          <div className="details-spinner"></div>
          <h2>Loading job details...</h2>
        </div>
      </main>
    );
  }

  if (error || !job) {
    return (
      <main className="job-details-page">
        <AppNavbar />
        <div className="details-message">
          <h2>Job not found</h2>
          <p>{error || "This job may no longer be available."}</p>
          <Link to="/jobs" className="details-back-button">
            Back to Jobs
          </Link>
        </div>
      </main>
    );
  }

  const location = job.location || {};

  const address =
    typeof location === "string"
      ? location
      : [
          location.address,
          location.village,
          location.city,
          location.district,
          location.state
        ].filter(Boolean).join(", ");

  const formatSalary = (amount) =>
    Number(amount || 0).toLocaleString("en-IN");

  const mapUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
    address
  )}&output=embed`;

  return (
    <main className="job-details-page">

      <AppNavbar />

      <div className="details-container">

        <Link to="/jobs" className="back-jobs">
          ← Back to Jobs
        </Link>

        {/* JOB HEADER */}
        <section className="details-hero-card">

          <div className="details-company-avatar">
            {(job.company || "C").charAt(0).toUpperCase()}
          </div>

          <div className="details-title-area">
            <span className="details-job-type">
              {job.jobType || "Job Opportunity"}
            </span>

            <h1>
              {job.title}
              {isNewJob(job) && (
                <span className="job-new-badge">NEW</span>
              )}
            </h1>

            <h3>{job.company}</h3>

            <p>📍 {address || "Location not specified"}</p>
          </div>

          <div className="details-salary-box">
            <span>Monthly Salary</span>

            <strong>
              ₹{formatSalary(job.salaryMin)}
              {" - "}
              ₹{formatSalary(job.salaryMax)}
            </strong>
          </div>
        </section>

        {/* MAIN CONTENT */}
        <div className="details-layout">

          <div className="details-main-content">

            <section className="details-content-card">
              <h2>About This Job</h2>
              <p>
                {job.description || "No job description available."}
              </p>
            </section>

            <section className="details-content-card">
              <h2>Job Requirements</h2>

              <div className="requirement-list">
                <div>
                  <span>🎓</span>
                  <div>
                    <small>Qualification</small>
                    <strong>
                      {job.qualification || "Not specified"}
                    </strong>
                  </div>
                </div>

                <div>
                  <span>👥</span>
                  <div>
                    <small>Vacancies</small>
                    <strong>{job.vacancies ?? "Not specified"}</strong>
                  </div>
                </div>

                <div>
                  <span>💼</span>
                  <div>
                    <small>Job Type</small>
                    <strong>{job.jobType || "Not specified"}</strong>
                  </div>
                </div>
              </div>
            </section>

            <section className="details-content-card">
              <h2>Required Skills</h2>

              <div className="details-skill-list">
                {(job.skills || []).length > 0 ? (
                  job.skills.map((skill, index) => (
                    <span key={`${skill}-${index}`}>{skill}</span>
                  ))
                ) : (
                  <p>Skills not specified.</p>
                )}
              </div>
            </section>

            <section className="details-content-card">
              <h2>Job Location</h2>
              <p className="details-address">
                📍 {address || "Location not provided"}
              </p>

              {address && (
                <>
                  <iframe
                    title="Job location map"
                    className="job-map"
                    src={mapUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />

                  <a
                    className="open-map-link"
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Open in Google Maps ↗
                  </a>
                </>
              )}
            </section>
          </div>

          {/* APPLY SIDEBAR */}
          <aside className="details-sidebar">

            <div className="apply-card">
              <span className="apply-card-label">
                READY FOR YOUR NEXT STEP?
              </span>

              <h2>Interested in this job?</h2>

              {feedback.text && (
                <div className={`apply-message ${feedback.type}`}>
                  {feedback.text}
                </div>
              )}

              {application ? (
                <div className="applied-box">
                  ✓ Applied · Status: {application.status || "Pending"}
                </div>
              ) : showForm ? (
                <form className="apply-form" onSubmit={handleApply}>
                  <label>
                    Experience
                    <select
                      value={applyForm.experience}
                      onChange={(e) =>
                        setApplyForm({
                          ...applyForm,
                          experience: e.target.value
                        })
                      }
                    >
                      <option>Fresher</option>
                      <option>Less than 1 year</option>
                      <option>1-3 years</option>
                      <option>3+ years</option>
                    </select>
                  </label>

                  <label>
                    Why are you a good fit? (optional)
                    <textarea
                      value={applyForm.coverLetter}
                      onChange={(e) =>
                        setApplyForm({
                          ...applyForm,
                          coverLetter: e.target.value
                        })
                      }
                      placeholder="Write a short message to the employer"
                    />
                  </label>

                  <button
                    type="submit"
                    className="apply-now-button"
                    disabled={applying}
                  >
                    {applying ? "Submitting..." : "Submit Application →"}
                  </button>
                </form>
              ) : (
                <button
                  type="button"
                  className="apply-now-button"
                  onClick={() => {
                    setFeedback({ type: "", text: "" });
                    setShowForm(true);
                  }}
                >
                  Apply Now →
                </button>
              )}

              <div className="apply-save-row">
                <button
                  type="button"
                  className={`save-button ${saved ? "saved" : ""}`}
                  onClick={handleSave}
                >
                  {saved ? "🔖 Saved" : "🔖 Save this job"}
                </button>
              </div>

              <div className="apply-divider"></div>

              <h3>Job Summary</h3>

              <div className="summary-row">
                <span>Job Type</span>
                <strong>{job.jobType || "Not specified"}</strong>
              </div>

              <div className="summary-row">
                <span>Salary</span>
                <strong>
                  ₹{formatSalary(job.salaryMin)} - ₹
                  {formatSalary(job.salaryMax)}
                </strong>
              </div>

              <div className="summary-row">
                <span>Vacancies</span>
                <strong>{job.vacancies ?? "N/A"}</strong>
              </div>

              <div className="summary-row">
                <span>Location</span>
                <strong>{address || "Not specified"}</strong>
              </div>

              {job.contactEmail && (
                <a
                  href={`mailto:${job.contactEmail}`}
                  className="contact-employer-button"
                >
                  ✉ Contact Employer
                </a>
              )}
            </div>

          </aside>
        </div>

      </div>
    </main>
  );
}

export default JobDetails;
