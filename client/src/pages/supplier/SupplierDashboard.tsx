
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

import {
    getSupplierBatches,
    getSupplierReturns
} from "../../services/returnService";

import "./SupplierDashboard.css";

interface Batch {
    batch_id: number;
    batch_number: string;
    product_name: string;
    expiry_date: string | null;
    status: string;
}

interface ReturnRequest {
    return_id: number;
    status: string;
}

function SupplierDashboard() {

    const [batches, setBatches] = useState<Batch[]>([]);
    const [returns, setReturns] = useState<ReturnRequest[]>([]);
    const [loading, setLoading] = useState(true);

    // FETCH SUPPLIER DASHBOARD DATA
    const fetchDashboardData = async () => {
        try {
            setLoading(true);

            const [batchResponse, returnResponse] = await Promise.all([
                getSupplierBatches(),
                getSupplierReturns()
            ]);

            const batchData = Array.isArray(batchResponse)
                ? batchResponse
                : batchResponse.data || [];

            const returnData = Array.isArray(returnResponse)
                ? returnResponse
                : returnResponse.data || [];

            setBatches(batchData);
            setReturns(returnData);

        } catch (error: any) {
            console.error("Supplier dashboard error:", error);

            toast.error(
                error.response?.data?.message ||
                "Failed to load dashboard data"
            );

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDashboardData();
    }, []);

    // DYNAMIC COUNTS
    const total = batches.length;

    const approved = batches.filter(
        batch => batch.status === "approved"
    ).length;

    const pending = batches.filter(
        batch => batch.status === "pending_inspection"
    ).length;

    const rejected = batches.filter(
        batch => batch.status === "rejected"
    ).length;

    const recalled = batches.filter(
        batch => batch.status === "recalled"
    ).length;

    const totalReturns = returns.length;

    // LATEST FIVE BATCHES
    const recentBatches = [...batches]
        .sort((a, b) => b.batch_id - a.batch_id)
        .slice(0, 5);

    // DONUT CHART
    const approvedPercent = total
        ? (approved / total) * 100
        : 0;

    const pendingPercent = total
        ? (pending / total) * 100
        : 0;

    const rejectedPercent = total
        ? (rejected / total) * 100
        : 0;

    const recalledPercent = total
        ? (recalled / total) * 100
        : 0;

    const donutBackground = total === 0
        ? "#e5e7eb"
        : `conic-gradient(
            #22c55e 0% ${approvedPercent}%,
            #f59e0b ${approvedPercent}% ${approvedPercent + pendingPercent}%,
            #ef4444 ${approvedPercent + pendingPercent}% ${approvedPercent + pendingPercent + rejectedPercent}%,
            #8b5cf6 ${approvedPercent + pendingPercent + rejectedPercent}% 100%
        )`;

    const formatDate = (date: string | null) => {
        if (!date) return "-";

        return new Date(date).toLocaleDateString("en-IN");
    };

    const formatStatus = (status: string) => {
        return status
            .split("_")
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(" ");
    };

    // LOADING
    if (loading) {
        return (
            <div className="supplier-dashboard-loading">
                <p>Loading your dashboard...</p>
            </div>
        );
    }

    return (
        <>
            {/* HEADER */}

            <header className="supplier-topbar">

                <div>
                    <h1 className="supplier-page-title">
                        Dashboard
                    </h1>

                    <p className="supplier-welcome">
                        Welcome to your Supplier Portal! 👋
                    </p>
                </div>

                <div className="supplier-topbar-right">

                    <div className="supplier-user-info">

                        <div className="supplier-avatar">
                            S
                        </div>

                        <div>
                            <h3>Supplier</h3>
                            <p>Supplier Account</p>
                        </div>

                    </div>

                </div>

            </header>


            {/* STATISTICS */}

            <section className="supplier-stats">

                <div className="supplier-stat-card">
                    <div className="supplier-stat-icon stat-purple">
                        ▣
                    </div>

                    <h2>{total}</h2>
                    <p>Total Batches</p>
                </div>

                <div className="supplier-stat-card">
                    <div className="supplier-stat-icon stat-green">
                        ✓
                    </div>

                    <h2>{approved}</h2>
                    <p>Approved</p>
                </div>

                <div className="supplier-stat-card">
                    <div className="supplier-stat-icon stat-yellow">
                        ◷
                    </div>

                    <h2>{pending}</h2>
                    <p>Pending Inspection</p>
                </div>

                <div className="supplier-stat-card">
                    <div className="supplier-stat-icon stat-red">
                        ✕
                    </div>

                    <h2>{rejected}</h2>
                    <p>Rejected</p>
                </div>

                <div className="supplier-stat-card">
                    <div className="supplier-stat-icon stat-violet">
                        ↶
                    </div>

                    <h2>{totalReturns}</h2>
                    <p>Return Requests</p>
                </div>

            </section>


            {/* RECENT BATCHES AND CHART */}

            <section className="supplier-dashboard-grid">

                {/* RECENT BATCHES */}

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

                                {recentBatches.map(batch => (

                                    <tr key={batch.batch_id}>

                                        <td>{batch.batch_number}</td>

                                        <td>{batch.product_name}</td>

                                        <td>
                                            {formatDate(batch.expiry_date)}
                                        </td>

                                        <td>
                                            <span
                                                className={`supplier-status status-${batch.status}`}
                                            >
                                                {formatStatus(batch.status)}
                                            </span>
                                        </td>

                                    </tr>

                                ))}

                                {recentBatches.length === 0 && (
                                    <tr>
                                        <td colSpan={4}>
                                            No batches found.
                                        </td>
                                    </tr>
                                )}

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

                        <div
                            className="supplier-donut"
                            style={{
                                background: donutBackground
                            }}
                        >

                            <div className="supplier-donut-inner">

                                <strong>{total}</strong>
                                <span>Batches</span>

                            </div>

                        </div>

                        <div className="supplier-chart-legend">

                            <div className="supplier-legend-item">
                                <span className="supplier-legend-color legend-approved"></span>
                                Approved ({approved})
                            </div>

                            <div className="supplier-legend-item">
                                <span className="supplier-legend-color legend-pending"></span>
                                Pending ({pending})
                            </div>

                            <div className="supplier-legend-item">
                                <span className="supplier-legend-color legend-rejected"></span>
                                Rejected ({rejected})
                            </div>

                            <div className="supplier-legend-item">
                                <span
                                    className="supplier-legend-color"
                                    style={{ background: "#8b5cf6" }}
                                ></span>
                                Recalled ({recalled})
                            </div>

                        </div>

                    </div>

                </div>

            </section>
        </>
    );
}

export default SupplierDashboard;
