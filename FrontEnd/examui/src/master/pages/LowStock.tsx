import { DataGrid } from "../../shared/common/grid";
import { useLowStockQuery } from "./queries";

export default function LowStock() {
  const { data = [] } = useLowStockQuery();
  return (
    <>
      <div> heloo</div>

      <div>
        <DataGrid
          data={data}
          columns={[
            {
              field: "name",
              header: "Medicine Name",
            },
            {
              field: "medicineTypeId",
              header: "Medicine Code",
            },
            {
              field: "medicineTypeName",
              header: "Medicine Type",
            },
            {
              field: "brand",
              header: "Brand",
            },
            {
              field: "pricePerUnit",
              header: "Price Per Unit",
            },
            {
              field: "stockQuantity",
              header: "Available Quantity",
            },
            {
              field: "taxPercentage",
              header: "GST & Charges",
            },
          ]}
        />
      </div>
    </>
  );
}
