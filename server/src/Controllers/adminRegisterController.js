
import bcrypt from "bcryptjs";
import crypto from "node:crypto";
import pool from "../config/db.js";

function validKey(submitted, expected) {

    if (
        typeof submitted !== "string" ||
        typeof expected !== "string" ||
        !expected
    ) {
        return false;
    }

    const a = crypto.createHash("sha256")
        .update(submitted)
        .digest();

    const b = crypto.createHash("sha256")
        .update(expected)
        .digest();

    return crypto.timingSafeEqual(a, b);
}

export async function registerAdminController(req, res) {

    const {
        name,
        email,
        password,
        invitationKey
    } = req.body || {};

    // Validate input
    if (
        typeof name !== "string" ||
        name.trim().length < 3 ||
        typeof email !== "string" ||
        !/^\S+@\S+\.\S+$/.test(email) ||
        typeof password !== "string" ||
        password.length < 8 ||
        !/[A-Z]/.test(password) ||
        !/[0-9]/.test(password)
    ) {

        return res.status(400).json({
            success: false,
            message: "Enter a valid name, email and strong password"
        });

    }

    // Check invitation key configuration
    if (!process.env.ADMIN_INVITATION_KEY) {

        console.error("ADMIN_INVITATION_KEY is missing");

        return res.status(503).json({
            success: false,
            message: "Admin registration is not configured"
        });

    }

    // Verify invitation key
    if (
        !validKey(
            invitationKey,
            process.env.ADMIN_INVITATION_KEY
        )
    ) {

        return res.status(403).json({
            success: false,
            message: "Invalid invitation key"
        });

    }

    try {

        const normalizedEmail = email.trim().toLowerCase();

        const hash = await bcrypt.hash(password, 12);

        const [result] = await pool.execute(
            `INSERT INTO admins
             (name, email, password, role)
             VALUES (?, ?, ?, ?)`,
            [
                name.trim(),
                normalizedEmail,
                hash,
                "admin"
            ]
        );

        return res.status(201).json({
            success: true,
            message: "Admin account created. Please log in.",
            adminId: result.insertId
        });

    } catch (error) {

        if (error.code === "ER_DUP_ENTRY") {

            return res.status(409).json({
                success: false,
                message: "Admin email already registered"
            });

        }

        console.error("ADMIN SIGNUP ERROR:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to register admin"
        });

    }

}
