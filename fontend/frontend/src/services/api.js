
import axios from "axios";
import { getToken, logout } from "../utils/auth";

const getApiBaseUrl = () => {
  if (process.env.REACT_APP_API_URL) {
    return process.env.REACT_APP_API_URL;
  }

  if (
    window.location.hostname === "localhost" ||
    window.location.hostname === "127.0.0.1"
  ) {
    return "http://localhost:5000/api";
  }

  return "https://rural-youth-employment-platform.onrender.com/api";
};

const API = axios.create({
  baseURL: getApiBaseUrl(),
  headers: {
    "Content-Type": "application/json"
  }
});

// Send the login token with every request
API.interceptors.request.use((config) => {
  const token = getToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// Token expired / invalid -> log out
API.interceptors.response.use(
  (response) => response,
  (error) => {
    const url = error.config?.url || "";
    const isAuthCall = url.includes("/auth/login") || url.includes("/auth/register");

    if (error.response?.status === 401 && !isAuthCall) {
      logout();
    }

    return Promise.reject(error);
  }
);

// Youth Registration
export const registerYouth = async (formData) => {
  const response = await API.post("/auth/register", {
    ...formData,
    role: "youth"
  });
  return response.data;
};

// Youth Login
export const loginYouth = async (formData) => {
  const response = await API.post("/auth/login", formData);
  return response.data;
};

// Get Youth Profile
export const getYouthProfile = async () => {
  const response = await API.get("/youth/profile");
  return response.data;
};

// Update Youth Profile
export const updateYouthProfile = async (profileData) => {
  const response = await API.put("/youth/profile", profileData);
  return response.data;
};

// Get All Jobs
export const getJobs = async (filters = {}) => {
  const response = await API.get("/jobs", { params: filters });
  return response.data;
};

// Get Single Job Details
export const getJobById = async (id) => {
  const response = await API.get(`/jobs/${id}`);
  return response.data;
};

// Apply for a job
export const applyForJob = async (jobId, applicationData = {}) => {
  const response = await API.post(`/applications/${jobId}/apply`, applicationData);
  return response.data;
};

// My job applications
export const getMyApplications = async () => {
  const response = await API.get("/applications/my-applications");
  return response.data;
};

// Saved jobs
export const getSavedJobs = async () => {
  const response = await API.get("/youth/saved");
  return response.data;
};

export const toggleSavedJob = async (jobId) => {
  const response = await API.put(`/youth/saved/${jobId}`);
  return response.data;
};

// Notifications
export const getNotifications = async () => {
  const response = await API.get("/notifications");
  return response.data;
};

export const markNotificationsRead = async () => {
  const response = await API.put("/notifications/read");
  return response.data;
};

export default API;
