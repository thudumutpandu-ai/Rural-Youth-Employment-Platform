import React from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import NotificationBell from "./NotificationBell";
import { logout } from "../utils/auth";
import "../styles/portal.css";

// Navigation bar for all pages that are visible after login
export default function AppNavbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/youth/login");
  };

  return (
    <header className="portal-nav">
      <Link to="/" className="portal-logo">
        🌱 Rural<span>Connect</span>
      </Link>

      <nav className="portal-nav-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/jobs">Find Jobs</NavLink>
        <NavLink to="/youth/applications">My Applications</NavLink>
        <NavLink to="/youth/saved">Saved Jobs</NavLink>
        <NavLink to="/youth/dashboard">Dashboard</NavLink>
      </nav>

      <div className="portal-nav-actions">
        <NotificationBell />

        <button
          type="button"
          className="portal-logout"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </header>
  );
}
