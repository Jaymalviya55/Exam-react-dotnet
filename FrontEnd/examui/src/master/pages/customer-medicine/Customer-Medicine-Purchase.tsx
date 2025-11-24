import { useNavigate } from "react-router-dom";
import Header from "../../../shared/common/components/Header";
import { DataGrid } from "../../../shared/common/grid";
import { useCustomerMedicinePurchaseQuery } from "../../components/queries";

export default function CustomerMedicinePurchase() {
  const navigate = useNavigate();
  const { data = [] } = useCustomerMedicinePurchaseQuery();
  return (
    <>
      <Header title="Sold Items" />

      <DataGrid
        data={data}
        columns={[
          {
            field: "id",
            header: "S.No",
          },
          {
            field: "customerName",
            header: "Customer Name",
          },
          {
            field: "grandTotal",
            header: "Grand Total",
          },
          {
            field: "sellingDate",
            header: "Selling Date",
          },
          {
            buttonCaption: "Receipt",
            onClick: async (item) => navigate(`/report/receipt/${item.id}`),
          },
        ]}
      />
      <button
        type="button"
        onClick={() => navigate(`/master/customer-purchase-item`)}
      >
        Add Items
      </button>
    </>
  );
}
