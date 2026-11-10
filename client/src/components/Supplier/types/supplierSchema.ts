
import { z } from "zod";

export const supplierSchema = z.object({
    name: z.string()
        .trim()
        .min(3, "Name must contain at least 3 characters")
        .max(100, "Name cannot exceed 100 characters"),

    email: z.string()
        .trim()
        .email("Enter a valid email address")
        .max(255, "Email is too long"),

    phone: z.string()
        .regex(
            /^[9876]\d{9}$/,
            "Phone must be 10 digits and start with 9, 8, 7 or 6"
        ),

    address: z.string()
        .trim()
        .min(5, "Address must contain at least 5 characters"),

    gst_number: z.string()
        .trim()
        .min(1, "GST number is required")
        .regex(
            /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/,
            "Enter a valid GST number"
        )
});

export type SupplierFormData = z.infer<typeof supplierSchema>;
