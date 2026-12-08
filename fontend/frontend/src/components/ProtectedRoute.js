import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../utils/auth";

// Pages wrapped with this are visible only after login.
// Visitors are sent to the login page and brought back afterwards.
export default function ProtectedRoute({ children }) {
  const loggedIn = useAuth();
  const location = useLocation();

  if (!loggedIn) {
    return (
      <Navigate
        to="/youth/login"
        replace
        state={{
          from: location,
          message: "Please login to view jobs and opportunities."
        }}
      />
    );
  }

  return children;
}
