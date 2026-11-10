import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Welcome from "./pages/Welcome";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

//admin components
import Dashboard from "./pages/Dashboard";
import AdminProfile from "./pages/admin/adminProfile";
import Products from "./pages/Products";
import Batches from "./pages/Batches";
import Supplier from "./pages/admin/SupplierPage";
import AdminDashboard from "./pages/admin/adminDashboard";

// Supplier components
import SupplierLogin from "./pages/supplier/SupplierLogin";
import SupplierLayout from "./pages/supplier/SupplierLayout";
import SupplierDashboard from "./pages/supplier/SupplierDashboard";
import SupplierProfile from "./pages/supplier/SupplierProfile";
import SupplierBatches from "./pages/supplier/SupplierBatches";
import SupplierReturns from "./pages/supplier/SupplierReturns";
import AdminReturnRequests from "./pages/admin/ReturnRequests";

//Public 
import BatchTracking from "./pages/BatchTracting";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function App() {
  return (
    <BrowserRouter>

      <Routes>
        <Route path="/track/batch/:id" element={<BatchTracking />} />
        {/* Opening Page */}
        <Route path="/" element={<Welcome />} />

        {/* Admin Authentication */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Supplier Login */}
        <Route path="/supplier/login" element={<SupplierLogin />} />

        {/* Admin Dashboard */}
        <Route path="/dashboard" element={<Dashboard />}>
          <Route index element={<AdminDashboard />} />
          <Route path="products" element={<Products />} />
          <Route path="batches" element={<Batches />} />
          <Route path="suppliers" element={<Supplier />} />
          <Route path="return-requests" element={<AdminReturnRequests/>}/>
          <Route path="/dashboard/profile" element={<AdminProfile />} />
        </Route>

        {/* Supplier Portal */}
        <Route path="/supplier" element={<SupplierLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />

          <Route path="dashboard" element={<SupplierDashboard />} />

          <Route path="profile" element={<SupplierProfile />} />

          <Route path="batches" element={<SupplierBatches />} />

          <Route path="returns" element={<SupplierReturns />} />
        </Route>
      </Routes>

      <ToastContainer position="top-right" />
    </BrowserRouter>
  );
}
