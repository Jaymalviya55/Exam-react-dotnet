// import { useNavigate } from "react-router";
import { Link } from "react-router-dom";
import Header from "../../../shared/common/components/Header";
import { DataGrid } from "../../../shared/common/grid";
import { useCustomerPurchaseListQuery } from "../../components/queries";

export default function CustomerPurchasedList() {
  // const navigate = useNavigate();
  const { data = [] } = useCustomerPurchaseListQuery();
  return (
    <>
      <Header title="Sold Items" />
      <Link to={"/master/customer-purchase-item"}> ----- Buy ---- </Link>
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
    </>
  );
}
