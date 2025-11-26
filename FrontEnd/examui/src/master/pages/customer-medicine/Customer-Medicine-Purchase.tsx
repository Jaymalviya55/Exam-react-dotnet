import { useNavigate } from "react-router-dom";
import Header from "../../../shared/common/components/Header";
import { DataGrid } from "../../../shared/common/grid";
import { useCustomerMedicinePurchaseQuery } from "../../components/queries";

import { post } from "../../../shared/common/api";
import CustomerMedicineForm from "../../components/Customer-Medicine-Purchase-Form";

export default function CustomerMedicinePurchase() {
  const navigate = useNavigate();
  async function handleSubmit(data: Global.CustomerMedicinePurchaseForm) {
    const response = await post("customermedicinepurchase", data);
    if (response) {
      alert("added succesfully");
      navigate("/master/customer-medicine-purchase");
    }
  }
  const { data = [] } = useCustomerMedicinePurchaseQuery();
  return (
    <>
      <Header title="Sold Items" />
      <CustomerMedicineForm buttonCaption="Add" onFormSubmit={handleSubmit} />

      <hr />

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
    </>
  );
}
