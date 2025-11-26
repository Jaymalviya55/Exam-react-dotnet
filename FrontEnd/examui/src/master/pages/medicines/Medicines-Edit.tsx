import { useNavigate, useParams } from "react-router-dom";
import { put } from "../../../shared/common/api";
import MedicineForm from "../../components/MedicineForm";
import { fetchMedicDetails } from "../../components/api";

export default function MedicineEdit() {
  const { id } = useParams();
  const navigate = useNavigate();

  async function handleEditSubmit(data: Global.MedicineForm) {
    const response = await put(`medicine/${id}`, data);

    if (response) {
      alert("Updated Successfully.");
      navigate("/master/medicines-list");
    } else {
      alert("Failed to update .");
    }
  }

  return (
    <>
      <h2>Update </h2>
      <MedicineForm
        fetchData={async () => await fetchMedicDetails(id)}
        buttonCaption="Edit"
        onFormSubmit={handleEditSubmit}
      />
    </>
  );
}
