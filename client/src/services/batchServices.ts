
import API from "./api.js";
import {BatchResponse} from "../components/batchComponents/types/batch.js";
import { BatchFormData } from "../components/batchComponents/types/batchSchema.js";



export const getBatches= async():Promise<BatchResponse> => {
    const response = await API.get<BatchResponse>("/auth/home/products");
    return response.data;
}

export const createBatch = async (data:BatchFormData)=>{
    const response = await API.post("/auth/Create",data)

    return response.data;
}

export const updateBatch = async (
  batchId: number,
  data: {
    batch_number: string;
    product_id: number;
    quantity: number;
    status: "pending_inspection" | "approved" | "rejected" | "recalled";
  }
) => {
  const response = await API.put(`/auth/update/${batchId}`, data);
  return response.data;
};