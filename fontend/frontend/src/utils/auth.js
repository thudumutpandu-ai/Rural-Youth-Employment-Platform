import { useEffect, useState } from "react";

const TOKEN_KEY = "token";

export const getToken = () => {
  let token = localStorage.getItem(TOKEN_KEY);

  if (!token) {
    return null;
  }

  token = token.trim().replace(/^Bearer\s+/i, "");

  if (!token || token === "null" || token === "undefined") {
    localStorage.removeItem(TOKEN_KEY);
    return null;
  }

  return token;
};

export const isLoggedIn = () => Boolean(getToken());

export const saveToken = (token) => {
  localStorage.setItem(TOKEN_KEY, token);
  window.dispatchEvent(new Event("auth-change"));
};

export const logout = () => {
  localStorage.removeItem(TOKEN_KEY);
  window.dispatchEvent(new Event("auth-change"));
};

// Re-renders the component whenever the user logs in or out
export function useAuth() {
  const [loggedIn, setLoggedIn] = useState(isLoggedIn());

  useEffect(() => {
    const sync = () => setLoggedIn(isLoggedIn());

    window.addEventListener("auth-change", sync);
    window.addEventListener("storage", sync);

    return () => {
      window.removeEventListener("auth-change", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  return loggedIn;
}
