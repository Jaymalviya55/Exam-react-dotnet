import { Link, Route, Routes } from "react-router";
import Master from "./master";

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/master/*" element={<Master />} />
      </Routes>

      <Link to={"/master/medicine-type"}> Start From Here </Link>
    </>
  );
}
