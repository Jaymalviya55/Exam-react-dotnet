import { Link, Route, Routes } from "react-router";
import Master from "./master";
import Report from "./report";

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/master/*" element={<Master />} />
        <Route path="/report/*" element={<Report />} />
      </Routes>
      <Link to={"/master/medicines-list"}> Start From Here </Link>
    </>
  );
}
