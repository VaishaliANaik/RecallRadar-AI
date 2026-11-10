
import { useEffect, useMemo, useState } from "react";
import { toast } from "react-toastify";
import { getSupplierBatches } from "../../services/returnService";
import "./SupplierBatches.css";

interface Batch {
    batch_id: number;
    batch_number: string;
    product_id: number;
    product_name: string;
    category: string;
    quantity: number;
    manufacturing_date: string | null;
    expiry_date: string | null;
    status: string;
}

const formatStatus = (status: string) => {
    return status
        .split("_")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
};

const formatDate = (date: string | null) => {
    if (!date) return "-";

    return new Date(date).toLocaleDateString("en-IN");
};

function SupplierBatches() {

    // API DATA
    const [batches, setBatches] = useState<Batch[]>([]);

    // SEARCH AND FILTER
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [selectedBatch, setSelectedBatch] = useState<Batch | null>(null);

    // PAGINATION
    const [currentPage, setCurrentPage] = useState(1);
    const rowsPerPage = 5;

    // LOADING
    const [loading, setLoading] = useState(true);

    // FETCH SUPPLIER BATCHES
    const fetchBatches = async () => {
        try {
            setLoading(true);

            const response = await getSupplierBatches();

            console.log("SUPPLIER BATCH RESPONSE:", response);

            const batchData = Array.isArray(response)
                ? response
                : response.data || [];

            setBatches(batchData);

        } catch (error: any) {
            console.error("Fetch supplier batches error:", error);

            toast.error(
                error.response?.data?.message ||
                "Failed to fetch supplier batches"
            );

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBatches();
    }, []);

    // SUMMARY COUNTS
    const counts = {
        total: batches.length,

        approved: batches.filter(
            b => b.status === "approved"
        ).length,

        pending: batches.filter(
            b => b.status === "pending_inspection"
        ).length,

        rejected: batches.filter(
            b => b.status === "rejected"
        ).length
    };

    // SEARCH AND FILTER
    const filteredBatches = useMemo(() => {

        return batches.filter(batch => {

            const searchText = search.toLowerCase();

            const matchesSearch =
                batch.batch_number.toLowerCase().includes(searchText) ||
                batch.product_name.toLowerCase().includes(searchText);

            const matchesStatus =
                statusFilter === "all" ||
                batch.status === statusFilter;

            return matchesSearch && matchesStatus;
        });

    }, [batches, search, statusFilter]);

    // PAGINATION
    const totalPages = Math.ceil(
        filteredBatches.length / rowsPerPage
    );

    const paginatedBatches = filteredBatches.slice(
        (currentPage - 1) * rowsPerPage,
        currentPage * rowsPerPage
    );

    // PREVENT INVALID PAGE AFTER SEARCH OR FILTER
    useEffect(() => {
        const pages = Math.ceil(
            filteredBatches.length / rowsPerPage
        );

        if (currentPage > Math.max(pages, 1)) {
            setCurrentPage(Math.max(pages, 1));
        }
    }, [filteredBatches.length, currentPage]);

    const handleSearch = (value: string) => {
        setSearch(value);
        setCurrentPage(1);
    };

    const handleFilter = (value: string) => {
        setStatusFilter(value);
        setCurrentPage(1);
    };

    // LOADING SCREEN
    if (loading) {
        return (
            <div className="supplier-batches-page">
                <p>Loading your batches...</p>
            </div>
        );
    }

    return (

        <div className="supplier-batches-page">

            {/* HEADER */}

            <header className="supplier-batches-header">

                <div>
                    <h1>My Batches</h1>

                    <p>
                        Manage and monitor all your submitted product batches.
                    </p>
                </div>

                <div className="supplier-batches-date">
                    <span>▦</span> Batch Overview
                </div>

            </header>


            {/* SUMMARY CARDS */}

            <section className="batch-summary-grid">

                <div className="batch-summary-card">
                    <div className="batch-summary-icon purple">▣</div>

                    <div>
                        <p>Total Batches</p>
                        <h2>{counts.total}</h2>
                    </div>
                </div>

                <div className="batch-summary-card">
                    <div className="batch-summary-icon green">✓</div>

                    <div>
                        <p>Approved</p>
                        <h2>{counts.approved}</h2>
                    </div>
                </div>

                <div className="batch-summary-card">
                    <div className="batch-summary-icon yellow">◷</div>

                    <div>
                        <p>Pending</p>
                        <h2>{counts.pending}</h2>
                    </div>
                </div>

                <div className="batch-summary-card">
                    <div className="batch-summary-icon red">✕</div>

                    <div>
                        <p>Rejected</p>
                        <h2>{counts.rejected}</h2>
                    </div>
                </div>

            </section>


            {/* BATCH TABLE */}

            <section className="supplier-batches-panel">

                <div className="supplier-batches-panel-heading">

                    <div>
                        <h2>All Batches</h2>

                        <p>
                            View and track your product batch submissions.
                        </p>
                    </div>

                    <span className="batch-total-label">
                        {filteredBatches.length} Records
                    </span>

                </div>


                {/* SEARCH AND FILTER */}

                <div className="batch-toolbar">

                    <div className="batch-search">

                        <span>⌕</span>

                        <input
                            type="text"
                            placeholder="Search batch ID or product..."
                            value={search}
                            onChange={e => handleSearch(e.target.value)}
                        />

                    </div>

                    <select
                        value={statusFilter}
                        onChange={e => handleFilter(e.target.value)}
                    >
                        <option value="all">All Status</option>
                        <option value="approved">Approved</option>
                        <option value="pending_inspection">
                            Pending Inspection
                        </option>
                        <option value="rejected">Rejected</option>
                        <option value="recalled">Recalled</option>
                    </select>

                </div>


                {/* TABLE */}

                <div className="batch-table-wrapper">

                    <table className="supplier-batches-table">

                        <thead>
                            <tr>
                                <th>Batch ID</th>
                                <th>Product</th>
                                <th>Category</th>
                                <th>Quantity</th>
                                <th>Manufacturing</th>
                                <th>Expiry Date</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>

                            {paginatedBatches.map(batch => (

                                <tr key={batch.batch_id}>

                                    <td className="batch-id">
                                        {batch.batch_number}
                                    </td>

                                    <td className="batch-product">
                                        {batch.product_name}
                                    </td>

                                    <td>
                                        {batch.category || "-"}
                                    </td>

                                    <td>
                                        {batch.quantity} units
                                    </td>

                                    <td>
                                        {formatDate(batch.manufacturing_date)}
                                    </td>

                                    <td>
                                        {formatDate(batch.expiry_date)}
                                    </td>

                                    <td>
                                        <span
                                            className={`batch-status ${batch.status}`}
                                        >
                                            {formatStatus(batch.status)}
                                        </span>
                                    </td>

                                    <td>
                                        <button
                                            className="batch-view-btn"
                                            onClick={() => setSelectedBatch(batch)}
                                        >
                                            View
                                        </button>
                                    </td>

                                </tr>

                            ))}

                            {paginatedBatches.length === 0 && (

                                <tr>
                                    <td colSpan={8} className="batch-empty">
                                        No batches found.
                                    </td>
                                </tr>

                            )}

                        </tbody>

                    </table>

                </div>


                {/* PAGINATION */}

                <div className="batch-pagination">

                    <p>
                        Showing{" "}
                        {filteredBatches.length === 0
                            ? 0
                            : (currentPage - 1) * rowsPerPage + 1}

                        {" - "}

                        {Math.min(
                            currentPage * rowsPerPage,
                            filteredBatches.length
                        )}

                        {" of "}
                        {filteredBatches.length} records
                    </p>

                    <div>

                        <button
                            disabled={currentPage === 1}
                            onClick={() => setCurrentPage(p => p - 1)}
                        >
                            Previous
                        </button>

                        <span>
                            {currentPage} / {Math.max(totalPages, 1)}
                        </span>

                        <button
                            disabled={
                                currentPage >= totalPages ||
                                totalPages === 0
                            }
                            onClick={() => setCurrentPage(p => p + 1)}
                        >
                            Next
                        </button>

                    </div>

                </div>

            </section>


            {/* BATCH DETAILS MODAL */}

            {selectedBatch && (

                <div
                    className="batch-modal-overlay"
                    onClick={() => setSelectedBatch(null)}
                >

                    <div
                        className="batch-modal"
                        onClick={e => e.stopPropagation()}
                    >

                        <div className="batch-modal-header">

                            <div>
                                <h2>Batch Details</h2>
                                <p>{selectedBatch.batch_number}</p>
                            </div>

                            <button onClick={() => setSelectedBatch(null)}>
                                ×
                            </button>

                        </div>


                        <div className="batch-modal-content">

                            <div>
                                <span>Product</span>
                                <strong>{selectedBatch.product_name}</strong>
                            </div>

                            <div>
                                <span>Category</span>
                                <strong>{selectedBatch.category || "-"}</strong>
                            </div>

                            <div>
                                <span>Quantity</span>
                                <strong>{selectedBatch.quantity} units</strong>
                            </div>

                            <div>
                                <span>Manufacturing Date</span>
                                <strong>
                                    {formatDate(selectedBatch.manufacturing_date)}
                                </strong>
                            </div>

                            <div>
                                <span>Expiry Date</span>
                                <strong>
                                    {formatDate(selectedBatch.expiry_date)}
                                </strong>
                            </div>

                            <div>
                                <span>Status</span>

                                <strong
                                    className={`batch-status ${selectedBatch.status}`}
                                >
                                    {formatStatus(selectedBatch.status)}
                                </strong>
                            </div>

                        </div>

                        <button
                            className="batch-modal-close"
                            onClick={() => setSelectedBatch(null)}
                        >
                            Close
                        </button>

                    </div>

                </div>

            )}

        </div>
    );
}

export default SupplierBatches;
