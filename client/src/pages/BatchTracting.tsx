
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import {
  Box,
  Card,
  CardContent,
  Typography,
  Chip,
  CircularProgress,
  Divider,
  Alert,
} from "@mui/material";

import Inventory2Icon from "@mui/icons-material/Inventory2";
import VerifiedIcon from "@mui/icons-material/Verified";
import WarningIcon from "@mui/icons-material/Warning";

import API from "../services/api"

interface Batch {
  batch_id: number;
  batch_number: string;
  quantity: number;
  manufacturing_date: string;
  expiry_date: string;
  status: string;
  product_name: string;
  sku: string;
  category: string;
  supplier_name: string;
}

interface BatchDetail {
  label: string;
  value: string;
}

const BatchTracking = () => {
  const { id } = useParams<{ id: string }>();

  const [batch, setBatch] = useState<Batch | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch public batch details
  useEffect(() => {
    const fetchBatch = async () => {
      if (!id || !/^\d+$/.test(id)) {
        setError("Invalid batch ID");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError("");

        const response = await API.get(`/public/batches/${id}`);

        setBatch(response.data.data);
      } catch (error: any) {
        setError(
          error.response?.data?.message ||
            "Unable to load batch information"
        );
        setBatch(null);
      } finally {
        setLoading(false);
      }
    };

    fetchBatch();
  }, [id]);

  // Format dates
  const formatDate = (date: string): string => {
    if (!date) return "Not available";

    const parsedDate = new Date(date);

    if (isNaN(parsedDate.getTime())) {
      return "Not available";
    }

    return parsedDate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // Status chip color
  const statusColor = (
    status: string
  ): "success" | "warning" | "error" | "default" => {
    switch (status) {
      case "approved":
        return "success";
      case "pending_inspection":
        return "warning";
      case "rejected":
      case "recalled":
        return "error";
      default:
        return "default";
    }
  };

  // Display-friendly status
  const statusLabel = (status: string): string => {
    return status.replaceAll("_", " ").toUpperCase();
  };

  // Loading state
  if (loading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "100vh",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  // Error state
  if (error || !batch) {
    return (
      <Box
        sx={{
          maxWidth: 600,
          mx: "auto",
          mt: 8,
          p: 3,
        }}
      >
        <Alert severity="error">
          {error || "Batch not found"}
        </Alert>
      </Box>
    );
  }

  // Batch details
  const batchDetails: BatchDetail[] = [
    {
      label: "Product Name",
      value: batch.product_name || "Not available",
    },
    {
      label: "SKU",
      value: batch.sku || "Not available",
    },
    {
      label: "Category",
      value: batch.category || "Not available",
    },
    {
      label: "Batch Number",
      value: batch.batch_number || "Not available",
    },
    {
      label: "Supplier",
      value: batch.supplier_name || "Not available",
    },
    {
      label: "Quantity",
      value: String(batch.quantity ?? "Not available"),
    },
    {
      label: "Manufacturing Date",
      value: formatDate(batch.manufacturing_date),
    },
    {
      label: "Expiry Date",
      value: formatDate(batch.expiry_date),
    },
  ];

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "#f4f6f9",
        p: { xs: 2, md: 5 },
      }}
    >
      <Box sx={{ maxWidth: 750, mx: "auto" }}>

        {/* Header */}
        <Box sx={{ textAlign: "center", mb: 4 }}>
          <Inventory2Icon
            sx={{ fontSize: 45, color: "#2563eb" }}
          />

          <Typography
            sx={{ fontSize: "2.125rem", fontWeight: 700 }}
          >
            RecallRadar
          </Typography>

          <Typography
            sx={{ color: "text.secondary" }}
          >
            Product Batch Verification
          </Typography>
        </Box>

        {/* Batch Information */}
        <Card sx={{ borderRadius: 3, mb: 3 }}>
          <CardContent sx={{ p: 3 }}>

            <Typography
              sx={{ fontSize: "1.5rem", fontWeight: 700 }}
            >
              {batch.product_name}
            </Typography>

            <Typography
              sx={{ color: "text.secondary", mt: 1 }}
            >
              Batch Number: {batch.batch_number}
            </Typography>

            <Divider sx={{ my: 3 }} />

            <Typography
              sx={{ fontWeight: 600, mb: 1 }}
            >
              Quality Status
            </Typography>

            <Chip
              label={statusLabel(batch.status)}
              color={statusColor(batch.status)}
              icon={
                batch.status === "approved" ? (
                  <VerifiedIcon />
                ) : (
                  <WarningIcon />
                )
              }
              sx={{ fontWeight: 700 }}
            />

            {/* Recalled Status */}
            {batch.status === "recalled" && (
              <Alert severity="error" sx={{ mt: 2 }}>
                <strong>
                  THIS PRODUCT BATCH HAS BEEN RECALLED.
                </strong>
                <br />
                Do not use or distribute this batch.
              </Alert>
            )}

            {/* Rejected Status */}
            {batch.status === "rejected" && (
              <Alert severity="error" sx={{ mt: 2 }}>
                This batch has failed quality inspection
                and must not be distributed.
              </Alert>
            )}

            {/* Pending Inspection */}
            {batch.status === "pending_inspection" && (
              <Alert severity="warning" sx={{ mt: 2 }}>
                This batch is awaiting quality inspection.
                It is not approved for distribution.
              </Alert>
            )}

            {/* Approved Status */}
            {batch.status === "approved" && (
              <Alert severity="success" sx={{ mt: 2 }}>
                This batch has passed quality inspection.
              </Alert>
            )}

          </CardContent>
        </Card>

        {/* Product Details */}
        <Card sx={{ borderRadius: 3 }}>
          <CardContent sx={{ p: 3 }}>

            <Typography
              sx={{
                fontSize: "1.25rem",
                fontWeight: 700,
                mb: 3,
              }}
            >
              Batch Information
            </Typography>

            {batchDetails.map((item) => (
              <Box
                key={item.label}
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  gap: 2,
                  py: 1.5,
                  borderBottom: "1px solid #eeeeee",
                  "&:last-child": {
                    borderBottom: "none",
                  },
                }}
              >
                <Typography
                  sx={{
                    color: "text.secondary",
                    flex: 1,
                  }}
                >
                  {item.label}
                </Typography>

                <Typography
                  sx={{
                    fontWeight: 600,
                    textAlign: "right",
                    flex: 1,
                    overflowWrap: "anywhere",
                  }}
                >
                  {item.value}
                </Typography>
              </Box>
            ))}

          </CardContent>
        </Card>

        {/* Footer */}
        <Typography
          sx={{
            textAlign: "center",
            color: "text.secondary",
            mt: 3,
            fontSize: "0.875rem",
          }}
        >
          Powered by RecallRadar Product Traceability
        </Typography>

      </Box>
    </Box>
  );
};

export default BatchTracking;
