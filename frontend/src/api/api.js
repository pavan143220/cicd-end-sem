import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8081/api", // ensure backend uses port 8081
  headers: {
    "Content-Type": "application/json"
  }
});

// attach token automatically if present
api.interceptors.request.use(config => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, error => Promise.reject(error));

export default api;
