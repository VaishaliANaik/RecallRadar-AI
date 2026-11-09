
import pool from "../config/db.js";

// ADMIN DASHBOARD STATISTICS
export const getAdminDashboardStats = async (req, res) => {
    try {
        const [
            [productCount],
            [supplierCount],
            [batchCount],
            [batchStatus],
            [returnStats],
            [expiringBatches]
        ] = await Promise.all([

            // Total products
            pool.query(`
                SELECT COUNT(*) AS totalProducts
                FROM products
            `),

            // Total active suppliers
            pool.query(`
                SELECT COUNT(*) AS totalSuppliers
                FROM users
                WHERE role = 'supplier'
                AND status = 'active'
            `),

            // Total batches
            pool.query(`
                SELECT COUNT(*) AS totalBatches
                FROM batches
            `),

            // Batch status distribution
            pool.query(`
                SELECT
                    COUNT(*) AS total,
                    SUM(status = 'approved') AS approved,
                    SUM(status = 'pending_inspection') AS pending,
                    SUM(status = 'rejected') AS rejected,
                    SUM(status = 'recalled') AS recalled
                FROM batches
            `),

            // Return request statistics
            pool.query(`
                SELECT
                    COUNT(*) AS totalReturns,
                    SUM(status = 'pending') AS pendingReturns,
                    SUM(status = 'approved') AS approvedReturns,
                    SUM(status = 'rejected') AS rejectedReturns,
                    SUM(status = 'completed') AS completedReturns
                FROM return_requests
            `),

            // Batches expiring within the next 30 days
            pool.query(`
                SELECT COUNT(*) AS expiringSoon
                FROM batches
                WHERE expiry_date >= CURDATE()
                AND expiry_date <= DATE_ADD(CURDATE(), INTERVAL 30 DAY)
                AND status = 'approved'
            `)
        ]);

        const stats = {
            products: productCount[0].totalProducts,
            suppliers: supplierCount[0].totalSuppliers,
            batches: {
                total: batchCount[0].totalBatches,
                approved: batchStatus[0].approved || 0,
                pending: batchStatus[0].pending || 0,
                rejected: batchStatus[0].rejected || 0,
                recalled: batchStatus[0].recalled || 0
            },
            returns: {
                total: returnStats[0].totalReturns,
                pending: returnStats[0].pendingReturns || 0,
                approved: returnStats[0].approvedReturns || 0,
                rejected: returnStats[0].rejectedReturns || 0,
                completed: returnStats[0].completedReturns || 0
            },
            expiringSoon: expiringBatches[0].expiringSoon
        };

        return res.status(200).json({
            success: true,
            message: "Admin dashboard statistics fetched successfully",
            data: stats
        });

    } catch (error) {
        console.error("ADMIN DASHBOARD STATS ERROR:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch dashboard statistics"
        });
    }
};
