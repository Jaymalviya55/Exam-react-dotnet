import { Route, Routes } from "react-router";
import Receipt from "./pages/Receipt";
import Sales from "./pages/Sales";
import MonthlyReport from "./pages/Monthly-report";

export default function Report() {
  return (
    <Routes>
      <Route path="receipt/:id" element={<Receipt />} />
      <Route path="sales" element={<Sales />} />
      <Route path="monthly-report" element={<MonthlyReport />} />
    </Routes>
  );
}
