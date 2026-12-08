
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerYouth } from "../services/api";
import "./YouthRegister.css";
import { saveToken } from "../utils/auth";

function YouthRegister() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    education: "",
    location: ""
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setSuccess(false);
    setLoading(true);

    try {
      const data = await registerYouth(form);

      if (!data.success) {
        throw new Error(data.message || "Registration failed");
      }

      if (data.token) {
        saveToken(data.token);
      }

      setSuccess(true);
      setMessage(data.message || "Registration successful!");

      setTimeout(() => {
        navigate(data.token ? "/youth/dashboard" : "/youth/login");
      }, 1000);

    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        error.message ||
        "Registration failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="youth-register-page">
      <header className="yr-navbar">
        <Link to="/" className="yr-brand">
          <span className="yr-brand-icon">🌱</span>
          RuralConnect
        </Link>

        <Link to="/" className="yr-home-link">
          Home
        </Link>
      </header>

      <div className="yr-container">
        <section className="yr-welcome">
          <span className="yr-badge">
            ✨ Welcome to RuralConnect
          </span>

          <h1>
            Your Future
            <br />
            <span>Starts Here.</span>
          </h1>

          <p className="yr-description">
            Discover new opportunities, develop your skills,
            and connect with a brighter future for rural youth.
          </p>

          <div className="yr-features">
            <article className="yr-feature">
              <span className="yr-feature-icon">🎓</span>
              <div>
                <h3>Learn & Grow</h3>
                <p>Discover educational opportunities.</p>
              </div>
            </article>

            <article className="yr-feature">
              <span className="yr-feature-icon">💼</span>
              <div>
                <h3>Explore Careers</h3>
                <p>Find opportunities for your future.</p>
              </div>
            </article>

            <article className="yr-feature">
              <span className="yr-feature-icon">🤝</span>
              <div>
                <h3>Build Connections</h3>
                <p>Connect with your community.</p>
              </div>
            </article>
          </div>
        </section>

        <section className="yr-card">
          <div className="yr-card-heading">
            <div className="yr-main-icon">🌿</div>
            <h2>Join RuralConnect</h2>
            <p>Create your youth account and explore opportunities.</p>
          </div>

          {message && (
            <div
              className={`yr-message ${success ? "yr-success" : ""}`}
              role="status"
              aria-live="polite"
            >
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit} className="yr-form">
            <div className="yr-field">
              <label htmlFor="yr-name">Full Name</label>
              <input
                id="yr-name"
                name="name"
                type="text"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                autoComplete="name"
                required
              />
            </div>

            <div className="yr-field">
              <label htmlFor="yr-email">Email Address</label>
              <input
                id="yr-email"
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Enter your email"
                autoComplete="email"
                required
              />
            </div>

            <div className="yr-field">
              <label htmlFor="yr-phone">Phone Number</label>
              <input
                id="yr-phone"
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="10-digit phone number"
                pattern="[0-9]{10}"
                maxLength={10}
                autoComplete="tel"
                required
              />
            </div>

            <div className="yr-field">
              <label htmlFor="yr-education">Education</label>
              <select
                id="yr-education"
                name="education"
                value={form.education}
                onChange={handleChange}
                required
              >
                <option value="">Select Education</option>
                <option value="10th">10th</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Diploma">Diploma</option>
                <option value="B.Com">B.Com</option>
                <option value="B.Sc">B.Sc</option>
                <option value="B.Tech">B.Tech</option>
                <option value="Degree">Degree</option>
                <option value="Post Graduation">Post Graduation</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="yr-field">
              <label htmlFor="yr-location">Location</label>
              <input
                id="yr-location"
                name="location"
                type="text"
                value={form.location}
                onChange={handleChange}
                placeholder="Village / District / State"
                autoComplete="address-level2"
                required
              />
            </div>

            <div className="yr-field">
              <label htmlFor="yr-password">Password</label>
              <input
                id="yr-password"
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Create password"
                minLength={6}
                autoComplete="new-password"
                required
              />
            </div>

            <button
              className="yr-submit"
              type="submit"
              disabled={loading}
            >
              {loading ? "Creating Account..." : "Create Youth Account"}
              {!loading && <span>→</span>}
            </button>
          </form>

          <p className="yr-login-text">
            Already have an account?{" "}
            <Link to="/youth/login">Login</Link>
          </p>

          <Link className="yr-back-home" to="/">
            ← Back to Home
          </Link>
        </section>
      </div>

      <footer className="yr-footer">
        Growing Together · Creating Opportunities 🌱
      </footer>
    </main>
  );
}

export default YouthRegister;
