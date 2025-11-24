import { post } from "../../../shared/common/api";
import { useNavigate } from "react-router";
import MedicineForm from "../../components/MedicineForm";

import "../../components/Form.css";
export default function MedicineAdd() {
  const navigate = useNavigate();
  async function handleSubmit(data: Global.MedicineForm) {
    const response = await post("medicine", data);
    if (response) {
      alert("added succesfully");
      navigate("/master/medicines-list");
    }
  }

  return (
    <>
      <MedicineForm buttonCaption="Add" onFormSubmit={handleSubmit} />
    </>
  );
}
