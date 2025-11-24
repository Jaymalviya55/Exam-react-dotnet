import { useNavigate } from "react-router";
import Header from "../../../shared/common/components/Header";
import { DataGrid } from "../../../shared/common/grid";
import { useMedicineListQuery } from "../../components/queries";

export default function MedicinesList() {
  const { data = [] } = useMedicineListQuery();
  //   const { mutateAsync } = useMedicineMutationQuery();
  const navigate = useNavigate();
  return (
    <>
      <Header title="Medicines " />
      <div>
        <button
          type="button"
          onClick={() => navigate(`/master/customer-purchased-list`)}
        >
          Sold Items
        </button>
        <button type="button" onClick={() => navigate(`/master/low-stock`)}>
          Low-Stock
        </button>
        <button
          type="button"
          onClick={() => navigate(`/master/customer-medicine-purchase`)}
        >
          Add Customer
        </button>
        <button
          type="button"
          onClick={() => navigate(`/master/medicines-list-add`)}
        >
          Add Medicine
        </button>
        <button type="button" onClick={() => navigate(`/report/sales`)}>
          Report
        </button>
        <DataGrid
          data={data}
          columns={[
            {
              field: "id",
              header: "Medicine Code",
            },
            {
              field: "name",
              header: "Medicine Name",
            },
            {
              field: "medicineTypeId",
              header: "Medicine Type Code",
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
            // {
            //   buttonCaption: "Remove",
            //   onClick: async (item) => {
            //     const result = confirm(
            //       `Are you sure you want to remove ${item.name}?`
            //     );
            //     if (!result) {
            //       return;
            //     }
            //     await mutateAsync(item.id);
            //   },
            // },
            {
              buttonCaption: "Edit",
              onClick: async (item) => {
                navigate(`/master/medicines-list-edit/${item.id}`);
              },
            },
          ]}
        />
      </div>
      ------
    </>
  );
}
