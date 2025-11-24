import { Route, Routes } from "react-router-dom";
import MedicineAdd from "./pages/medicines/Medicine-List-Add";
import MedicineEdit from "./pages/medicines/Medicine-List-Edit";
import CustomerPurchasedList from "./pages/customer-purchase-item/Customer-Purchased-List";
import CustomerPurchaseItem from "./pages/customer-purchase-item/Customer-Purchased-Item";
import LowStock from "./pages/medicines/LowStock";
import MedicineType from "./pages/medicine-type/Medicine-Type";
import AddMedicineType from "./pages/medicine-type/Medicine-Type-Add";
import MedicinesList from "./pages/medicines/Medicines-List";
import CustomerMedicinePurchase from "./pages/customer-medicine/Customer-Medicine-Purchase";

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
        <Route
          path="customer-medicine-purchase"
          element={<CustomerMedicinePurchase />}
        />
      </Routes>
    </>
  );
}
