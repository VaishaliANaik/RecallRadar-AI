
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import pool from "../config/db.js";
import dotenv from "dotenv";

dotenv.config();

const cookie_parameter = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 1000
};

// =====================================
// ADMIN LOGIN
// =====================================

export async function authController(req, res) {

    const { email, password } = req.body || {};

    if (!email || !password) {
        return res.status(400).json({
            success: false,
            message: "Email and password required"
        });
    }

    try {

        const normalizedEmail = email.trim().toLowerCase();

        // Search ONLY in admins table
        const [rows] = await pool.execute(
            "SELECT * FROM admins WHERE email = ?",
            [normalizedEmail]
        );

        if (rows.length === 0) {
            return res.status(401).json({
                success: false,
                message: "Invalid admin email or password"
            });
        }

        const admin = rows[0];

        // Verify password
        const isMatch = await bcrypt.compare(
            password,
            admin.password
        );

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid admin email or password"
            });
        }

        // Verify admin role
        const allowedRoles = ["admin", "super_admin"];

        if (!allowedRoles.includes(admin.role)) {
            return res.status(403).json({
                success: false,
                message: "Admin access not permitted"
            });
        }

        // Generate JWT
        const token = jwt.sign(
            {
                id: admin.admin_id,
                admin_id: admin.admin_id,
                name: admin.name,
                email: admin.email,
                role: admin.role,
                accountType: "admin"
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1h"
            }
        );

        // Set cookie
        res.cookie(
            "token",
            token,
            cookie_parameter
        );

        return res.status(200).json({
            success: true,
            message: "Admin login successful",

            user: {
                id: admin.admin_id,
                name: admin.name,
                email: admin.email,
                role: admin.role
            }
        });

    } catch (error) {

        console.error("ADMIN LOGIN ERROR:", error);

        return res.status(500).json({
            success: false,
            message: "Server error during admin login"
        });

    }
}
