// import {
//     BrowserRouter,
//     Routes,
//     Route,
//     Navigate
// } from "react-router-dom";

// import Welcome from "./pages/Welcome";
// import Login from "./pages/Login";
// import Dashboard from "./pages/Dashboard";
// import Products from "./pages/Products";

// // Member 2 creates these components
// import SupplierLogin from "./pages/supplier/SupplierLogin";
// import SupplierDashboard from "./pages/supplier/SupplierDashboard";

// // import Signup from "./pages/Signup";

// import { ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

// function App() {

//     return (
//         <BrowserRouter>

//             <Routes>

//                 {/* Starting page */}
//                 <Route
//                     path="/"
//                     element={<Welcome />}
//                 />

//                 {/* Admin login */}
//                 <Route
//                     path="/login"
//                     element={<Login />}
//                 />

//                 {/* Supplier login */}
//                 <Route
//                     path="/supplier/login"
//                     element={<SupplierLogin />}
//                 />

//                 {/* Admin dashboard */}
//                 <Route
//                     path="/dashboard"
//                     element={<Dashboard />}
//                 >
//                     <Route
//                         index
//                         element={<h2>Admin Dashboard</h2>}
//                     />

//                     <Route
//                         path="products"
//                         element={<Products />}
//                     />
//                 </Route>

//                 {/* Supplier dashboard */}
//                 <Route
//                     path="/supplier/dashboard"
//                     element={<SupplierDashboard />}
//                 />

//                 {/* Remove public supplier signup */}

//                 <Route
//                     path="*"
//                     element={<Navigate to="/" replace />}
//                 />

//             </Routes>

//             <ToastContainer />

//         </BrowserRouter>
//     );
// }

// export default App;


import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Welcome from "./pages/Welcome";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";

import SupplierLogin from "./pages/supplier/SupplierLogin";
import SupplierDashboard from "./pages/supplier/SupplierDashboard";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function App() {
    return (
        <BrowserRouter>
            <Routes>

                {/* Opening Page */}
                <Route path="/" element={<Welcome />} />

                {/* Admin Authentication */}
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />

                {/* Supplier Authentication */}
                <Route
                    path="/supplier/login"
                    element={<SupplierLogin />}
                />

                {/* Admin Dashboard */}
                <Route path="/dashboard" element={<Dashboard />}>
                    <Route
                        index
                        element={<h2>Admin Dashboard</h2>}
                    />

                    <Route
                        path="products"
                        element={<Products />}
                    />
                </Route>

                {/* Supplier Dashboard */}
                <Route
                    path="/supplier/dashboard"
                    element={<SupplierDashboard />}
                />

                {/* Invalid Routes */}
                <Route
                    path="*"
                    element={<Navigate to="/" replace />}
                />

            </Routes>

            <ToastContainer position="top-right" />
        </BrowserRouter>
    );
}

