
import type { BatchFormData } from "./types/batchSchema";
import { batchSchema } from "./types/batchSchema";
import { zodResolver } from "@hookform/resolvers/zod";

import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";

import { useForm } from "react-hook-form";
import { useState } from "react";
import { toast } from "react-toastify";
import axios from "axios";

import { createBatch } from "../../services/batchServices";

interface CreatingBatchProps {
  onSuccess: () => void;
  onCancel: () => void;
}

function CreatingBatch({ onSuccess, onCancel }: CreatingBatchProps) {

  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<BatchFormData>({
    resolver: zodResolver(batchSchema)
  });

  const onSubmit = async (data: BatchFormData) => {
    try {
      setLoading(true);

      const response = await createBatch(data);

      if (response.success) {
        toast.success("Batch Created Successfully");
        onSuccess();
      } else {
        toast.error("Something went wrong");
      }

    } catch (error) {

      if (axios.isAxiosError(error)) {
        toast.error(
          error.response?.data?.message || "Enter valid Data"
        );
      } else {
        toast.error("Something went wrong");
      }

    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit(onSubmit)}
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 2,
        p: 2
      }}
    >

      <TextField
        label="Batch Number"
        {...register("batch_number")}
        error={!!errors.batch_number}
        helperText={errors.batch_number?.message}
        fullWidth
      />

      <TextField
        label="Product ID"
        type="number"
        {...register("product_id", { valueAsNumber: true })}
        error={!!errors.product_id}
        helperText={errors.product_id?.message}
        fullWidth
      />

      <TextField
        label="Supplier ID"
        type="number"
        {...register("supplier_id", { valueAsNumber: true })}
        error={!!errors.supplier_id}
        helperText={errors.supplier_id?.message}
        fullWidth
      />

      <TextField
        label="Manufacturing Date"
        type="date"
        slotProps={{ inputLabel: { shrink: true } }}
        {...register("manufacturing_date")}
        error={!!errors.manufacturing_date}
        helperText={errors.manufacturing_date?.message}
        fullWidth
      />

      <TextField
        label="Expiry Date"
        type="date"
        slotProps={{ inputLabel: { shrink: true } }}
        {...register("expiry_date")}
        error={!!errors.expiry_date}
        helperText={errors.expiry_date?.message}
        fullWidth
      />

      <TextField
        label="Quantity"
        type="number"
        {...register("quantity", { valueAsNumber: true })}
        error={!!errors.quantity}
        helperText={errors.quantity?.message}
        fullWidth
      />

      <Box sx={{
        display: "flex",
        justifyContent: "flex-end",
        gap: 2,
        mt: 1
      }}>

        <Button
          variant="outlined"
          onClick={onCancel}
          disabled={loading}
        >
          Cancel
        </Button>

        <Button
          type="submit"
          variant="contained"
          disabled={loading}
        >
          {loading ? "Creating..." : "Create Batch"}
        </Button>

      </Box>

    </Box>
  );
}

export default CreatingBatch;
