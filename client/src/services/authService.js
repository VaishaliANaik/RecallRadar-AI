
import axios from "axios";

const API = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "http://localhost:6500/api",
    withCredentials: true
});

// Admin Login
export const loginAdmin = (data) =>
    API.post("/auth/login", data);

// Admin Signup
export const registerAdmin = (data) =>
    API.post("/auth/admin/signup", data);

// Get logged-in Admin
export const getCurrentAdmin = () =>
    API.get("/auth/me");

// Logout
export const logoutAdmin = () =>
    API.post("/auth/logout");

// Existing user signup API
export const registerUser = (data) =>
    API.post("/auth/signup", data);

export default API;
