
import { useEffect, useState } from "react";
import SupplierTable from "../components/Supplier/SupplierTable";
import { getAllSuppliers } from "../services/supplier";

interface Supplier {
  supplier_id: number;
  name: string;
  email: string | null;
  phone: string | null;
  address: string | null;
}

function SupplierPage() {

  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const fetchSuppliers = async () => {
      try {

        const response = await getAllSuppliers();

        console.log("Backend Response:", response);
        console.log("Supplier Array:", response.suppliers);

        setSuppliers(response.suppliers);

      } catch (error) {

        console.error("Error fetching suppliers:", error);

      } finally {

        setLoading(false);

      }
    };

    fetchSuppliers();

  }, []);

  return (
    <SupplierTable
      suppliers={suppliers}
      loading={loading}
    />
  );
}

export default SupplierPage;
