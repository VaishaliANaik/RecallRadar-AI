import { useEffect, useMemo, useState } from "react";
import { toast } from "react-toastify";
import axios from "axios";

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Chip,
  CircularProgress,
} from "@mui/material";

import VisibilityIcon from "@mui/icons-material/Visibility";
import RefreshIcon from "@mui/icons-material/Refresh";
import AssignmentReturnIcon from "@mui/icons-material/AssignmentReturn";

import {
  getAllAdminReturns,
  updateAdminReturnStatus,
} from "../../services/returnService";

import API from "../../services/api";

import "./ReturnRequests.css";

interface ReturnRequest {
  return_id: number;
  supplier_id: number;
  supplier_name: string;
  supplier_email: string;
  supplier_phone?: string;
  batch_id: number;
  batch_number: string;
  product_id: number;
  product_name: string;
  sku?: string;
  return_reason: string;
  description?: string | null;
  defect_image?: string | null;
  status: "pending" | "approved" | "rejected" | "completed";
  admin_remarks?: string | null;
  requested_at: string;
  reviewed_at?: string | null;
}

type ReturnStatus = "approved" | "rejected";

function ReturnRequests() {
  const [requests, setRequests] = useState<ReturnRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const [selectedRequest, setSelectedRequest] = useState<ReturnRequest | null>(
    null,
  );

  const [detailsOpen, setDetailsOpen] = useState(false);
  const [adminRemarks, setAdminRemarks] = useState("");
  const [updating, setUpdating] = useState(false);

  // FETCH ALL RETURN REQUESTS
  const fetchRequests = async () => {
    try {
      setLoading(true);

      const response = await getAllAdminReturns();

      const data = Array.isArray(response) ? response : response.data || [];

      setRequests(data);
    } catch (error) {
      console.error("ADMIN RETURNS ERROR:", error);

      if (axios.isAxiosError(error)) {
        toast.error(
          error.response?.data?.message || "Unable to fetch return requests",
        );
      } else {
        toast.error("Something went wrong");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  // SUMMARY COUNTS
  const totalRequests = requests.length;

  const pendingCount = requests.filter(
    (request) => request.status === "pending",
  ).length;

  const approvedCount = requests.filter(
    (request) => request.status === "approved",
  ).length;

  const rejectedCount = requests.filter(
    (request) => request.status === "rejected",
  ).length;

  // SEARCH AND FILTER
  const filteredRequests = useMemo(() => {
    return requests.filter((request) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        request.supplier_name?.toLowerCase().includes(searchText) ||
        request.supplier_email?.toLowerCase().includes(searchText) ||
        request.batch_number?.toLowerCase().includes(searchText) ||
        request.product_name?.toLowerCase().includes(searchText) ||
        request.return_reason?.toLowerCase().includes(searchText);

      const matchesStatus =
        statusFilter === "all" || request.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [requests, search, statusFilter]);

  // OPEN DETAILS
  const handleViewDetails = (request: ReturnRequest) => {
    setSelectedRequest(request);
    setAdminRemarks(request.admin_remarks || "");
    setDetailsOpen(true);
  };

  // CLOSE DETAILS
  const handleCloseDetails = () => {
    if (updating) return;

    setDetailsOpen(false);
    setSelectedRequest(null);
    setAdminRemarks("");
  };

  // APPROVE OR REJECT
  const handleUpdateStatus = async (status: ReturnStatus) => {
    if (!selectedRequest) return;

    try {
      setUpdating(true);

      const response = await updateAdminReturnStatus(
        selectedRequest.return_id,
        status,
        adminRemarks,
      );

      toast.success(
        response.message || `Return request ${status} successfully`,
      );

      setDetailsOpen(false);
      setSelectedRequest(null);
      setAdminRemarks("");

      await fetchRequests();
    } catch (error) {
      console.error("UPDATE RETURN STATUS ERROR:", error);

      if (axios.isAxiosError(error)) {
        toast.error(
          error.response?.data?.message || "Unable to update return request",
        );
      } else {
        toast.error("Something went wrong");
      }
    } finally {
      setUpdating(false);
    }
  };

  // DATE FORMAT
  const formatDate = (date?: string | null) => {
    if (!date) return "-";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // STATUS CHIP
  const getStatusClass = (status: string) => {
    return `return-status return-status-${status}`;
  };

  // IMAGE URL
  const getImageUrl = (imagePath?: string | null) => {
    if (!imagePath) return "";

    if (imagePath.startsWith("http")) {
      return imagePath;
    }

    const apiOrigin = (API.defaults.baseURL || "").replace(/\/api\/?$/, "");

    return `${apiOrigin}${imagePath.startsWith("/") ? "" : "/"}${imagePath}`;
  };

  if (loading) {
    return (
      <div className="admin-returns-loading">
        <CircularProgress />
        <p>Loading return requests...</p>
      </div>
    );
  }

  return (
    <div className="admin-returns-page">
      {/* HEADER */}
      <div className="admin-returns-header">
        <div>
          <h1>Return Requests</h1>
          <p>Manage and review supplier return requests.</p>
        </div>

        <Button
          variant="outlined"
          startIcon={<RefreshIcon />}
          onClick={fetchRequests}
        >
          Refresh
        </Button>
      </div>

      {/* SUMMARY CARDS */}
      <section className="admin-return-stats">
        <div className="admin-return-stat-card">
          <div className="return-stat-icon total-icon">
            <AssignmentReturnIcon />
          </div>
          <h2>{totalRequests}</h2>
          <p>Total Requests</p>
        </div>

        <div className="admin-return-stat-card">
          <div className="return-stat-icon pending-icon">◷</div>
          <h2>{pendingCount}</h2>
          <p>Pending Requests</p>
        </div>

        <div className="admin-return-stat-card">
          <div className="return-stat-icon approved-icon">✓</div>
          <h2>{approvedCount}</h2>
          <p>Approved Requests</p>
        </div>

        <div className="admin-return-stat-card">
          <div className="return-stat-icon rejected-icon">✕</div>
          <h2>{rejectedCount}</h2>
          <p>Rejected Requests</p>
        </div>
      </section>

      {/* TABLE PANEL */}
      <section className="admin-return-panel">
        <div className="admin-return-toolbar">
          <TextField
            size="small"
            placeholder="Search supplier, batch or product..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <TextField
            select
            size="small"
            label="Filter by status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            slotProps={{
              select: {
                native: true,
              },
            }}
          >
            <option value="all">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
            <option value="completed">Completed</option>
          </TextField>
        </div>

        <div className="admin-return-table-wrapper">
          <table className="admin-return-table">
            <thead>
              <tr>
                <th>Request ID</th>
                <th>Supplier</th>
                <th>Batch Number</th>
                <th>Product</th>
                <th>Return Reason</th>
                <th>Request Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredRequests.map((request) => (
                <tr key={request.return_id}>
                  <td>#{request.return_id}</td>

                  <td>
                    <strong>{request.supplier_name}</strong>
                    <small>{request.supplier_email}</small>
                  </td>

                  <td>{request.batch_number}</td>

                  <td>{request.product_name}</td>

                  <td>{request.return_reason}</td>

                  <td>{formatDate(request.requested_at)}</td>

                  <td>
                    <span className={getStatusClass(request.status)}>
                      {request.status.charAt(0).toUpperCase() +
                        request.status.slice(1)}
                    </span>
                  </td>

                  <td>
                    <Button
                      size="small"
                      variant="outlined"
                      startIcon={<VisibilityIcon />}
                      onClick={() => handleViewDetails(request)}
                    >
                      View
                    </Button>
                  </td>
                </tr>
              ))}

              {filteredRequests.length === 0 && (
                <tr>
                  <td colSpan={8} className="return-empty">
                    No return requests found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="admin-return-table-footer">
          Showing {filteredRequests.length} of {totalRequests} requests
        </div>
      </section>

      {/* REQUEST DETAILS DIALOG */}
      <Dialog
        open={detailsOpen}
        onClose={handleCloseDetails}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>Return Request Details</DialogTitle>

        <DialogContent dividers>
          {selectedRequest && (
            <div className="return-details-content">
              <div className="return-detail-row">
                <strong>Request ID</strong>
                <span>#{selectedRequest.return_id}</span>
              </div>

              <div className="return-detail-row">
                <strong>Supplier</strong>
                <span>{selectedRequest.supplier_name}</span>
              </div>

              <div className="return-detail-row">
                <strong>Email</strong>
                <span>{selectedRequest.supplier_email}</span>
              </div>

              <div className="return-detail-row">
                <strong>Phone</strong>
                <span>{selectedRequest.supplier_phone || "-"}</span>
              </div>

              <div className="return-detail-row">
                <strong>Batch Number</strong>
                <span>{selectedRequest.batch_number}</span>
              </div>

              <div className="return-detail-row">
                <strong>Product</strong>
                <span>{selectedRequest.product_name}</span>
              </div>

              <div className="return-detail-row">
                <strong>SKU</strong>
                <span>{selectedRequest.sku || "-"}</span>
              </div>

              <div className="return-detail-row">
                <strong>Return Reason</strong>
                <span>{selectedRequest.return_reason}</span>
              </div>

              <div className="return-detail-row">
                <strong>Requested Date</strong>
                <span>{formatDate(selectedRequest.requested_at)}</span>
              </div>

              <div className="return-detail-row">
                <strong>Current Status</strong>
                <Chip
                  size="small"
                  label={selectedRequest.status}
                  color={
                    selectedRequest.status === "approved"
                      ? "success"
                      : selectedRequest.status === "rejected"
                        ? "error"
                        : "warning"
                  }
                />
              </div>

              <div className="return-detail-description">
                <strong>Supplier Description</strong>
                <p>
                  {selectedRequest.description || "No description provided"}
                </p>
              </div>

              {selectedRequest.defect_image && (
                <div className="return-detail-image">
                  <strong>Defect Image</strong>
                  <img
                    src={getImageUrl(selectedRequest.defect_image)}
                    alt="Supplier uploaded defect"
                  />
                </div>
              )}

              <div className="return-detail-description">
                <strong>Previous Admin Remarks</strong>
                <p>{selectedRequest.admin_remarks || "No remarks"}</p>
              </div>

              {selectedRequest.status === "pending" && (
                <TextField
                  fullWidth
                  multiline
                  minRows={3}
                  label="Admin Remarks"
                  placeholder="Enter remarks for this request..."
                  value={adminRemarks}
                  onChange={(e) => setAdminRemarks(e.target.value)}
                  margin="normal"
                />
              )}
            </div>
          )}
        </DialogContent>

        <DialogActions>
          <Button
            onClick={handleCloseDetails}
            color="inherit"
            disabled={updating}
          >
            Close
          </Button>

          {selectedRequest?.status === "pending" && (
            <>
              <Button
                variant="contained"
                color="error"
                onClick={() => handleUpdateStatus("rejected")}
                disabled={updating}
              >
                Reject
              </Button>

              <Button
                variant="contained"
                color="success"
                onClick={() => handleUpdateStatus("approved")}
                disabled={updating}
              >
                {updating ? "Updating..." : "Approve"}
              </Button>
            </>
          )}
        </DialogActions>
      </Dialog>
    </div>
  );
}

export default ReturnRequests;
