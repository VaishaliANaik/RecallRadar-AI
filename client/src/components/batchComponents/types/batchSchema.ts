import { z } from "zod";

export const batchSchema = z
  .object({
    product_id: z.number().min(1, "Product must be greater then zero"),
    supplier_id: z.number().min(1, "value must be greater then zero"),
    batch_number: z
      .string()
      .regex(/^[Bb][Aa][Tt][Cc][Hh]-\d{4}-\d{3}$/, "Enter valid batch number"),
    manufacturing_date: z.iso.date(),
    expiry_date: z.iso.date(),
    quantity: z
      .number()
      .int("Quantity must be integer")
      .min(1, "Quantity must be greater then zero")
      .max(10000, "Quantity cannot exceed 10000"),
  })
  .refine((data) => data.expiry_date > data.manufacturing_date, {
    message: "Expiry date must be greater then manufacturing date",
    path: ["expiry_date"],
  });

export type BatchFormData = z.infer<typeof batchSchema>;
