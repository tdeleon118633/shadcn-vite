import { useState, useEffect } from "react";
import { payments, type Payment } from "@/data/payments.data";
import { DataTable } from "./data-table";
import { columns } from "./columns";

async function fetchData() {
  // Simular un delay como si fuera una petición real
  await new Promise((resolve) => setTimeout(resolve, 500));
  return payments;
}

export default function Page() {
  const [data, setData] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      const result = await fetchData();
      setData(result);
      setLoading(false);
    };

    loadData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="text-lg text-gray-600">Cargando datos...</div>
      </div>
    );
  }

  return (
    <DataTable columns={columns} data={data} />
  );
}