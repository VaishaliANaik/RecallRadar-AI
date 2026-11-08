
import { useMemo, useState } from "react";
import "./SupplierBatches.css";

const dummyBatches = [
    {
        id: "BCH-1045",
        product: "Organic Milk",
        category: "Dairy",
        quantity: 500,
        manufacturingDate: "2026-10-01",
        expiryDate: "2026-11-15",
        status: "approved"
    },
    {
        id: "BCH-1044",
        product: "Mango Juice",
        category: "Beverages",
        quantity: 300,
        manufacturingDate: "2026-10-05",
        expiryDate: "2027-02-15",
        status: "pending_inspection"
    },
    {
        id: "BCH-1043",
        product: "Chocolate Biscuits",
        category: "Snacks",
        quantity: 200,
        manufacturingDate: "2026-09-20",
        expiryDate: "2027-03-20",
        status: "rejected"
    },
    {
        id: "BCH-1042",
        product: "Fresh Orange Juice",
        category: "Beverages",
        quantity: 400,
        manufacturingDate: "2026-09-15",
        expiryDate: "2026-12-15",
        status: "approved"
    },
    {
        id: "BCH-1041",
        product: "Whole Wheat Bread",
        category: "Bakery",
        quantity: 150,
        manufacturingDate: "2026-10-20",
        expiryDate: "2026-11-10",
        status: "pending_inspection"
    },
    {
        id: "BCH-1040",
        product: "Potato Chips",
        category: "Snacks",
        quantity: 250,
        manufacturingDate: "2026-08-10",
        expiryDate: "2027-01-10",
        status: "recalled"
    },
    {
        id: "BCH-1039",
        product: "Strawberry Yogurt",
        category: "Dairy",
        quantity: 350,
        manufacturingDate: "2026-10-12",
        expiryDate: "2026-11-25",
        status: "approved"
    },
    {
        id: "BCH-1038",
        product: "Tomato Ketchup",
        category: "Condiments",
        quantity: 180,
        manufacturingDate: "2026-09-01",
        expiryDate: "2027-09-01",
        status: "approved"
    }
];

const formatStatus = (status) => {
    return status
        .split("_")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
};

function SupplierBatches() {
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [selectedBatch, setSelectedBatch] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);

    const rowsPerPage = 5;

    const filteredBatches = useMemo(() => {
        return dummyBatches.filter(batch => {
            const matchesSearch =
                batch.id.toLowerCase().includes(search.toLowerCase()) ||
                batch.product.toLowerCase().includes(search.toLowerCase());

            const matchesStatus =
                statusFilter === "all" ||
                batch.status === statusFilter;

            return matchesSearch && matchesStatus;
        });
    }, [search, statusFilter]);

    const totalPages = Math.ceil(filteredBatches.length / rowsPerPage);

    const paginatedBatches = filteredBatches.slice(
        (currentPage - 1) * rowsPerPage,
        currentPage * rowsPerPage
    );

    const handleSearch = (value) => {
        setSearch(value);
        setCurrentPage(1);
    };

    const handleFilter = (value) => {
        setStatusFilter(value);
        setCurrentPage(1);
    };

    const counts = {
        total: dummyBatches.length,
        approved: dummyBatches.filter(b => b.status === "approved").length,
        pending: dummyBatches.filter(b => b.status === "pending_inspection").length,
        rejected: dummyBatches.filter(b => b.status === "rejected").length
    };

    return (
        <div className="supplier-batches-page">

            {/* HEADER */}
            <header className="supplier-batches-header">
                <div>
                    <h1>My Batches</h1>
                    <p>Manage and monitor all your submitted product batches.</p>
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
                        <p>View and track your product batch submissions.</p>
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
                        <option value="pending_inspection">Pending Inspection</option>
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
                                <tr key={batch.id}>
                                    <td className="batch-id">{batch.id}</td>
                                    <td className="batch-product">{batch.product}</td>
                                    <td>{batch.category}</td>
                                    <td>{batch.quantity} units</td>
                                    <td>{batch.manufacturingDate}</td>
                                    <td>{batch.expiryDate}</td>
                                    <td>
                                        <span className={`batch-status ${batch.status}`}>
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
                                    <td colSpan="8" className="batch-empty">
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
                        Showing {filteredBatches.length === 0 ? 0 : (currentPage - 1) * rowsPerPage + 1}
                        {" - "}
                        {Math.min(currentPage * rowsPerPage, filteredBatches.length)}
                        {" of "}{filteredBatches.length} records
                    </p>

                    <div>
                        <button
                            disabled={currentPage === 1}
                            onClick={() => setCurrentPage(p => p - 1)}
                        >
                            Previous
                        </button>

                        <span>{currentPage} / {Math.max(totalPages, 1)}</span>

                        <button
                            disabled={currentPage >= totalPages || totalPages === 0}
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
                                <p>{selectedBatch.id}</p>
                            </div>

                            <button onClick={() => setSelectedBatch(null)}>
                                ×
                            </button>
                        </div>

                        <div className="batch-modal-content">
                            <div>
                                <span>Product</span>
                                <strong>{selectedBatch.product}</strong>
                            </div>

                            <div>
                                <span>Category</span>
                                <strong>{selectedBatch.category}</strong>
                            </div>

                            <div>
                                <span>Quantity</span>
                                <strong>{selectedBatch.quantity} units</strong>
                            </div>

                            <div>
                                <span>Manufacturing Date</span>
                                <strong>{selectedBatch.manufacturingDate}</strong>
                            </div>

                            <div>
                                <span>Expiry Date</span>
                                <strong>{selectedBatch.expiryDate}</strong>
                            </div>

                            <div>
                                <span>Status</span>
                                <strong>{formatStatus(selectedBatch.status)}</strong>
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
