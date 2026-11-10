
import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    Typography,
    CircularProgress,
    Alert,
    Box,
    Button,
} from "@mui/material";

import EditIcon from "@mui/icons-material/Edit";

interface Supplier {
    id: number;
    name: string;
    email: string | null;
    phone: string | null;
    address: string | null;
    gst_number: string | null;
    status: string;
}

interface SupplierTableProps {
    suppliers: Supplier[];
    loading?: boolean;
    onEdit: (supplier: Supplier) => void;
}

const SupplierTable = ({
    suppliers,
    loading = false,
    onEdit,
}: SupplierTableProps) => {

    if (loading) {
        return (
            <Box sx={{ display: "flex", justifyContent: "center", p: 4 }}>
                <CircularProgress />
            </Box>
        );
    }

    return (
        <Box sx={{ width: "100%" }}>

            <Typography
                variant="h5"
                sx={{ mb: 2, fontWeight: "bold" }}
            >
                Supplier Management
            </Typography>

            <TableContainer
                component={Paper}
                elevation={2}
                sx={{ borderRadius: 2 }}
            >
                {suppliers.length === 0 ? (
                    <Alert severity="info">
                        No suppliers available.
                    </Alert>
                ) : (
                    <Table>

                        <TableHead>
                            <TableRow sx={{ backgroundColor: "#f1f5f9" }}>
                                <TableCell><b>Supplier ID</b></TableCell>
                                <TableCell><b>Supplier Name</b></TableCell>
                                <TableCell><b>Email</b></TableCell>
                                <TableCell><b>Phone</b></TableCell>
                                <TableCell><b>Address</b></TableCell>
                                <TableCell align="center"><b>Actions</b></TableCell>
                            </TableRow>
                        </TableHead>

                        <TableBody>
                            {suppliers.map((supplier) => (
                                <TableRow
                                    key={supplier.id}
                                    hover
                                >
                                    <TableCell>{supplier.id}</TableCell>
                                    <TableCell>{supplier.name}</TableCell>
                                    <TableCell>{supplier.email || "N/A"}</TableCell>
                                    <TableCell>{supplier.phone || "N/A"}</TableCell>
                                    <TableCell>{supplier.address || "N/A"}</TableCell>

                                    <TableCell align="center">
                                        <Button
                                            variant="outlined"
                                            size="small"
                                            startIcon={<EditIcon />}
                                            onClick={() => onEdit(supplier)}
                                            sx={{
                                                textTransform: "none",
                                                borderRadius: 2
                                            }}
                                        >
                                            Edit
                                        </Button>
                                    </TableCell>

                                </TableRow>
                            ))}
                        </TableBody>

                    </Table>
                )}
            </TableContainer>
        </Box>
    );
};

export default SupplierTable;
