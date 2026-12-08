
import React, { useEffect } from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  Link
} from "react-router-dom";

import YouthRegister from "./pages/YouthRegister";
import YouthLogin from "./pages/YouthLogin";
import YouthDashboard from "./pages/YouthDashboard";
import FindJobs from "./pages/FindJobs";
import JobDetails from "./pages/JobDetails";
import YouthNotifications from "./pages/YouthNotifications";
import MyApplications from "./pages/MyApplications";
import SavedJobs from "./pages/SavedJobs";
import ProtectedRoute from "./components/ProtectedRoute";
import NotificationBell from "./components/NotificationBell";
import { logout, useAuth } from "./utils/auth";

import "./App.css";

// ======================================
// SCROLL REVEAL ANIMATION
// ======================================

function useScrollReveal() {
  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => {
        element.classList.add("active");
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);
}

// ======================================
// JOB CATEGORIES
// ======================================

const categories = [
  {
    name: "Full-time Jobs",
    type: "Full-time",
    icon: "💼",
    number: "01",
    description: "Build a stable career with regular employment.",
    label: "CAREER OPPORTUNITIES"
  },
  {
    name: "Part-time Jobs",
    type: "Part-time",
    icon: "⏰",
    number: "02",
    description: "Flexible work for students and job seekers.",
    label: "FLEXIBLE WORK"
  },
  {
    name: "Contract Jobs",
    type: "Contract",
    icon: "📋",
    number: "03",
    description: "Find fixed-period and project-based work.",
    label: "PROJECT BASED"
  },
  {
    name: "Internships",
    type: "Internship",
    icon: "🎓",
    number: "04",
    description: "Gain practical experience and start your career.",
    label: "LEARN & GROW"
  },
  {
    name: "Remote Jobs",
    type: "Remote",
    icon: "💻",
    number: "05",
    description: "Work from anywhere with remote opportunities.",
    label: "WORK ANYWHERE"
  },
  {
    name: "Local Jobs",
    type: "Local",
    icon: "📍",
    number: "06",
    description: "Discover employment near your village and town.",
    label: "NEAR YOUR HOME"
  }
];

// ======================================
// HOME PAGE
// ======================================

