import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { useReceipt } from "../component/queries";
import { DataGrid } from "../../shared/common/grid";

export default function Receipt() {
  const { id } = useParams();
  const { getReceiptById } = useReceipt();

  const [receipt, setReceipt] = useState<Global.Receipt | null>(null);

  useEffect(() => {
    if (!id || receipt) return;

    async function load() {
      const data = await getReceiptById(Number(id));
      setReceipt(data || null);
    }
    load();
  }, []); // *** FIX: Removed getReceiptById from the dependency array ***

  if (!id) return <h2>No ID found in route</h2>;
  if (!receipt) return <h2>Loading Receipt...</h2>;

  return (
    <div>
      <h2>Receipt #{id}</h2>
      <h3>Customer: {receipt.customerName}</h3>
      <p>Selling Date: {receipt.sellingDate}</p>
      <h3>Items</h3>
      <DataGrid<Global.Receiptitems>
        data={receipt.items}
        columns={[
          { field: "medicineName", header: "Medicine" },
          { field: "quantity", header: "Qty" },
          { field: "price", header: "Price" },
          { field: "taxPercentage", header: "Tax" },
          { field: "discountPercent", header: "Discount" },
        ]}
      />
      <h2>Grand Total: Rs.{receipt.grandTotal}</h2>
    </div>
  );
}
