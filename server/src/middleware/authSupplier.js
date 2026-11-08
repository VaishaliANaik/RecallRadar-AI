
export const authSupplier = (req, res, next) => {
    try {
        const user = req.user;

        // Check authentication
        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Authentication required"
            });
        }

        // Allow only Supplier accounts
        if (user.role !== "supplier") {
            return res.status(403).json({
                success: false,
                message: "Supplier access required"
            });
        }

        next();

    } catch (error) {
        console.error("AuthSupplier Error:", error);

        return res.status(500).json({
            success: false,
            message: "Authorization failed"
        });
    }
};
