import { useNavigate } from "react-router";
import Header from "../../../shared/common/components/Header";
import { DataGrid } from "../../../shared/common/grid";
import { useMedicineListQuery } from "../../components/queries";
import "../../../index.css";

export default function MedicinesList() {
  const { data = [] } = useMedicineListQuery();
  //   const { mutateAsync } = useMedicineMutationQuery();
  const navigate = useNavigate();
  return (
    <>
      <div>
        <Header title="Medicines " />
        <hr />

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
