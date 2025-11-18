import { Route, Routes } from "react-router-dom";
import MedicineType from "./pages/medicine-type";
import AddMedicineType from "./pages/medicine-type-add";
import MedicinesList from "./pages/medicines-list";
import MedicineAdd from "./pages/Medicine-List-Add";
import MedicineEdit from "./pages/Medicine-List-Edit";
import CustomerPurchasedList from "./pages/Customer-Purchased-List";
import CustomerPurchaseItem from "./pages/Customer-Purchase-Item";
import LowStock from "./pages/LowStock";

export default function Master() {
  return (
    <>
      <Routes>
        <Route path="medicine-type" element={<MedicineType />} />
        <Route path="medicine-type-add" element={<AddMedicineType />} />
        <Route path="medicines-list" element={<MedicinesList />} />
        <Route path="medicines-list-edit/:id" element={<MedicineEdit />} />
        <Route path="medicines-list-add" element={<MedicineAdd />} />
        <Route
          path="customer-purchased-list"
          element={<CustomerPurchasedList />}
        />
        <Route
          path="customer-purchase-item"
          element={<CustomerPurchaseItem />}
        />
        <Route path="low-stock" element={<LowStock />} />
      </Routes>
    </>
  );
}
