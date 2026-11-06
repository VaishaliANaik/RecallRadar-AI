
import Box from "@mui/material/Box";
import { useEffect, useState } from "react";

import {
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Button
} from "@mui/material";

import CloseIcon from "@mui/icons-material/Close";

import { getBatches, updateBatch } from "../services/batchServices";
import { Batch } from "../components/batchComponents/types/batch";

import BatchOverview from "../components/batchComponents/BatchOverview";
import BatchTable from "../components/batchComponents/batchTable";
import CreatingBatch from "../components/batchComponents/CreatingForm";

import { toast } from "react-toastify";

function Batches() {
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

  // AFTER SUCCESSFUL CREATION
  const handleSuccess = () => {
    setOpen(false);
    fetchBatches();
  };

  return (
    <Box sx={{ p: 3, width: "100%" }}>
      {loading ? (
        <h2>Loading batches...</h2>
      ) : (
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 3,
            width: "100%"
          }}
        >
          {/* CREATE BATCH BUTTON */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-end"
            }}
          >
            <Button
              variant="contained"
              onClick={() => setOpen(true)}
            >
              + Create Batch
            </Button>
          </Box>

          {/* BATCH OVERVIEW */}
          <BatchOverview batches={batches} />

          {/* BATCH TABLE */}
          <BatchTable
            batches={batches}
            onUpdate={handleUpdateBatch}
          />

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
