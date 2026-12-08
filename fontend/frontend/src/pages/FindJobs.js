
import React, { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import AppNavbar from "../components/AppNavbar";
import { getJobs, getSavedJobs, toggleSavedJob } from "../services/api";
import { formatSalary, getLocation, isNewJob } from "../utils/jobHelpers";
import "./FindJobs.css";
import "../styles/portal.css";

const categories = [
  { name: "All Jobs", value: "All", icon: "💼" },
  { name: "Full-time", value: "Full-time", icon: "🏢" },
  { name: "Part-time", value: "Part-time", icon: "⏰" },
  { name: "Contract", value: "Contract", icon: "📄" },
  { name: "Internship", value: "Internship", icon: "🎓" },
  { name: "Remote", value: "Remote", icon: "💻" },
  { name: "Local", value: "Local", icon: "📍" }
];

export default function FindJobs() {
  const { category } = useParams();

  const selectedCategory = categories.find(
    (item) =>
      item.value.toLowerCase() === (category || "All").toLowerCase()
  )?.value || "All";

  const [jobs, setJobs] = useState([]);
  const [keyword, setKeyword] = useState("");
  const [location, setLocation] = useState("");
  const [jobType, setJobType] = useState(selectedCategory);
  const [sortBy, setSortBy] = useState("latest");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [savedIds, setSavedIds] = useState([]);

  useEffect(() => {
    setJobType(selectedCategory);
    setKeyword("");
    setLocation("");
    setSortBy("latest");
  }, [selectedCategory]);

  const loadJobs = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getJobs();

      const list = Array.isArray(response)
        ? response
        : response?.jobs || response?.data?.jobs || [];

      setJobs(list.filter((job) => job.isActive !== false));
    } catch (err) {
      console.error("Jobs loading error:", err);
      setError(
        err.response?.data?.message ||
        "Unable to connect to the backend server."
      );
      setJobs([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadJobs();

    // Which jobs has this user already saved?
    getSavedJobs()
      .then((data) => setSavedIds((data.jobs || []).map((job) => job._id)))
      .catch(() => {});
  }, []);

  const handleSave = async (jobId) => {
    try {
      const data = await toggleSavedJob(jobId);

      setSavedIds((previous) =>
        data.saved
          ? [...previous, jobId]
          : previous.filter((id) => id !== jobId)
      );
    } catch (err) {
      console.error("Save job error:", err);
    }
  };

  const getCategoryCount = (value) => {
    if (value === "All") return jobs.length;

    return jobs.filter(
      (job) =>
        (job.jobType || "").toLowerCase() === value.toLowerCase()
    ).length;
  };

  const filteredJobs = useMemo(() => {
    let result = [...jobs];

    if (jobType !== "All") {
      result = result.filter(
        (job) =>
          (job.jobType || "").toLowerCase() === jobType.toLowerCase()
      );
    }

    if (keyword.trim()) {
      const search = keyword.toLowerCase().trim();

      result = result.filter((job) => {
        const skills = Array.isArray(job.skills)
          ? job.skills.join(" ")
          : job.skills || "";

        return [
          job.title,
          job.company,
          job.description,
          job.qualification,
          skills
        ].join(" ").toLowerCase().includes(search);
      });
    }

    if (location.trim()) {
      const place = location.toLowerCase().trim();

      result = result.filter((job) =>
        getLocation(job).toLowerCase().includes(place)
      );
    }

    if (sortBy === "highest") {
      result.sort(
        (a, b) => (b.salaryMax || 0) - (a.salaryMax || 0)
      );
    } else if (sortBy === "lowest") {
      result.sort(
        (a, b) => (a.salaryMin || 0) - (b.salaryMin || 0)
      );
    } else {
      result.sort(
        (a, b) =>
          new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
      );
    }

    return result;
  }, [jobs, keyword, location, jobType, sortBy]);

  const openMap = (job) => {
    const query = encodeURIComponent(getLocation(job));

    window.open(
      `https://www.google.com/maps/search/?api=1&query=${query}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const clearFilters = () => {
    setKeyword("");
    setLocation("");
    setJobType("All");
    setSortBy("latest");
  };

  return (
    <main className="find-jobs-page">

      <AppNavbar />

      <section className="jobs-hero">
        <div className="hero-orb orb-one"></div>
        <div className="hero-orb orb-two"></div>

        <div className="jobs-hero-content">
          <span className="eyebrow">RURAL YOUTH CAREER PORTAL</span>

          <h1>
            Discover Your Next
            <span> Career Opportunity</span>
          </h1>

          <p>
            Find jobs near your village, town or district.
            Build your future with the right opportunity.
          </p>

          <form
            className="job-search-panel"
            onSubmit={(e) => e.preventDefault()}
          >
            <label className="search-field">
              <span>⌕</span>
              <div>
                <small>JOB TITLE OR SKILL</small>
                <input
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  placeholder="e.g. Web Developer"
                />
              </div>
            </label>

            <label className="search-field">
              <span>📍</span>
              <div>
                <small>JOB LOCATION</small>
                <input
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Village, city or district"
                />
              </div>
            </label>

            <button className="search-button" type="submit">
              Search Jobs →
            </button>
          </form>
        </div>
      </section>

      <section className="job-category-section">
        <div className="category-heading">
          <span className="eyebrow">EXPLORE BY CATEGORY</span>
          <h2>Find the job that suits you</h2>
          <p>Select a category to explore matching opportunities.</p>
        </div>

        <div className="job-category-grid">
          {categories.map((item) => (
            <Link
              key={item.value}
              to={
                item.value === "All"
                  ? "/jobs"
                  : `/jobs/category/${encodeURIComponent(item.value)}`
              }
              className={`category-card ${
                jobType === item.value ? "active" : ""
              }`}
            >
              <span className="category-icon">{item.icon}</span>
              <span className="category-name">{item.name}</span>
              <strong className="category-count">
                {getCategoryCount(item.value)}
              </strong>
              <span className="category-caption">Available jobs</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="jobs-results" id="available-jobs">

        <div className="results-heading">
          <div>
            <span className="eyebrow">CAREER OPPORTUNITIES</span>
            <h2>
              {jobType === "All" ? "All Available Jobs" : jobType + " Jobs"}
            </h2>
            <p>Explore opportunities and apply for your next job.</p>
          </div>

          <div className="results-controls">
            <span className="jobs-count">
              {filteredJobs.length} Jobs Found
            </span>

            <select
              className="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="latest">Latest first</option>
              <option value="highest">Highest salary</option>
              <option value="lowest">Lowest salary</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="jobs-message">
            <div className="loading-spinner"></div>
            <h3>Finding opportunities...</h3>
            <p>Loading jobs from the database.</p>
          </div>

        ) : error ? (
          <div className="jobs-message error-message">
            <div className="message-icon">⚠️</div>
            <h3>Jobs could not be loaded</h3>
            <p>{error}</p>
            <button className="retry-button" onClick={loadJobs}>
              Try Again ↻
            </button>
          </div>

        ) : filteredJobs.length === 0 ? (
          <div className="jobs-message">
            <div className="message-icon">🔎</div>
            <h3>No jobs found in this category</h3>
            <p>
              No matching opportunities are currently available.
              Try another category or check back later.
            </p>
            <button className="retry-button" onClick={clearFilters}>
              Show All Jobs
            </button>
          </div>

        ) : (
          <div className="jobs-grid">
            {filteredJobs.map((job, index) => (
              <article
                className="job-card"
                key={job._id || job.id || index}
                style={{ animationDelay: `${index * 80}ms` }}
              >
                <div className="job-card-top">
                  <div className="company-avatar">
                    {(job.company || "C").charAt(0).toUpperCase()}
                  </div>

                  <span className="job-type-badge">
                    {job.jobType || "Job"}
                  </span>
                </div>

                <h3>
                  {job.title || "Job Opportunity"}
                  {isNewJob(job) && (
                    <span className="job-new-badge">NEW</span>
                  )}
                </h3>

                <p className="company-name">
                  {job.company || "Company"}
                </p>

                <div className="job-meta">
                  <span>📍 {getLocation(job)}</span>
                  <span>💰 {formatSalary(job)} / month</span>

                  {job.qualification && (
                    <span>🎓 {job.qualification}</span>
                  )}

                  {job.vacancies != null && (
                    <span>👥 {job.vacancies} vacancies</span>
                  )}
                </div>

                <p className="job-description">
                  {job.description?.length > 130
                    ? `${job.description.slice(0, 130)}...`
                    : job.description}
                </p>

                {Array.isArray(job.skills) && job.skills.length > 0 && (
                  <div className="skill-tags">
                    {job.skills.slice(0, 4).map((skill, i) => (
                      <span key={`${skill}-${i}`}>{skill}</span>
                    ))}
                  </div>
                )}

                <div className="job-card-actions">
                  <Link
                    className="details-button"
                    to={`/jobs/${job._id || job.id}`}
                  >
                    View Details →
                  </Link>

                  <button
                    className={`save-button ${
                      savedIds.includes(job._id) ? "saved" : ""
                    }`}
                    type="button"
                    onClick={() => handleSave(job._id)}
                  >
                    {savedIds.includes(job._id) ? "🔖 Saved" : "🔖 Save"}
                  </button>

                  <button
                    className="map-button"
                    type="button"
                    onClick={() => openMap(job)}
                  >
                    Map ↗
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <button
        className="back-to-top"
        type="button"
        onClick={() =>
          window.scrollTo({ top: 0, behavior: "smooth" })
        }
      >
        ↑
      </button>
    </main>
  );
}
