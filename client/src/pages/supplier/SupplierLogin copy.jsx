
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios";

import API from "../../services/api";

function SupplierLogin() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!email.trim() || !password) {
            toast.error("Please enter email and password");
            return;
        }

        try {
            setLoading(true);

            // Authenticate using the shared login API
            const response = await API.post("/auth/login", {
                email: email.trim().toLowerCase(),
                password
            });

            const user = response.data.user;

            // Verify that this account belongs to a Supplier
            if (user?.role !== "supplier") {
                // Clear the cookie if the account has the wrong role
                try {
                    await API.post("/auth/logout");
                } catch (logoutError) {
                    console.error("Unable to clear login session:", logoutError);
                }

                toast.error("This account is not registered as a Supplier");
                return;
            }

            toast.success("Supplier login successful!");

            navigate("/supplier/dashboard", {
                replace: true
            });

        } catch (error) {
            if (axios.isAxiosError(error)) {
                toast.error(
                    error.response?.data?.message ||
                    "Invalid email or password"
                );
            } else {
                toast.error("Something went wrong");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-container">
            <div className="login-box">

                <h1>RecallRadar AI</h1>

                <h2>Supplier Login</h2>

                <form onSubmit={handleSubmit}>

                    <label htmlFor="supplier-email">
                        Email Address
                    </label>

                    <input
                        id="supplier-email"
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        autoComplete="username"
                        required
                    />

                    <label htmlFor="supplier-password">
                        Password
                    </label>

                    <div className="supplier-password-wrapper">
                        <input
                            id="supplier-password"
                            type={showPassword ? "text" : "password"}
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            autoComplete="current-password"
                            required
                        />

                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="supplier-password-toggle"
                        >
                            {showPassword ? "Hide" : "Show"}
                        </button>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? "Logging in..." : "Login"}
                    </button>

                </form>

                <p className="supplier-back-link">
                    <Link to="/">
                        Back to Role Selection
                    </Link>
                </p>

            </div>
        </div>
    );
}

export default SupplierLogin;
