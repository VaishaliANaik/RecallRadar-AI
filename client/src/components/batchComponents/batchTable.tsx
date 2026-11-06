import { useState } from "react";
import { toast } from "react-toastify";
import { FormControl, InputLabel, Select, MenuItem } from "@mui/material";

import {
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TableContainer,
  Paper,
  Typography,
  Box,
  Button,
  Alert,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  IconButton,
} from "@mui/material";

import CloseIcon from "@mui/icons-material/Close";

import type { Batch } from "./types/batch";

interface BatchTableProps {
  batches: Batch[];

  onUpdate: (
    batchId: number,
    data: {
      batch_number: string;
      product_id: number;
      quantity: number;
      status: "pending_inspection" | "approved" | "rejected" | "recalled";
    },
  ) => Promise<void>;
}

function BatchTable({ batches, onUpdate }: BatchTableProps) {
  const [open, setOpen] = useState(false);
  const [selectedBatch, setSelectedBatch] = useState<any>(null);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    batch_number: "",
    product_id: 0,
    quantity: "" as number | "",
    status: "pending_inspection" as
      | "pending_inspection"
      | "approved"
      | "rejected"
      | "recalled",
  });

  // OPEN EDIT POPUP
  const handleEdit = (batch: any) => {
    setSelectedBatch(batch);

    setFormData({
      batch_number: batch.batch_number,
      product_id: batch.product_id,
      quantity: batch.quantity,
      status: batch.status,
    });

    setOpen(true);
  };

  // HANDLE INPUT CHANGES
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: name === "batch_number" ? value : Number(value),
    }));
  };

  // SAVE CHANGES
  const handleSave = async () => {
    if (!selectedBatch) return;

    if (formData.quantity === "" || formData.quantity <= 0) {
      toast.error("Quantity must be greater than 0");
      return;
    }

    await onUpdate(selectedBatch.batch_id, {
      ...formData,
      quantity: Number(formData.quantity),
    });

    setOpen(false);
    setSelectedBatch(null);
  };

  const handleClose = () => {
    if (saving) return;
    setOpen(false);
    setSelectedBatch(null);
  };

  const formatStatus = (status: string) => {
    return status
      .replaceAll("_", " ")
      .replace(/\b\w/g, (char) => char.toUpperCase());
  };

  const getStatusStyles = (status: string) => {
    switch (status) {
      case "approved":
        return { bg: "#DCFCE7", color: "#166534" };

      case "pending_inspection":
        return { bg: "#FEF3C7", color: "#92400E" };

      case "rejected":
        return { bg: "#FEE2E2", color: "#991B1B" };

      case "recalled":
        return { bg: "#EDE9FE", color: "#5B21B6" };

      default:
        return { bg: "#F1F5F9", color: "#475569" };
    }
  };

  return (
    <Box sx={{ width: "100%" }}>
      <Typography variant="h5" sx={{ mb: 2, fontWeight: "bold" }}>
        Batch Management
      </Typography>

      <TableContainer component={Paper} elevation={2} sx={{ borderRadius: 2 }}>
        {batches.length === 0 ? (
          <Alert severity="info">No batches available.</Alert>
        ) : (
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: "#f1f5f9" }}>
                <TableCell>
                  <b>Batch Number</b>
                </TableCell>
                <TableCell>
                  <b>Product ID</b>
                </TableCell>
                <TableCell>
                  <b>Quantity</b>
                </TableCell>
                <TableCell>
                  <b>Status</b>
                </TableCell>
                <TableCell>
                  <b>Action</b>
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {batches.map((batch) => {
                const statusStyle = getStatusStyles(batch.status);

                return (
                  <TableRow key={batch.batch_id} hover>
                    <TableCell>{batch.batch_number}</TableCell>

                    <TableCell>{batch.product_id}</TableCell>

                    <TableCell>{batch.quantity}</TableCell>

                    <TableCell>
                      <Chip
                        label={formatStatus(batch.status)}
                        size="small"
                        sx={{
                          fontWeight: 600,
                          borderRadius: "6px",
                          backgroundColor: statusStyle.bg,
                          color: statusStyle.color,
                        }}
                      />
                    </TableCell>

                    <TableCell>
                      <Button
                        variant="contained"
                        size="small"
                        onClick={() => handleEdit(batch)}
                      >
                        Edit
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        )}
      </TableContainer>

      {/* EDIT BATCH POPUP */}

      <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
        <DialogTitle sx={{ fontWeight: "bold" }}>
          Edit Batch Details
          <IconButton
            onClick={handleClose}
            disabled={saving}
            sx={{
              position: "absolute",
              right: 8,
              top: 8,
            }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent dividers>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 2,
              pt: 1,
            }}
          >
            <TextField
              label="Batch Number"
              name="batch_number"
              value={formData.batch_number}
              onChange={handleChange}
              fullWidth
            />

            <TextField
              label="Product ID"
              name="product_id"
              type="number"
              value={formData.product_id}
              onChange={handleChange}
              fullWidth
            />

            <TextField
              fullWidth
              label="Quantity"
              type="number"
              value={formData.quantity}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  quantity: e.target.value === "" ? "" : Number(e.target.value),
                })
              }
            />

            <FormControl fullWidth>
              <InputLabel>Status</InputLabel>

              <Select
                label="Status"
                value={formData.status}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    status: e.target.value as typeof formData.status,
                  })
                }
              >
                <MenuItem value="pending_inspection">
                  Pending Inspection
                </MenuItem>
                <MenuItem value="approved">Approved</MenuItem>
                <MenuItem value="rejected">Rejected</MenuItem>
                <MenuItem value="recalled">Recalled</MenuItem>
              </Select>
            </FormControl>
          </Box>
        </DialogContent>

        <DialogActions sx={{ p: 2 }}>
          <Button variant="outlined" onClick={handleClose} disabled={saving}>
            Cancel
          </Button>

          <Button variant="contained" onClick={handleSave} disabled={saving}>
            {saving ? "Saving..." : "Save Changes"}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

export default BatchTable;
