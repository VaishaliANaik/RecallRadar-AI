
import express from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import pool from "../config/db.js";

const router = express.Router();

// Get logged-in user's complete profile
router.get("/me", authMiddleware, async (req, res) => {
    try {
        const [rows] = await pool.execute(
            `SELECT
                id,
                name,
                email,
                role,
                phone,
                address,
                gst_number,
                status
             FROM users
             WHERE id = ?`,
            [req.user.id]
        );

        if (rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "User profile not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Profile accessed successfully",
            user: rows[0]
        });

    } catch (error) {
        console.error("GET PROFILE ERROR:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch profile"
        });
    }
});

// Logout
router.post("/logout", (req, res) => {
    res.clearCookie("token", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax"
    });

    return res.status(200).json({
        success: true,
        message: "Logged out successfully"
    });
});

export default router;
