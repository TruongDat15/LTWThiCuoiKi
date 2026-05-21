// frontend/src/App.jsx
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import Customers from "./pages/Customers";
import Products from "./pages/Products";
import Orders from "./pages/Orders";
import OrderDetail from "./pages/OrderDetail";
import Footer from "./components/Footer";

export default function App() {
  return (
    <BrowserRouter>
      <div className="d-flex flex-column min-vh-100">

        {/* Navbar */}
        <nav className="navbar navbar-expand navbar-dark bg-primary px-4">
          <span className="navbar-brand fw-bold">Quản lý đơn hàng</span>
          <div className="navbar-nav gap-3">
            <NavLink className="nav-link text-white" to="/customers">
              Khách hàng
            </NavLink>
            <NavLink className="nav-link text-white" to="/products">
              Sản phẩm
            </NavLink>
            <NavLink className="nav-link text-white" to="/orders">
              Đơn hàng
            </NavLink>
          </div>
        </nav>

        {/* Nội dung chính (QUAN TRỌNG: có flex-grow-1) */}
        <div className="container mt-4 flex-grow-1">
          <Routes>
            <Route path="/customers" element={<Customers />} />
            <Route path="/products" element={<Products />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/orders/:id" element={<OrderDetail />} />
            <Route path="/" element={<Orders />} />
          </Routes>
        </div>

        {/* Footer */}
        <Footer />

      </div>
    </BrowserRouter>
  );
}