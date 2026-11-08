
import { useMemo, useState } from "react";
import "./SupplierReturns.css";

const dummyReturns = [
    {
        id: "RET-2051",
        batchId: "BCH-1045",
        product: "Organic Milk",
        quantity: 50,
        reason: "Damaged packaging",
        requestDate: "2026-11-02",
        status: "approved",
        description: "Several milk packets were found with damaged packaging during storage."
    },
    {
        id: "RET-2050",
        batchId: "BCH-1044",
        product: "Mango Juice",
        quantity: 30,
        reason: "Quality issue",
        requestDate: "2026-11-01",
        status: "pending",
        description: "The product quality needs further inspection before processing the return."
    },
    {
        id: "RET-2049",
        batchId: "BCH-1043",
        product: "Chocolate Biscuits",
        quantity: 20,
        reason: "Expired products",
        requestDate: "2026-10-29",
        status: "rejected",
        description: "The submitted return request was rejected after reviewing the batch details."
    },
    {
        id: "RET-2048",
        batchId: "BCH-1042",
        product: "Fresh Orange Juice",
        quantity: 40,
        reason: "Incorrect labelling",
        requestDate: "2026-10-27",
        status: "approved",
        description: "The product labels do not match the required product information."
    },
    {
        id: "RET-2047",
        batchId: "BCH-1041",
        product: "Whole Wheat Bread",
        quantity: 15,
        reason: "Damaged products",
        requestDate: "2026-10-25",
        status: "pending",
        description: "Some units were damaged during transportation."
    },
    {
        id: "RET-2046",
        batchId: "BCH-1040",
        product: "Potato Chips",
        quantity: 25,
        reason: "Product recall",
        requestDate: "2026-10-20",
        status: "approved",
        description: "Return requested for products belonging to a recalled batch."
    },
    {
        id: "RET-2045",
        batchId: "BCH-1039",
        product: "Strawberry Yogurt",
        quantity: 35,
        reason: "Temperature issue",
        requestDate: "2026-10-18",
        status: "pending",
        description: "The products may have been exposed to unsuitable storage temperatures."
    },
    {
        id: "RET-2044",
        batchId: "BCH-1038",
        product: "Tomato Ketchup",
        quantity: 10,
        reason: "Incorrect quantity",
        requestDate: "2026-10-15",
        status: "rejected",
        description: "The submitted quantity did not match the verification records."
    }
];

const formatStatus = (status) =>
    status.charAt(0).toUpperCase() + status.slice(1);

