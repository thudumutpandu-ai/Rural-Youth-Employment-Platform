
import React, { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { loginYouth } from "../services/api";
import { isLoggedIn, saveToken } from "../utils/auth";
import "../styles/portal.css";
import "./YouthLogin.css";

function YouthLogin() {
  const navigate = useNavigate();
  const location = useLocation();

  // Where to go after login: the page the visitor wanted, else dashboard
  const from = location.state?.from;
  const redirectTo = from
    ? `${from.pathname}${from.search || ""}`
    : "/youth/dashboard";
  const notice = location.state?.message;

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const data = await loginYouth(form);

      if (!data.success || !data.token) {
        throw new Error(data.message || "Login failed");
      }

      saveToken(data.token);

      setMessage("Login successful! Redirecting...");

      setTimeout(() => {
        navigate(redirectTo, { replace: true });
      }, 700);

    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        error.message ||
        "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // Already logged in - no need to see the login page again
  if (isLoggedIn() && !message) {
    return <Navigate to={redirectTo} replace />;
  }

  return (
    <div className="auth-page login-page">

      {/* NAVBAR */}

      <nav className="navbar premium-navbar">

        <Link to="/" className="logo">
          🌱 Rural<span className="logo-highlight">Connect</span>
        </Link>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/#opportunities">Categories</Link>
          <Link to="/#skills">Skill Academy</Link>
          <Link to="/#employers">Employers</Link>
        </div>

        <div className="nav-buttons">
          <Link to="/youth/login" className="login-btn">
            Sign In
          </Link>

          <Link to="/youth/register" className="register-btn">
            Join Now →
          </Link>
        </div>

      </nav>

      {/* LOGIN SECTION */}

      <section className="login-section">

        <div className="login-decoration login-decoration-one"></div>
        <div className="login-decoration login-decoration-two"></div>

        <div className="login-layout">

          {/* LEFT CONTENT */}

          <div className="login-welcome">

            <span className="login-eyebrow">
              🌿 WELCOME TO RURALCONNECT
            </span>

            <h1>
              Your next
              <br />
              opportunity
              <br />
              <span>starts here.</span>
            </h1>

            <p>
              Connect with employers, discover meaningful jobs
              and build a brighter future with RuralConnect.
            </p>

            <div className="login-benefits">

              <div>
                <span>✓</span>
                Discover opportunities near you
              </div>

              <div>
                <span>✓</span>
                Build your professional career
              </div>

              <div>
                <span>✓</span>
                Connect with employers
              </div>

            </div>

            <div className="login-trust">
              <span>🌱</span>
              <div>
                <strong>Empowering Rural India</strong>
                <small>Connecting talent with opportunity.</small>
              </div>
            </div>

          </div>

          {/* LOGIN CARD */}

          <div className="auth-card login-card">

            <div className="auth-icon">
              🔐
            </div>

            <span className="login-card-label">
              YOUR CAREER JOURNEY
            </span>

            <h2>Welcome Back!</h2>

            <p className="login-subtitle">
              Login to continue your career journey.
            </p>

            {notice && !message && (
              <div className="login-notice" role="status">
                🔒 {notice}
              </div>
            )}

            {message && (
              <div
                className={`auth-message ${
                  message.toLowerCase().includes("successful")
                    ? "success-message"
                    : "error-message"
                }`}
                role="status"
              >
                {message}
              </div>
            )}

            <form onSubmit={handleSubmit}>

              <div className="login-form-group">

                <label htmlFor="login-email">
                  Email Address
                </label>

                <div className="login-input-wrap">
                  <span>✉</span>

                  <input
                    id="login-email"
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Enter your registered email"
                    autoComplete="email"
                    required
                  />
                </div>

              </div>

              <div className="login-form-group">

                <label htmlFor="login-password">
                  Password
                </label>

                <div className="login-input-wrap">
                  <span>🔒</span>

                  <input
                    id="login-password"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    required
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? "🙈" : "👁"}
                  </button>

                </div>

              </div>

              <button
                type="submit"
                className="login-submit"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="login-spinner"></span>
                    Logging in...
                  </>
                ) : (
                  "Login to Account →"
                )}
              </button>

            </form>

            <div className="login-divider">
              <span>NEW TO RURALCONNECT?</span>
            </div>

            <p className="auth-switch">
              Don't have an account?
              <Link to="/youth/register"> Register Now</Link>
            </p>

            <Link className="back-home" to="/">
              ← Back to Home
            </Link>

          </div>

        </div>

      </section>

      {/* FOOTER */}

      <footer className="login-footer">
        <span>© 2026 RuralConnect. All rights reserved.</span>
        <span>Empowering Rural India 🇮🇳</span>
      </footer>

    </div>
  );
}

export default YouthLogin;
