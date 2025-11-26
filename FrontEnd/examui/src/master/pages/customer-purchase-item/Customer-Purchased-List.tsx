import Header from "../../../shared/common/components/Header";
import { DataGrid } from "../../../shared/common/grid";
import { useCustomerPurchaseListQuery } from "../../components/queries";

export default function CustomerPurchasedList() {
  // const navigate = useNavigate();
  const { data = [] } = useCustomerPurchaseListQuery();
  return (
    <>
      <div>
        <Header title="Customer Wise Selling History" />
        <DataGrid
          data={data}
          columns={[
            {
              field: "id",
              header: "PurchaseId",
            },
            {
              field: "medicineName",
              header: "Medicine Name",
            },
            {
              field: "customerName",
              header: "Customer Name",
            },
            {
              field: "price",
              header: "Price",
            },
            {
              field: "quantity",
              header: "Available x",
            },
            {
              field: "discountPercent",
              header: "Discount",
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
