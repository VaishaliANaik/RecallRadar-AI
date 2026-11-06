
import express from "express";

import {
    authMiddleware
} from "../middleware/authMiddleware.js";

const router = express.Router();

// Get logged-in user
router.get("/me", authMiddleware, (req, res) => {

    return res.json({
        success: true,
        message: "Profile accessed successfully",
        user: req.user
    });

});

// Logout
router.post("/logout", (req, res) => {

    res.clearCookie("token", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax"
    });

    return res.json({
        success: true,
        message: "Logged out successfully"
    });

});

export default router;
