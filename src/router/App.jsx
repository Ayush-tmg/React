import { Routes, Route, BrowserRouter } from "react-router-dom";
import Home from "../pages/Home.jsx";
import School from "../pages/School.jsx";

export default function Router() {
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/school" element={<School />} />
    </Routes>
    </BrowserRouter>
  );
}
