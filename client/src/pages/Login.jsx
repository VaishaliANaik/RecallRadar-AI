
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginAdmin, getCurrentAdmin } from "../services/authService";
import { toast } from "react-toastify";

const loginSchema = z.object({
	email: z.string()
		.email("Enter a valid email"),

	password: z.string()
		.min(1, "Password is required")
});

function Login() {

	const navigate = useNavigate();

	const [loading, setLoading] = useState(false);

	const {
		register,
		handleSubmit,
		formState: { errors }
	} = useForm({
		resolver: zodResolver(loginSchema)
	});

	const onSubmit = async (data) => {

		try {

			setLoading(true);

			// Send email and password
			await loginAdmin(data);

			// Verify the login session
			const response = await getCurrentAdmin();

			if (response.data.success) {

				toast.success("Login successful!");

				navigate("/dashboard", {
					replace: true
				});

			} else {

				toast.error("Unable to verify login");

			}

		} catch (error) {

			toast.error(
				error.response?.data?.message ||
				"Invalid email or password"
			);

		} finally {

			setLoading(false);

		}
	};

	return (

		<div className="login-container">

			<div className="login-box">

				<h1>RecallRadar AI</h1>

				<h2>Admin Login</h2>

				<form onSubmit={handleSubmit(onSubmit)}>

					<label>Email</label>

					<input
						type="email"
						placeholder="Enter your email"
						{...register("email")}
					/>

					<p className="error">
						{errors.email?.message}
					</p>

					<label>Password</label>

					<input
						type="password"
						placeholder="Enter your password"
						{...register("password")}
					/>

					<p className="error">
						{errors.password?.message}
					</p>

					<button type="submit" disabled={loading}>
						{loading ? "Logging in..." : "Login"}
					</button>

				</form>

			</div>

		</div>

	);
}

export default Login;
