import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8000/api", // ✅ wajib ada /api
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  config.headers = config.headers || {};

  const raw = localStorage.getItem("auth");
  const auth = raw ? JSON.parse(raw) : null;

  if (auth?.token) {
    config.headers.Authorization = `Bearer ${auth.token}`;
  }

  return config;
});

export default api;
