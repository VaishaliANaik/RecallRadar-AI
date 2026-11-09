
import "dotenv/config";
import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";

// Import Routes
import returnRequestRoutes from "./Routes/supplierReturn.js";
import batch from "./module/batch.js";
import Register from "./Routes/Register.js";
import profile from "./Routes/profile.js";
import SignIn from "./Routes/SignIn.js";
import productRoutes from "./Routes/productRoutes.js";
import supplier from "./module/Supplier.js";
import admin from "./Routes/adminReturn.js";
import adminDashboard from "./Routes/adminDashboard.js"
import adminPasswordChange from  "./Routes/adminProfile.js";
import publicBatchRoutes from "./Routes/publicBatchRoutes.js";

export const app = express();

// CORS CONFIGURATION
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

// MIDDLEWARE
app.use(express.json());
app.use(cookieParser());

// API ROUTES

// Signup
app.use("/api/auth", Register);

// Admin Login
app.use("/api/auth", SignIn);

// Profile
app.use("/api/auth", profile);

// Products
app.use("/api/products", productRoutes);

//Batch
app.use("/api/auth",batch);

//Suppliers
app.use("/api/auth",supplier);

// HOME ROUTE
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "RecallRadar API running"
    });
});

//Return route
app.use(
    "/api/supplier/returns",
    returnRequestRoutes
);

app.use("/uploads", express.static("uploads"));


app.use("/api/admin/returns",admin);

app.use("/api/admin/dashboard", adminDashboard);

app.use("/api/admin/profile",adminPasswordChange);

app.use("/api/public", publicBatchRoutes);

// SERVER START
const PORT = Number(process.env.PORT) || 6500;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
