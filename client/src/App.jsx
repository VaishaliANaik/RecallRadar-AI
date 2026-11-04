
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {

	return (

		<BrowserRouter>

			<Routes>

				<Route
					path="/"
					element={<Navigate to="/login" replace />}
				/>

				<Route
					path="/login"
					element={<Login />}
				/>

				<Route
					path="/dashboard"
					element={<Dashboard />}
				/>

			</Routes>

			<ToastContainer />

		</BrowserRouter>

	);

}

export default App;


// import Dashboard from "./pages/Dashboard";

// function App() {
// 	return <Dashboard />;
// }

// export default App;