function Home() {
  useScrollReveal();

  // Jobs are visible only after login
  const loggedIn = useAuth();

  return (
    <div className="app premium-home">

      {/* NAVBAR */}

      <nav className="navbar premium-navbar">

        <Link to="/" className="logo">
          🌱 Rural<span className="logo-highlight">Connect</span>
        </Link>

        <div className="nav-links">
          <Link to="/">Home</Link>
          {loggedIn && <Link to="/jobs">Find Jobs</Link>}
          <a href="#opportunities">Categories</a>
          <a href="#skills">Skill Academy</a>
          <a href="#employers">Employers</a>
        </div>

        <div className="nav-buttons">

          {loggedIn ? (
            <>
              <NotificationBell />

              <Link to="/youth/dashboard" className="login-btn">
                Dashboard
              </Link>

              <button
                type="button"
                className="register-btn"
                onClick={logout}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/youth/login" className="login-btn">
                Sign In
              </Link>

              <Link to="/youth/register" className="register-btn">
                Join Now →
              </Link>
            </>
          )}

        </div>

      </nav>

      {/* HERO SECTION */}

      <section className="premium-hero">

        <div className="hero-background"></div>

        <div className="premium-hero-content reveal">

          <span className="eyebrow">
            🌿 EMPOWERING RURAL INDIA
          </span>

          <h1>
            Your Talent.
            <br />
            Your Opportunity.
            <br />
            <span>Your Future.</span>
          </h1>

          <p>
            Discover meaningful jobs, develop professional skills
            and connect with employers. Build your future with
            RuralConnect.
          </p>

          <div className="premium-hero-actions">

            {loggedIn ? (
              <>
                <Link to="/jobs" className="premium-primary">
                  Explore All Jobs →
                </Link>

                <Link to="/youth/dashboard" className="premium-outline">
                  Go to Dashboard
                </Link>
              </>
            ) : (
              <>
                <Link to="/youth/login" className="premium-primary">
                  Login to Explore Jobs →
                </Link>

                <Link to="/youth/register" className="premium-outline">
                  Create Free Account
                </Link>
              </>
            )}

          </div>

          <div className="hero-trust-row">

            <div>
              <strong>01</strong>
              <span>Discover jobs</span>
            </div>

            <div>
              <strong>02</strong>
              <span>Build skills</span>
            </div>

            <div>
              <strong>03</strong>
              <span>Get hired</span>
            </div>

          </div>

        </div>

        <div className="hero-side-card reveal">

          <span className="side-card-icon">💼</span>

          <div>
            <strong>Your career journey</strong>
            <p>Find opportunities that match your goals.</p>
          </div>

          <Link to={loggedIn ? "/jobs" : "/youth/login"}>
            {loggedIn ? "Find jobs →" : "Login to find jobs →"}
          </Link>

        </div>

      </section>

      {/* JOB CATEGORIES */}

      <section className="opportunity-section" id="opportunities">

        <div className="premium-heading reveal">

          <span>EXPLORE JOB CATEGORIES</span>

          <h2>
            Find the right opportunity for your future.
          </h2>

          <p>
            {loggedIn
              ? "Select your preferred employment type. Each category has its own dedicated job page."
              : "Create a free account or login to see job categories and available jobs."}
          </p>

        </div>

        {!loggedIn && (
          <div className="locked-panel reveal">
            <div className="lock-icon">🔒</div>

            <h3>Jobs are available after login</h3>

            <p>
              Sign in to your youth account to browse full-time,
              part-time, contract, internship, remote and local jobs.
            </p>

            <div className="locked-actions">
              <Link to="/youth/login" className="premium-primary">
                Sign In →
              </Link>

              <Link to="/youth/register" className="premium-outline">
                Create Free Account
              </Link>
            </div>
          </div>
        )}

        {loggedIn && (
        <>
        <div className="job-category-grid">

          {categories.map((category) => (

            <Link
              key={category.type}
              to={`/jobs/category/${encodeURIComponent(category.type)}`}
              className="job-category-card reveal"
            >

              <span className="category-icon">
                {category.icon}
              </span>

              <span className="category-count">
                {category.number} · {category.label}
              </span>

              <h3>{category.name}</h3>

              <p>{category.description}</p>

              <b>Explore {category.name} →</b>

            </Link>

          ))}

        </div>

        <div className="all-jobs-action reveal">

          <Link to="/jobs" className="premium-primary">
            View All Available Jobs →
          </Link>

        </div>
        </>
        )}

      </section>

      {/* SKILL ACADEMY */}

      <section className="academy-section" id="skills">

        <div className="academy-image reveal">

          <div className="academy-image-label">

            <span>RURALCONNECT ACADEMY</span>

            <h3>
              Learn today.
              <br />
              Lead tomorrow.
            </h3>

          </div>

        </div>

        <div className="academy-content reveal">

          <span className="eyebrow">
            SKILL DEVELOPMENT
          </span>

          <h2>
            Skills that open doors to new opportunities.
          </h2>

          <p>
            Prepare for employment with practical skills,
            digital knowledge and career readiness.
          </p>

          <div className="skill-list">

            <div className="skill-item">
              <span>💻</span>
              <div>
                <strong>Digital Skills</strong>
                <small>Computer basics, MS Office and internet</small>
              </div>
              <b>01</b>
            </div>

            <div className="skill-item">
              <span>🌐</span>
              <div>
                <strong>Web & Technology</strong>
                <small>HTML, CSS and programming fundamentals</small>
              </div>
              <b>02</b>
            </div>

            <div className="skill-item">
              <span>🗣️</span>
              <div>
                <strong>Communication Skills</strong>
                <small>English, interviews and workplace skills</small>
              </div>
              <b>03</b>
            </div>

            <div className="skill-item">
              <span>🌾</span>
              <div>
                <strong>Agriculture Skills</strong>
                <small>Modern farming and rural enterprise basics</small>
              </div>
              <b>04</b>
            </div>

          </div>

          <Link to="/youth/register" className="premium-primary">
            Start Learning →
          </Link>

        </div>

      </section>

      {/* HOW IT WORKS */}

      <section className="journey-section">

        <div className="premium-heading reveal">

          <span>YOUR JOURNEY</span>

          <h2>From opportunity to employment.</h2>

          <p>Three simple steps to get started.</p>

        </div>

        <div className="journey-grid">

          <div className="journey-card reveal">
            <span>01</span>
            <div>👤</div>
            <h3>Create your profile</h3>
            <p>
              Register and share your education, skills and interests.
            </p>
          </div>

          <div className="journey-card reveal">
            <span>02</span>
            <div>🔎</div>
            <h3>Discover opportunities</h3>
            <p>
              Explore separate job categories and find suitable work.
            </p>
          </div>

          <div className="journey-card reveal">
            <span>03</span>
            <div>🚀</div>
            <h3>Apply and grow</h3>
            <p>
              Apply for opportunities and move towards your goals.
            </p>
          </div>

        </div>

      </section>

      {/* EMPLOYER SECTION */}

      <section className="employer-section" id="employers">

        <div className="employer-visual reveal">

          <div className="employer-photo"></div>

          <div className="employer-floating">

            <span>🤝</span>

            <div>
              <strong>Rural Talent</strong>
              <small>Connect with local candidates</small>
            </div>

          </div>

        </div>

        <div className="employer-content reveal">

          <span className="eyebrow">FOR EMPLOYERS</span>

          <h2>
            Find the right talent. Build a stronger team.
          </h2>

          <p>
            Connect with motivated rural candidates and discover
            talent for your organisation.
          </p>

          <div className="employer-benefits">

            <div><span>✓</span> Discover local talent</div>
            <div><span>✓</span> Reach skilled candidates</div>
            <div><span>✓</span> Support rural employment</div>

          </div>

          <div className="employer-actions">

            <Link to="/youth/register" className="premium-primary">
              Get Started →
            </Link>

            <Link
              to={loggedIn ? "/jobs" : "/youth/login"}
              className="employer-secondary"
            >
              View Opportunities
            </Link>

          </div>

        </div>

      </section>

      {/* FINAL CALL TO ACTION */}

      <section className="final-cta reveal">

        <span>YOUR FUTURE STARTS HERE</span>

        <h2>
          One opportunity can change your future.
        </h2>

        <p>
          Take the first step. Create your free account today.
        </p>

        <Link to="/youth/register" className="final-cta-button">
          Join RuralConnect →
        </Link>

      </section>

      {/* FOOTER */}

      <footer className="premium-footer">

        <div className="footer-top">

          <div>

            <Link to="/" className="logo">
              🌱 Rural<span className="logo-highlight">Connect</span>
            </Link>

            <p>
              Connecting rural talent with meaningful opportunities.
            </p>

          </div>

          <div>
            <h4>Explore</h4>
            <Link to="/">Home</Link>
            <Link to={loggedIn ? "/jobs" : "/youth/login"}>All Jobs</Link>
            <a href="#opportunities">Job Categories</a>
            <a href="#skills">Skill Academy</a>
          </div>

          <div>
            <h4>Account</h4>
            {!loggedIn && <Link to="/youth/login">Login</Link>}
            {!loggedIn && <Link to="/youth/register">Register</Link>}
            <Link to="/youth/dashboard">Dashboard</Link>
          </div>

          <div>
            <h4>For Employers</h4>
            <a href="#employers">Employer Zone</a>
            <Link to={loggedIn ? "/jobs" : "/youth/login"}>
              Browse Opportunities
            </Link>
          </div>

        </div>

        <div className="footer-bottom">

          <span>© 2026 RuralConnect. All rights reserved.</span>

          <span>Empowering Rural India 🇮🇳</span>

        </div>

      </footer>

    </div>
  );
}

