
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCurrentAdmin, logoutAdmin } from "../services/authService";
import { toast } from "react-toastify";

function Dashboard() {

	const navigate = useNavigate();

	const [admin, setAdmin] = useState(null);

	useEffect(() => {

		const checkAdmin = async () => {

			try {

				const response = await getCurrentAdmin();

				setAdmin(response.data.admin);

			} catch (error) {

				navigate("/login", {
					replace: true
				});

			}

		};

		checkAdmin();

	}, [navigate]);

	const handleLogout = async () => {

		try {

			await logoutAdmin();

			toast.success("Logged out successfully");

			navigate("/login", {
				replace: true
			});

		} catch (error) {

			toast.error("Logout failed");

		}

	};

	if (!admin) {
		return <h2>Loading Dashboard...</h2>;
	}

	return (

		<div className="dashboard">

			<h1>RecallRadar AI</h1>

			<h2>Admin Dashboard</h2>

			<h3>Welcome, {admin.name}</h3>

			<p>Email: {admin.email}</p>

			<p>Role: {admin.role}</p>

			<button onClick={handleLogout}>
				Logout
			</button>

		</div>

	);
}

export default Dashboard;


// function Dashboard() {

// 	return (
// 		<div className="dashboard">

// 			<h1>RecallRadar AI</h1>

// 			<h2>Admin Dashboard</h2>

// 			<h3>Welcome, Admin</h3>

// 			<p>Email: admin@recallradar.com</p>

// 			<p>Role: Super Admin</p>

// 			<button>Logout</button>

// 		</div>
// 	);

// }

// export default Dashboard;
