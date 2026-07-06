import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "../App";
import Register from "../pages/Register";

export function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App/>} />
        <Route path="/register" element={<Register/>}/> 
      </Routes>
    </BrowserRouter>
  );
}