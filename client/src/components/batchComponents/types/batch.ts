

export interface Batch {
  batch_id: number;
  product_id: number;
  supplier_id: number;
  batch_number: string;
  quantity: number;
  manufacturing_date: string;
  expiry_date: string;
  status: string;
  created_at: string;
  updated_at: string;
}

export interface BatchResponse {
  success: boolean;
  message: string;
  totalBatch: number;
  batches: Batch[];
}

export interface BatchOverviewProp{
    batches:Batch[];
}