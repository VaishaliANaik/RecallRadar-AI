import "./SupplierReturns.css";
import { useEffect, useMemo, useState } from "react";
import API from "../../services/api";
import { toast } from "react-toastify";
import {
  getSupplierBatches,
  getSupplierReturns,
  createReturnRequest,
} from "../../services/returnService";

interface Batch {
  batch_id: number;
  batch_number: string;
  product_id: number;
  product_name: string;
  quantity: number;
  status: string;
}

interface ReturnRequest {
  return_id: number;
  batch_id: number;
  batch_number?: string;
  quantity?: number;
  product_name: string;
  return_reason: string;
  description: string | null;
  defect_image: string | null;
  status: string;
  admin_remarks: string | null;
  requested_at: string;
  reviewed_at: string | null;
}

const returnReasons = [
  "Damaged",
  "Quality Issue",
  "Incorrect Product",
  "Expired",
  "Packaging Defect",
  "Other",
];

const formatStatus = (status: string) =>
  status.charAt(0).toUpperCase() + status.slice(1);

const formatDate = (date: string) => {
  if (!date) return "-";

  return new Date(date).toLocaleDateString("en-IN");
};

function SupplierReturns() {
  // API data
  const [returns, setReturns] = useState<ReturnRequest[]>([]);
  const [batches, setBatches] = useState<Batch[]>([]);

  // Search and filter
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedReturn, setSelectedReturn] = useState<ReturnRequest | null>(
    null,
  );

  const [currentPage, setCurrentPage] = useState(1);

  // Return form
  const [batchId, setBatchId] = useState("");
  const [reason, setReason] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState<File | null>(null);

  // Loading states
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const rowsPerPage = 5;

  // FETCH SUPPLIER DATA
  const fetchData = async () => {
    try {
        setLoading(true);

        const [batchResponse, returnResponse] = await Promise.all([
            getSupplierBatches(),
            getSupplierReturns()
        ]);

        console.log("BATCH API RESPONSE:", batchResponse);
        console.log("RETURN API RESPONSE:", returnResponse);

        setBatches(
            Array.isArray(batchResponse)
                ? batchResponse
                : batchResponse.data || []
        );

        setReturns(
            Array.isArray(returnResponse)
                ? returnResponse
                : returnResponse.data || []
        );

    } catch (error: any) {
        console.error("API ERROR:", error);
        console.error("ERROR RESPONSE:", error.response?.data);

        toast.error(
            error.response?.data?.message ||
            "Failed to fetch return information"
        );
    } finally {
        setLoading(false);
    }
};

  useEffect(() => {
    fetchData();
  }, []);

  // SUMMARY COUNTS
  const counts = {
    total: returns.length,

    approved: returns.filter((r) => r.status === "approved").length,

    pending: returns.filter((r) => r.status === "pending").length,

    rejected: returns.filter((r) => r.status === "rejected").length,

    completed: returns.filter((r) => r.status === "completed").length,
  };

  // SEARCH AND FILTER
  const filteredReturns = useMemo(() => {
    return returns.filter((request) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        String(request.return_id).toLowerCase().includes(searchText) ||
        String(request.batch_id).toLowerCase().includes(searchText) ||
        (request.batch_number || "").toLowerCase().includes(searchText) ||
        (request.product_name || "").toLowerCase().includes(searchText);

      const matchesStatus =
        statusFilter === "all" || request.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [returns, search, statusFilter]);

  // PAGINATION
  const totalPages = Math.ceil(filteredReturns.length / rowsPerPage);

  const paginatedReturns = filteredReturns.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage,
  );

  // PREVENT INVALID PAGE AFTER SEARCH OR FILTER
  useEffect(() => {
    const pages = Math.ceil(filteredReturns.length / rowsPerPage);

    if (currentPage > Math.max(pages, 1)) {
      setCurrentPage(Math.max(pages, 1));
    }
  }, [filteredReturns.length, currentPage]);

  const handleSearch = (value: string) => {
    setSearch(value);
    setCurrentPage(1);
  };

  const handleStatusFilter = (value: string) => {
    setStatusFilter(value);
    setCurrentPage(1);
  };

  // IMAGE VALIDATION
  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/png", "image/jpg", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
      toast.error("Only JPG, PNG and WEBP images are allowed.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image size must not exceed 5 MB.");
      event.target.value = "";
      return;
    }

    setImage(file);
  };

  // SUBMIT RETURN REQUEST
  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!batchId || !reason) {
      toast.error("Please select a batch and return reason.");
      return;
    }

    try {
      setSubmitting(true);

      const formData = new FormData();

      formData.append("batch_id", batchId);
      formData.append("return_reason", reason);
      formData.append("description", description);

      if (image) {
        formData.append("defect_image", image);
      }

      const response = await createReturnRequest(formData);

      toast.success(
        response.data.message || "Return request submitted successfully",
      );

      // Reset form
      setBatchId("");
      setReason("");
      setDescription("");
      setImage(null);

      // Refresh API data
      await fetchData();
    } catch (error: any) {
      console.error("Submit return error:", error);

      toast.error(
        error.response?.data?.message || "Failed to submit return request",
      );
    } finally {
      setSubmitting(false);
    }
  };

  // STATUS CLASS
  const getStatusClass = (status: string) => status.toLowerCase();

  // IMAGE URL
  const getImageUrl = (imagePath: string) => {
    const baseURL = API.defaults.baseURL || "";
    return `${baseURL.replace(/\/api\/?$/, "")}${imagePath}`;
  };

  if (loading) {
    return (
      <div className="supplier-returns-page">
        <p>Loading return requests...</p>
      </div>
    );
  }

  return (
    <div className="supplier-returns-page">
      {/* PAGE HEADER */}

      <header className="supplier-returns-header">
        <div>
          <h1>Return Requests</h1>

          <p>Track and manage your product return requests.</p>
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

      {/* CREATE RETURN REQUEST */}

      <section className="supplier-returns-panel">
        <div className="returns-panel-heading">
          <div>
            <h2>Submit Return Request</h2>

            <p>Select your batch and provide defect details.</p>
          </div>
        </div>

        <form className="returns-form" onSubmit={handleSubmit}>
          {/* BATCH SELECTION */}

          <div className="returns-form-group">
            <label>Select Batch *</label>

            <select
              value={batchId}
              onChange={(e) => setBatchId(e.target.value)}
              required
            >
              <option value="">Choose your batch</option>

              {batches.map((batch) => (
                <option key={batch.batch_id} value={batch.batch_id}>
                  {batch.batch_number} - {batch.product_name}
                </option>
              ))}
            </select>

            {batches.length === 0 && (
              <small>No batches found for your account.</small>
            )}
          </div>

          {/* RETURN REASON */}

          <div className="returns-form-group">
            <label>Return Reason *</label>

            <select
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              required
            >
              <option value="">Select return reason</option>

              {returnReasons.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          {/* DESCRIPTION */}

          <div className="returns-form-group">
            <label>Description</label>

            <textarea
              rows={4}
              placeholder="Explain the defect..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          {/* IMAGE UPLOAD */}

          <div className="returns-form-group">
            <label>Defect Image</label>

            <input
              type="file"
              accept="image/jpeg,image/png,image/jpg,image/webp"
              onChange={handleImageChange}
            />

            {image && <small>Selected: {image.name}</small>}

            <small>JPG, PNG or WEBP. Maximum 5 MB.</small>
          </div>

          <button
            type="submit"
            className="return-view-btn"
            disabled={submitting || batches.length === 0}
          >
            {submitting ? "Submitting..." : "Submit Return Request"}
          </button>
        </form>
      </section>

      {/* RETURN HISTORY */}

      <section className="supplier-returns-panel">
        <div className="returns-panel-heading">
          <div>
            <h2>My Return History</h2>

            <p>View the status and details of your return submissions.</p>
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
              onChange={(e) => handleSearch(e.target.value)}
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => handleStatusFilter(e.target.value)}
          >
            <option value="all">All Status</option>
            <option value="approved">Approved</option>
            <option value="pending">Pending</option>
            <option value="rejected">Rejected</option>
            <option value="completed">Completed</option>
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
                <th>Reason</th>
                <th>Request Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {paginatedReturns.map((request) => (
                <tr key={request.return_id}>
                  <td className="return-request-id">RET-{request.return_id}</td>

                  <td>{request.batch_number || request.batch_id}</td>

                  <td className="return-product">{request.product_name}</td>

                  <td>{request.return_reason}</td>

                  <td>{formatDate(request.requested_at)}</td>

                  <td>
                    <span
                      className={`return-status ${getStatusClass(request.status)}`}
                    >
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
                  <td colSpan={7} className="returns-empty">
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
            {Math.min(currentPage * rowsPerPage, filteredReturns.length)}
            {" of "}
            {filteredReturns.length} records
          </p>

          <div>
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => p - 1)}
            >
              Previous
            </button>

            <span>
              {currentPage} / {Math.max(totalPages, 1)}
            </span>

            <button
              disabled={currentPage >= totalPages || totalPages === 0}
              onClick={() => setCurrentPage((p) => p + 1)}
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
          <div className="returns-modal" onClick={(e) => e.stopPropagation()}>
            <div className="returns-modal-header">
              <div>
                <h2>Return Request Details</h2>

                <p>RET-{selectedReturn.return_id}</p>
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
                <strong>
                  {selectedReturn.batch_number || selectedReturn.batch_id}
                </strong>
              </div>

              <div>
                <span>Product</span>
                <strong>{selectedReturn.product_name}</strong>
              </div>

              <div>
                <span>Quantity</span>
                <strong>{selectedReturn.quantity ?? "Not available"}</strong>
              </div>

              <div>
                <span>Reason</span>
                <strong>{selectedReturn.return_reason}</strong>
              </div>

              <div>
                <span>Request Date</span>
                <strong>{formatDate(selectedReturn.requested_at)}</strong>
              </div>

              <div>
                <span>Status</span>

                <strong
                  className={`return-status ${getStatusClass(selectedReturn.status)}`}
                >
                  {formatStatus(selectedReturn.status)}
                </strong>
              </div>

              <div className="returns-description">
                <span>Description</span>

                <p>
                  {selectedReturn.description || "No description provided."}
                </p>
              </div>

              <div className="returns-description">
                <span>Admin Remarks</span>

                <p>
                  {selectedReturn.admin_remarks || "Awaiting Admin review."}
                </p>
              </div>

              {selectedReturn.defect_image && (
                <div className="returns-description">
                  <span>Defect Image</span>

                  <img
                    src={getImageUrl(selectedReturn.defect_image)}
                    alt="Defective product"
                    style={{
                      maxWidth: "100%",
                      maxHeight: "250px",
                      objectFit: "contain",
                    }}
                  />
                </div>
              )}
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
