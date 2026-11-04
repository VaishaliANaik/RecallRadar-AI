
import axios from "axios";

const API = axios.create({
	baseURL: import.meta.env.VITE_API_URL,
	withCredentials: true
});

// Login API
export const loginAdmin = (data) => {
	return API.post("/user/signin", data);
};

// Get logged-in admin
export const getCurrentAdmin = () => {
	return API.get("/auth/me");
};

// Logout API
export const logoutAdmin = () => {
	return API.post("/auth/logout");
};

export default API;
