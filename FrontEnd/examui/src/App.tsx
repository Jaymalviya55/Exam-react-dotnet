import { Route, Routes, useNavigate } from "react-router";
import Master from "./master";
import Report from "./report";

export default function App() {
  const navigate = useNavigate();
  return (
    <>
      <nav className="navbar">
        <button
          type="button"
          onClick={() => navigate(`/master/medicines-list`)}
        >
          Medicines
        </button>
        <button
          type="button"
          onClick={() => navigate(`/master/customer-purchase-item`)}
        >
          Buy Medicine
        </button>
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
        <button
          type="button"
          onClick={() => navigate(`/report/monthly-report`)}
        >
          Monthly Sales
        </button>
      </nav>
      <div className="main-content-container">
        <Routes>
          <Route path="/master/*" element={<Master />} />
          <Route path="/report/*" element={<Report />} />
        </Routes>
      </div>
    </>
  );
}