// ======================================
// MAIN APP
// ======================================

function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Home />} />

        <Route
          path="/youth/register"
          element={<YouthRegister />}
        />

        <Route
          path="/youth/login"
          element={<YouthLogin />}
        />

        <Route
          path="/youth/dashboard"
          element={
            <ProtectedRoute>
              <YouthDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/youth/notifications"
          element={
            <ProtectedRoute>
              <YouthNotifications />
            </ProtectedRoute>
          }
        />

        <Route
          path="/youth/applications"
          element={
            <ProtectedRoute>
              <MyApplications />
            </ProtectedRoute>
          }
        />

        <Route
          path="/youth/saved"
          element={
            <ProtectedRoute>
              <SavedJobs />
            </ProtectedRoute>
          }
        />

        {/* Jobs are visible only after login */}

        <Route
          path="/jobs"
          element={
            <ProtectedRoute>
              <FindJobs />
            </ProtectedRoute>
          }
        />

        <Route
          path="/jobs/category/:category"
          element={
            <ProtectedRoute>
              <FindJobs />
            </ProtectedRoute>
          }
        />

        <Route
          path="/jobs/:id"
          element={
            <ProtectedRoute>
              <JobDetails />
            </ProtectedRoute>
          }
        />

        <Route
          path="*"
          element={
            <div className="not-found-page">
              <h1>404 - Page Not Found</h1>
              <p>The page you are looking for does not exist.</p>
              <Link to="/">Go to Home</Link>
            </div>
          }
        />

      </Routes>

    </BrowserRouter>

  );
}

export default App;
