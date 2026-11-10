
import { useEffect, useState } from "react";

import {
  Box,
  Card,
  CardContent,
  Typography,
  CircularProgress,
  Grid,
  LinearProgress,
  Chip,
} from "@mui/material";

import {
  Inventory2,
  People,
  Factory,
  AssignmentReturn,
  Warning,
} from "@mui/icons-material";

import API from "../../services/api";

interface DashboardStats {
  products: number;
  suppliers: number;
  batches: {
    total: number;
    approved: number;
    pending: number;
    rejected: number;
    recalled: number;
  };
  returns: {
    total: number;
    pending: number;
    approved: number;
    rejected: number;
    completed: number;
  };
  expiringSoon: number;
}

const AdminDashboard = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDashboardStats = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/admin/dashboard/stats");

      setStats(response.data.data);
    } catch (err) {
      console.error("Dashboard error:", err);
      setError("Unable to load dashboard statistics.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  if (loading) {
    return (
      <Box sx={{display:"flex", justifyContent:"center" ,mt:8}}>
        <CircularProgress />
      </Box>
    );
  }

  if (error || !stats) {
    return (
      <Box sx={{p:3}}>
        <Typography color="error">{error}</Typography>
      </Box>
    );
  }

  const summaryCards = [
    {
      title: "Total Products",
      value: stats.products,
      icon: <Inventory2 />,
      color: "#2563eb",
    },
    {
      title: "Active Suppliers",
      value: stats.suppliers,
      icon: <People />,
      color: "#7c3aed",
    },
    {
      title: "Total Batches",
      value: stats.batches.total,
      icon: <Factory />,
      color: "#0891b2",
    },
    {
      title: "Return Requests",
      value: stats.returns.total,
      icon: <AssignmentReturn />,
      color: "#d97706",
    },
  ];

  const batchStatuses = [
    { label: "Approved", value: stats.batches.approved, color: "#16a34a" },
    { label: "Pending Inspection", value: stats.batches.pending, color: "#d97706" },
    { label: "Rejected", value: stats.batches.rejected, color: "#dc2626" },
    { label: "Recalled", value: stats.batches.recalled, color: "#7c3aed" },
  ];

  const returnStatuses = [
    { label: "Pending", value: stats.returns.pending, color: "#d97706" },
    { label: "Approved", value: stats.returns.approved, color: "#16a34a" },
    { label: "Rejected", value: stats.returns.rejected, color: "#dc2626" },
    { label: "Completed", value: stats.returns.completed, color: "#2563eb" },
  ];

  const renderStatusList = (
    items: { label: string; value: number; color: string }[],
    total: number
  ) => (
    <Box>
      {items.map((item) => (
        <Box key={item.label} sx={{mb:2}}>
          <Box sx={{display:"flex" ,justifyContent:"space-between",mb:0.5}}>
            <Typography variant="body2">{item.label}</Typography>

            <Typography variant="body2" sx={{fontWeight:600}}>
              {item.value}
            </Typography>
          </Box>

          <LinearProgress
            variant="determinate"
            value={total > 0 ? (item.value / total) * 100 : 0}
            sx={{
              height: 9,
              borderRadius: 5,
              backgroundColor: "#e5e7eb",
              "& .MuiLinearProgress-bar": {
                backgroundColor: item.color,
                borderRadius: 5,
              },
            }}
          />
        </Box>
      ))}
    </Box>
  );

  const pendingActions =
  Number(stats.batches.pending) +
  Number(stats.returns.pending);
  return (
    <Box sx={{ p: { xs: 2, md: 3 } }}>

      {/* Header */}
      <Box sx={{mb:4}}>
        <Typography variant="h4" sx={{fontWeight:700}}>
          Operational Dashboard
        </Typography>

        <Typography color="text.secondary" sx={{mt:1}}>
          Monitor your products, suppliers, batches and quality operations.
        </Typography>
      </Box>

      {/* Summary Cards */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        {summaryCards.map((card) => (
          <Grid size={{ xs: 12, sm: 6, lg: 3 }} key={card.title}>
            <Card sx={{ borderRadius: 3, height: "100%" }}>
              <CardContent>
                <Box sx={{ display:"flex" ,justifyContent:"space-between"}}>
                  <Box>
                    <Typography color="text.secondary" variant="body2">
                      {card.title}
                    </Typography>

                    <Typography sx={{variant:"h4",fontWeight:700, mt:1}}>
                      {card.value}
                    </Typography>
                  </Box>

                  <Box
                    sx={{
                      backgroundColor: `${card.color}18`,
                      color: card.color,
                      borderRadius: 2,
                      p: 1.5,
                      height: "fit-content",
                    }}
                  >
                    {card.icon}
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Alerts */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Card sx={{ borderRadius: 3, height: "100%" }}>
            <CardContent>
              <Box sx={{display:"flex",alignItems:"center", gap:1}}>
                <Warning color="warning" />

                <Typography sx={{fontWeight:600}}>
                  Expiring Batches
                </Typography>
              </Box>

              <Typography sx={{variant:"h4", fontWeight:700 ,mt:2}}>
                {stats.expiringSoon}
              </Typography>

              <Typography color="text.secondary" variant="body2">
                Approved batches expiring within the next 30 days.
              </Typography>

              <Chip
                label={
                  stats.expiringSoon > 0
                    ? "Attention Required"
                    : "No Upcoming Expiry"
                }
                color={stats.expiringSoon > 0 ? "warning" : "success"}
                size="small"
                sx={{ mt: 2 }}
              />
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Card sx={{ borderRadius: 3, height: "100%" }}>
            <CardContent>
              <Typography sx={{fontWeight:600}}>
                Pending Actions
              </Typography>

              <Typography variant="h4" sx={{fontWeight:700,mt:2}}>
                {pendingActions}
              </Typography>

              <Typography color="text.secondary" variant="body2">
                Inspections and return requests awaiting admin attention.
              </Typography>

              <Chip
                label="Requires Review"
                color="warning"
                size="small"
                sx={{ mt: 2 }}
              />
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Status Overview */}
      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Card sx={{ borderRadius: 3, height: "100%" }}>
            <CardContent>
              <Typography variant="h6" sx={{fontWeight:700,mb:3}}>
                Batch Status Overview
              </Typography>

              {renderStatusList(batchStatuses, stats.batches.total)}
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Card sx={{ borderRadius: 3, height: "100%" }}>
            <CardContent>
              <Typography variant="h6" sx={{fontWeight:700, mb:3}}>
                Return Request Overview
              </Typography>

              {renderStatusList(returnStatuses, stats.returns.total)}
            </CardContent>
          </Card>
        </Grid>
      </Grid>

    </Box>
  );
};

export default AdminDashboard;
