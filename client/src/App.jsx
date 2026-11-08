
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

// Existing pages
import Welcome from "./pages/Welcome";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import Batches from "./pages/Batches";
import Supplier from "./pages/SupplierPage";

// Supplier pages
import SupplierLogin from "./pages/supplier/SupplierLogin";
import SupplierDashboard from "./pages/supplier/SupplierDashboard";
import SupplierLayout from "./pages/supplier/SupplierLayout";
import SupplierProfile from "./pages/supplier/SupplierProfile";
import SupplierBatches from "./pages/supplier/SupplierBatches";
import SupplierReturns from "./pages/supplier/SupplierReturns";

// Toast notifications
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* =========================
            LANDING PAGE
        ========================= */}
        <Route
          path="/"
          element={<Welcome />}
        />

        {/* =========================
            ADMIN AUTHENTICATION
        ========================= */}
        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/signup"
          element={<Signup />}
        />

        {/* =========================
            SUPPLIER LOGIN
        ========================= */}
        <Route
          path="/supplier/login"
          element={<SupplierLogin />}
        />

        {/* =========================
            ADMIN DASHBOARD
        ========================= */}
        <Route
          path="/dashboard"
          element={<Dashboard />}
        >
          <Route
            index
            element={<h2>Admin Dashboard</h2>}
          />

          <Route
            path="products"
            element={<Products />}
          />

          <Route
            path="batches"
            element={<Batches />}
          />

          <Route
            path="Suppliers"
            element={<Supplier />}
          />
        </Route>

        {/* =========================
            SUPPLIER PORTAL
        ========================= */}
        <Route
          path="/supplier"
          element={<SupplierLayout />}
        >

          {/* Supplier Dashboard */}
          <Route
            path="dashboard"
            element={<SupplierDashboard />}
          />

          {/* Supplier Profile */}
          <Route
            path="profile"
            element={<SupplierProfile />}
          />

          {/* Supplier Batches */}
          <Route
            path="batches"
            element={<SupplierBatches />}
          />

          {/* Supplier Return Requests */}
          <Route
            path="returns"
            element={<SupplierReturns />}
          />

        </Route>

        {/* =========================
            INVALID ROUTES
        ========================= */}
        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Routes>

      {/* TOAST NOTIFICATIONS */}
      <ToastContainer position="top-right" />

    </BrowserRouter>
  );
}

export default App;
