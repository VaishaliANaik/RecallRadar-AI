
import type { SupplierFormData } from "./types/supplierSchema";
import { supplierSchema } from "./types/supplierSchema";
import { zodResolver } from "@hookform/resolvers/zod";

import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";

import { useForm } from "react-hook-form";
import { useState, useEffect } from "react";

import { toast } from "react-toastify";
import axios from "axios";

import {
    addSupplier,
    updateSupplier
} from "../../services/supplier";

interface Supplier {
    id: number;
    name: string;
    email: string | null;
    phone: string | null;
    address: string | null;
    gst_number: string | null;
    status: string;
}

interface AddSupplierModalProps {
    supplier: Supplier | null;
    onSuccess: () => void;
    onCancel: () => void;
}

function AddSupplierModal({
    supplier,
    onSuccess,
    onCancel
}: AddSupplierModalProps) {

    const [loading, setLoading] = useState(false);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm<SupplierFormData>({
        resolver: zodResolver(supplierSchema),
        defaultValues: {
            name: "",
            email: "",
            phone: "",
            address: "",
            gst_number: ""
        }
    });

    // Populate form when editing a supplier
    useEffect(() => {
        reset({
            name: supplier?.name ?? "",
            email: supplier?.email ?? "",
            phone: supplier?.phone ?? "",
            address: supplier?.address ?? "",
            gst_number: supplier?.gst_number ?? ""
        });
    }, [supplier, reset]);

    // Add or Update Supplier
    const onSubmit = async (data: SupplierFormData) => {
        try {
            setLoading(true);

            if (supplier) {

                // UPDATE SUPPLIER API
                const response = await updateSupplier(
                    supplier.id,
                    data
                );

                if (response.success) {
                    toast.success("Supplier Updated Successfully");
                    onSuccess();
                } else {
                    toast.error(response.message || "Failed to update supplier");
                }

            } else {

                // ADD SUPPLIER API
                const response = await addSupplier(data);

                if (response.success) {
                    toast.success("Supplier Added Successfully");

                    // Show temporary password to admin
                    toast.info(
                        `Password Sent On ${response.email}`,
                        { autoClose: false }
                    );

                    onSuccess();
                } else {
                    toast.error(response.message || "Failed to add supplier");
                }
            }

        } catch (error) {

            if (axios.isAxiosError(error)) {
                toast.error(
                    error.response?.data?.message ||
                    "Supplier operation failed"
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

            {/* SUPPLIER NAME */}
            <TextField
                label="Supplier Name"
                {...register("name")}
                error={!!errors.name}
                helperText={errors.name?.message}
                fullWidth
            />

            {/* EMAIL */}
            <TextField
                label="Email Address"
                type="email"
                {...register("email")}
                error={!!errors.email}
                helperText={errors.email?.message}
                fullWidth
            />

            {/* PHONE */}
            <TextField
                label="Phone Number"
                placeholder="9876543210"
                {...register("phone")}
                slotProps={{
                    htmlInput: {
                        maxLength: 10,
                        inputMode: "numeric"
                    }
                }}
                error={!!errors.phone}
                helperText={errors.phone?.message}
                fullWidth
            />

            {/* ADDRESS */}
            <TextField
                label="Business Address"
                {...register("address")}
                multiline
                rows={3}
                error={!!errors.address}
                helperText={errors.address?.message}
                fullWidth
            />

            {/* GST NUMBER */}
            <TextField
                label="GST Number"
                placeholder="27ABCDE1234F1Z5"
                {...register("gst_number")}
                slotProps={{
                    htmlInput: {
                        maxLength: 15,
                        style: {
                            textTransform: "uppercase"
                        }
                    }
                }}
                error={!!errors.gst_number}
                helperText={errors.gst_number?.message}
                fullWidth
            />

            {/* BUTTONS */}
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "flex-end",
                    gap: 2,
                    mt: 1
                }}
            >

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
                    {loading
                        ? (supplier ? "Updating..." : "Adding...")
                        : (supplier ? "Update Supplier" : "Add Supplier")
                    }
                </Button>

            </Box>

        </Box>
    );
}

export default AddSupplierModal;
