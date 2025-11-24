import { Route, Routes } from "react-router";
import Receipt from "./Receipt";
import Sales from "./Sales";

export default function Report() {
  return (
    <Routes>
      <Route path="receipt/:id" element={<Receipt />} />
      <Route path="sales" element={<Sales />} />
    </Routes>
  );
}