function SupplierReturns() {
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [selectedReturn, setSelectedReturn] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);

    const rowsPerPage = 5;

    const counts = {
        total: dummyReturns.length,
        approved: dummyReturns.filter(r => r.status === "approved").length,
        pending: dummyReturns.filter(r => r.status === "pending").length,
        rejected: dummyReturns.filter(r => r.status === "rejected").length
    };

    const filteredReturns = useMemo(() => {
        return dummyReturns.filter(request => {
            const searchText = search.toLowerCase();

            const matchesSearch =
                request.id.toLowerCase().includes(searchText) ||
                request.batchId.toLowerCase().includes(searchText) ||
                request.product.toLowerCase().includes(searchText);

            const matchesStatus =
                statusFilter === "all" ||
                request.status === statusFilter;

            return matchesSearch && matchesStatus;
        });
    }, [search, statusFilter]);

    const totalPages = Math.ceil(filteredReturns.length / rowsPerPage);

    const paginatedReturns = filteredReturns.slice(
        (currentPage - 1) * rowsPerPage,
        currentPage * rowsPerPage
    );

    const handleSearch = (value) => {
        setSearch(value);
        setCurrentPage(1);
    };

    const handleStatusFilter = (value) => {
        setStatusFilter(value);
        setCurrentPage(1);
    };

    return (
        <div className="supplier-returns-page">

            {/* PAGE HEADER */}
            <header className="supplier-returns-header">
                <div>
                    <h1>Return Requests</h1>
                    <p>
                        Track and manage your product return requests.
                    </p>
                </div>

                <div className="returns-header-tag">
                    <span>↶</span>
                    Return Overview
                </div>
            </header>

            {/* SUMMARY CARDS */}
            <section className="returns-summary-grid">

                <div className="returns-summary-card">
                    <div className="returns-summary-icon purple">↶</div>
                    <div>
                        <p>Total Requests</p>
                        <h2>{counts.total}</h2>
                    </div>
                </div>

                <div className="returns-summary-card">
                    <div className="returns-summary-icon green">✓</div>
                    <div>
                        <p>Approved</p>
                        <h2>{counts.approved}</h2>
                    </div>
                </div>

                <div className="returns-summary-card">
                    <div className="returns-summary-icon yellow">◷</div>
                    <div>
                        <p>Pending</p>
                        <h2>{counts.pending}</h2>
                    </div>
                </div>

                <div className="returns-summary-card">
                    <div className="returns-summary-icon red">✕</div>
                    <div>
                        <p>Rejected</p>
                        <h2>{counts.rejected}</h2>
                    </div>
                </div>

            </section>

            {/* REQUEST TABLE */}
            <section className="supplier-returns-panel">

                <div className="returns-panel-heading">
                    <div>
                        <h2>All Return Requests</h2>
                        <p>
                            View the status and details of your return submissions.
                        </p>
                    </div>

                    <span className="returns-record-count">
                        {filteredReturns.length} Records
                    </span>
                </div>

                {/* SEARCH AND FILTER */}
                <div className="returns-toolbar">

                    <div className="returns-search">
                        <span>⌕</span>

                        <input
                            type="text"
                            placeholder="Search request ID, batch ID or product..."
                            value={search}
                            onChange={e => handleSearch(e.target.value)}
                        />
                    </div>

                    <select
                        value={statusFilter}
                        onChange={e => handleStatusFilter(e.target.value)}
                    >
                        <option value="all">All Status</option>
                        <option value="approved">Approved</option>
                        <option value="pending">Pending</option>
                        <option value="rejected">Rejected</option>
                    </select>

                </div>

                {/* TABLE */}
                <div className="returns-table-wrapper">
                    <table className="supplier-returns-table">

                        <thead>
                            <tr>
                                <th>Request ID</th>
                                <th>Batch ID</th>
                                <th>Product</th>
                                <th>Quantity</th>
                                <th>Reason</th>
                                <th>Request Date</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {paginatedReturns.map(request => (
                                <tr key={request.id}>

                                    <td className="return-request-id">
                                        {request.id}
                                    </td>

                                    <td>{request.batchId}</td>

                                    <td className="return-product">
                                        {request.product}
                                    </td>

                                    <td>{request.quantity} units</td>

                                    <td>{request.reason}</td>

                                    <td>{request.requestDate}</td>

                                    <td>
                                        <span className={`return-status ${request.status}`}>
                                            {formatStatus(request.status)}
                                        </span>
                                    </td>

                                    <td>
                                        <button
                                            className="return-view-btn"
                                            onClick={() => setSelectedReturn(request)}
                                        >
                                            View
                                        </button>
                                    </td>

                                </tr>
                            ))}

                            {paginatedReturns.length === 0 && (
                                <tr>
                                    <td colSpan="8" className="returns-empty">
                                        No return requests found.
                                    </td>
                                </tr>
                            )}
                        </tbody>

                    </table>
                </div>

                {/* PAGINATION */}
                <div className="returns-pagination">

                    <p>
                        Showing{" "}
                        {filteredReturns.length === 0
                            ? 0
                            : (currentPage - 1) * rowsPerPage + 1}
                        {" - "}
                        {Math.min(
                            currentPage * rowsPerPage,
                            filteredReturns.length
                        )}
                        {" of "}
                        {filteredReturns.length} records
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
                            disabled={currentPage >= totalPages || totalPages === 0}
                            onClick={() => setCurrentPage(p => p + 1)}
                        >
                            Next
                        </button>
                    </div>

                </div>

            </section>

            {/* RETURN DETAILS MODAL */}
            {selectedReturn && (
                <div
                    className="returns-modal-overlay"
                    onClick={() => setSelectedReturn(null)}
                >
                    <div
                        className="returns-modal"
                        onClick={e => e.stopPropagation()}
                    >

                        <div className="returns-modal-header">
                            <div>
                                <h2>Return Request Details</h2>
                                <p>{selectedReturn.id}</p>
                            </div>

                            <button
                                onClick={() => setSelectedReturn(null)}
                                aria-label="Close modal"
                            >
                                ×
                            </button>
                        </div>

                        <div className="returns-modal-content">

                            <div>
                                <span>Batch ID</span>
                                <strong>{selectedReturn.batchId}</strong>
                            </div>

                            <div>
                                <span>Product</span>
                                <strong>{selectedReturn.product}</strong>
                            </div>

                            <div>
                                <span>Quantity</span>
                                <strong>{selectedReturn.quantity} units</strong>
                            </div>

                            <div>
                                <span>Reason</span>
                                <strong>{selectedReturn.reason}</strong>
                            </div>

                            <div>
                                <span>Request Date</span>
                                <strong>{selectedReturn.requestDate}</strong>
                            </div>

                            <div>
                                <span>Status</span>
                                <strong className={`return-status ${selectedReturn.status}`}>
                                    {formatStatus(selectedReturn.status)}
                                </strong>
                            </div>

                            <div className="returns-description">
                                <span>Description</span>
                                <p>{selectedReturn.description}</p>
                            </div>

                        </div>

                        <button
                            className="returns-modal-close"
                            onClick={() => setSelectedReturn(null)}
                        >
                            Close
                        </button>

                    </div>
                </div>
            )}

        </div>
    );
}

export default SupplierReturns;
