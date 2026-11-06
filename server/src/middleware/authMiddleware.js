
import jwt from "jsonwebtoken";

// =====================================
// VERIFY JWT TOKEN
// =====================================

export const authMiddleware = (req, res, next) => {

    const token = req.cookies?.token;

    if (!token) {

        return res.status(401).json({
            success: false,
            message: "Access denied. Token missing"
        });

    }

    try {

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        req.user = decoded;

        next();

    } catch (error) {

        return res.status(401).json({
            success: false,
            message: "Invalid or expired token"
        });

    }

};


// =====================================
// CHECK ADMIN ROLE
// =====================================

export const adminMiddleware = (req, res, next) => {

    const allowedRoles = ["admin", "super_admin"];

    if (
        !req.user ||
        !allowedRoles.includes(req.user.role) ||
        req.user.accountType !== "admin"
    ) {

        return res.status(403).json({
            success: false,
            message: "Access denied. Admin privileges required"
        });

    }

    next();

};
