
export const authAdmin = (req, res, next) => {

    try {

        const user = req.user;

        // Check authentication
        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Authentication required"
            });
        }

        // Check admin role
        const allowedRoles = ["admin", "super_admin"];

        if (!allowedRoles.includes(user.role)) {
            return res.status(403).json({
                success: false,
                message: "Admin access required"
            });
        }

        next();

    } catch (error) {

        console.error("AuthAdmin Error:", error);

        return res.status(500).json({
            success: false,
            message: "Authorization failed"
        });

    }
};

export default function authSupplier(req, res, next) {
  if (req.user?.role !== "supplier") {
    return res.status(403).json({
      success: false,
      message: "Supplier access only"
    });
  }

  next();
}