import { Link } from "react-router";
import Card from "../../../shared/common/components/Card";
import Header from "../../../shared/common/components/Header";
import { DataGrid } from "../../../shared/common/grid";
import { useMedicineTypeQuery } from "../../components/queries";

export default function MedicineType() {
  const { data = [] } = useMedicineTypeQuery();
  return (
    <>
      <Header title="Medical Store" />
      <Link to={"/master/medicine-type-add"}> Add Medic</Link>
      <Card title="Medicine Of Type "></Card>
      <DataGrid
        data={data}
        columns={[
          {
            field: "name",
            header: "Medic Name",
          },
        ]}
      />
      <Link to={"/master/medicines-list"}> Next Page </Link>
    </>
  );
}
