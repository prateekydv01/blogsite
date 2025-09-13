import axios from "axios";

// Dynamically set base URL based on current frontend host
const BASE_URL =
  import.meta.env.VITE_BASE_URL ||
  (window.location.hostname === "localhost"
    ? "http://localhost:3000"
    : `http://${window.location.hostname}:3000`);

export const api = axios.create({
  baseURL: BASE_URL,
  withCredentials: true, // enable if you're using cookie-based auth
});

export * from "./auth";
export * from "./blog";
