import { useEffect, useState } from "react";

import SupplierTable from "../../components/Supplier/SupplierTable";
import AddSupplierModal from "../../components/Supplier/AddSupplierform";
import { getAllSuppliers } from "../../services/supplier";

import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import SearchIcon from "@mui/icons-material/Search";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import AddIcon from "@mui/icons-material/Add";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";

interface Supplier {
  id: number;
  name: string;
  email: string | null;
  phone: string | null;
  address: string | null;
  gst_number: string | null;
  status: string;
}

function SupplierPage() {
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState("");

  // Store selected supplier for editing
  const [selectedSupplier, setSelectedSupplier] = useState<Supplier | null>(
    null,
  );

  // Fetch all suppliers
  const fetchSuppliers = async () => {
    try {
      const response = await getAllSuppliers();
      setSuppliers(response.suppliers);
    } catch (error) {
      console.error("Error fetching suppliers:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSuppliers();
  }, []);

  // Open form for adding supplier
  const handleAddClick = () => {
    setSelectedSupplier(null);
    setShowModal(true);
  };

  // Open form for editing supplier
  const handleEditClick = (supplier: Supplier) => {
    setSelectedSupplier(supplier);
    setShowModal(true);
  };

  // After successful add or update
  const handleSupplierSuccess = async () => {
    setShowModal(false);
    setSelectedSupplier(null);
    await fetchSuppliers();
  };

  // Close modal
  const handleClose = () => {
    setShowModal(false);
    setSelectedSupplier(null);
  };

  //Search suppliers
  const filteredSuppliers = suppliers.filter((supplier) => {
    const searchText = search.toLowerCase().trim();

    return (
      (supplier.name || "").toLowerCase().includes(searchText) ||
      (supplier.email || "").toLowerCase().includes(searchText) ||
      (supplier.phone || "").toLowerCase().includes(searchText) ||
      (supplier.gst_number || "").toLowerCase().includes(searchText) ||
      (supplier.address || "").toLowerCase().includes(searchText)
    );
  });

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Suppliers</h1>

        <p className="text-gray-500 text-sm mt-1">
          Manage and monitor all registered suppliers.
        </p>

        <Box
          sx={{
            display: "flex",
            justifyContent: "flex-end",
            width: "100%",
            mt: 2,
          }}
        >
          <Button
            variant="contained"
            color="primary"
            startIcon={<AddIcon />}
            onClick={handleAddClick}
            sx={{
              textTransform: "none",
              borderRadius: "8px",
              px: 3,
              py: 1.2,
              fontWeight: 600,
            }}
          >
            Add Supplier
          </Button>
        </Box>
      </div>

      {/* Search Suppliers */}
      <Box sx={{ mb: 3,m:2 }}>
        <TextField
          fullWidth
          size="small"
          placeholder="Search by name, email, phone, GST or address..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon color="action" />
                </InputAdornment>
              ),
            },
          }}
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: "10px",
              backgroundColor: "#fff",
            },
          }}
        />
      </Box>

      {/* Supplier Table */}
      <SupplierTable
        suppliers={filteredSuppliers}
        loading={loading}
        onEdit={handleEditClick}
      />

      <Typography sx={{ mt: 2, color: "text.secondary" }}>
        Showing {filteredSuppliers.length} of {suppliers.length} suppliers
      </Typography>

      {/* Add / Edit Supplier Dialog */}
      <Dialog open={showModal} onClose={handleClose} fullWidth maxWidth="sm">
        <DialogTitle>
          {selectedSupplier ? "Edit Supplier" : "Add New Supplier"}
        </DialogTitle>

        <AddSupplierModal
          supplier={selectedSupplier}
          onSuccess={handleSupplierSuccess}
          onCancel={handleClose}
        />
      </Dialog>
    </div>
  );
}

export default SupplierPage;
