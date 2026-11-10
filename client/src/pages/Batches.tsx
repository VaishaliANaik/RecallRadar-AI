
import Box from "@mui/material/Box";
import { useEffect, useState } from "react";

import {
    Dialog,
    DialogTitle,
    DialogContent,
    IconButton,
    Button
} from "@mui/material";

import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import SearchIcon from "@mui/icons-material/Search";
import Typography from "@mui/material/Typography";
import CloseIcon from "@mui/icons-material/Close";

import { getBatches, updateBatch } from "../services/batchServices";
import { Batch } from "../components/batchComponents/types/batch";

import BatchOverview from "../components/batchComponents/BatchOverview";
import BatchTable from "../components/batchComponents/batchTable";
import CreatingBatch from "../components/batchComponents/CreatingForm";

import { toast } from "react-toastify";

function Batches() {

    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [batches, setBatches] = useState<Batch[]>([]);
    const [open, setOpen] = useState(false);

    // FETCH BATCHES
    const fetchBatches = async () => {
        try {
            const data = await getBatches();
            setBatches(data.batches);
        } catch (error) {
            console.log(error);
            toast.error("Failed to fetch batches");
        } finally {
            setLoading(false);
        }
    };

    // UPDATE BATCH
    const handleUpdateBatch = async (
        batchId: number,
        data: {
            batch_number: string;
            product_id: number;
            quantity: number;
            status: "pending_inspection" | "approved" | "rejected" | "recalled";
        }
    ) => {
        try {
            await updateBatch(batchId, data);
            await fetchBatches();
            toast.success("Batch updated successfully");
        } catch (error) {
            console.error(error);
            toast.error("Failed to update batch");
        }
    };

    useEffect(() => {
        fetchBatches();
    }, []);

    // SEARCH BATCHES
    const filteredBatches = batches.filter((batch) => {
        const searchText = search.trim().toLowerCase();

        return (
            (batch.batch_number || "").toLowerCase().includes(searchText) ||
            (batch.status || "").toLowerCase().includes(searchText) ||
            String(batch.product_id ?? "").includes(searchText)
        );
    });

    // AFTER SUCCESSFUL CREATION
    const handleSuccess = async () => {
        setOpen(false);
        await fetchBatches();
    };

    return (
        <Box
            sx={{
                p: 3,
                width: "100%",
                boxSizing: "border-box"
            }}
        >

            {loading ? (
                <Typography variant="h6">
                    Loading batches...
                </Typography>
            ) : (

                <Box
                    sx={{
                        display: "flex",
                        flexDirection: "column",
                        gap: 3,
                        width: "100%"
                    }}
                >

                    {/* HEADER */}
                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            width: "100%"
                        }}
                    >
                        <Typography
                            variant="h4"
                            sx={{fontWeight:"bold"}}
                        >
                            Batches
                        </Typography>

                        <Button
                            variant="contained"
                            onClick={() => setOpen(true)}
                            sx={{
                                textTransform: "uppercase",
                                px: 3,
                                py: 1.5,
                                borderRadius: 2
                            }}
                        >
                            + Create Batch
                        </Button>
                    </Box>

                    {/* SEARCH BATCHES */}
                    <Box sx={{ width: "100%" }}>
                        <TextField
                            fullWidth
                            size="small"
                            placeholder="Search by batch number, status or product ID..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            slotProps={{
                                input: {
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <SearchIcon color="action" />
                                        </InputAdornment>
                                    )
                                }
                            }}
                            sx={{
                                "& .MuiOutlinedInput-root": {
                                    borderRadius: "10px",
                                    backgroundColor: "#fff"
                                }
                            }}
                        />
                    </Box>

                    {/* BATCH OVERVIEW */}
                    <BatchOverview batches={batches} />

                    {/* BATCH TABLE */}
                    <BatchTable
                        batches={filteredBatches}
                        onUpdate={handleUpdateBatch}
                    />

                    {/* BATCH COUNT */}
                    <Typography
                        sx={{
                            color: "text.secondary",
                            fontSize: 14
                        }}
                    >
                        Showing {filteredBatches.length} of {batches.length} batches
                    </Typography>

                    {/* CREATE BATCH DIALOG */}
                    <Dialog
                        open={open}
                        onClose={() => setOpen(false)}
                        fullWidth
                        maxWidth="sm"
                    >
                        <DialogTitle sx={{ fontWeight: "bold" }}>
                            Create New Batch

                            <IconButton
                                onClick={() => setOpen(false)}
                                sx={{
                                    position: "absolute",
                                    right: 8,
                                    top: 8
                                }}
                            >
                                <CloseIcon />
                            </IconButton>
                        </DialogTitle>

                        <DialogContent dividers>
                            <CreatingBatch
                                onSuccess={handleSuccess}
                                onCancel={() => setOpen(false)}
                            />
                        </DialogContent>

                    </Dialog>

                </Box>
            )}

        </Box>
    );
}

export default Batches;
