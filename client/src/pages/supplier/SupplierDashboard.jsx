
import { Link } from "react-router-dom";
import "./SupplierDashboard.css";

const stats = [
    {
        title: "Total Batches",
        value: 24,
        icon: "▣",
        color: "stat-purple"
    },
    {
        title: "Approved",
        value: 16,
        icon: "✓",
        color: "stat-green"
    },
    {
        title: "Pending Inspection",
        value: 5,
        icon: "◷",
        color: "stat-yellow"
    },
    {
        title: "Rejected",
        value: 3,
        icon: "✕",
        color: "stat-red"
    },
    {
        title: "Return Requests",
        value: 7,
        icon: "↶",
        color: "stat-violet"
    }
];

const recentBatches = [
    {
        id: "BCH-1045",
        product: "Milk",
        expiryDate: "2025-06-30",
        status: "Approved"
    },
    {
        id: "BCH-1044",
        product: "Juice",
        expiryDate: "2025-05-20",
        status: "Pending"
    },
    {
        id: "BCH-1043",
        product: "Biscuits",
        expiryDate: "2025-04-10",
        status: "Rejected"
    }
];

function SupplierDashboard() {
    return (
        <>
            {/* HEADER */}
            <header className="supplier-topbar">

                <div>
                    <h1 className="supplier-page-title">
                        Dashboard
                    </h1>

                    <p className="supplier-welcome">
                        Welcome back, ABC Suppliers! 👋
                    </p>
                </div>

                <div className="supplier-topbar-right">

                    <button
                        className="supplier-notification"
                        aria-label="Notifications"
                        type="button"
                    >
                        ♧
                    </button>

                    <div className="supplier-user-info">
                        <div className="supplier-avatar">
                            A
                        </div>

                        <div>
                            <h3>ABC Suppliers</h3>
                            <p>Supplier</p>
                        </div>
                    </div>

                </div>
            </header>

            {/* STATISTICS */}
            <section className="supplier-stats">

                {stats.map((stat) => (
                    <div
                        className="supplier-stat-card"
                        key={stat.title}
                    >
                        <div className={`supplier-stat-icon ${stat.color}`}>
                            {stat.icon}
                        </div>

                        <h2>{stat.value}</h2>
                        <p>{stat.title}</p>
                    </div>
                ))}

            </section>

            {/* RECENT BATCHES AND CHART */}
            <section className="supplier-dashboard-grid">

                <div className="supplier-panel">

                    <div className="supplier-panel-header">
                        <h2>Recent Batches</h2>

                        <Link
                            to="/supplier/batches"
                            className="supplier-view-all"
                        >
                            View All →
                        </Link>
                    </div>

                    <div className="supplier-table-wrapper">

                        <table className="supplier-recent-table">

                            <thead>
                                <tr>
                                    <th>Batch ID</th>
                                    <th>Product</th>
                                    <th>Expiry Date</th>
                                    <th>Status</th>
                                </tr>
                            </thead>

                            <tbody>
                                {recentBatches.map((batch) => (
                                    <tr key={batch.id}>
                                        <td>{batch.id}</td>
                                        <td>{batch.product}</td>
                                        <td>{batch.expiryDate}</td>
                                        <td>
                                            <span className={`supplier-status status-${batch.status.toLowerCase()}`}>
                                                {batch.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>

                        </table>
                    </div>
                </div>

                {/* STATUS CHART */}
                <div className="supplier-panel">

                    <div className="supplier-panel-header">
                        <h2>Batch Status Overview</h2>
                    </div>

                    <div className="supplier-chart-content">

                        <div className="supplier-donut">
                            <div className="supplier-donut-inner">
                                <strong>24</strong>
                                <span>Batches</span>
                            </div>
                        </div>

                        <div className="supplier-chart-legend">

                            <div className="supplier-legend-item">
                                <span className="supplier-legend-color legend-approved"></span>
                                Approved (16)
                            </div>

                            <div className="supplier-legend-item">
                                <span className="supplier-legend-color legend-pending"></span>
                                Pending (5)
                            </div>

                            <div className="supplier-legend-item">
                                <span className="supplier-legend-color legend-rejected"></span>
                                Rejected (3)
                            </div>

                        </div>
                    </div>
                </div>

            </section>
        </>
    );
}

export default SupplierDashboard;
