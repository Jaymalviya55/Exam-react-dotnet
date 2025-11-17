import { Route, Routes } from "react-router-dom";
import MedicineType from "./pages/medicine-type";
import AddMedicineType from "./pages/medicine-type-add";

export default function Master() {
  return (
    <>
      <Routes>
        <Route path="medicine-type" element={<MedicineType />} />
        <Route path="medicine-type-add" element={<AddMedicineType />} />
      </Routes>
    </>
  );
}
