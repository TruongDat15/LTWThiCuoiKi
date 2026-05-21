// frontend/src/pages/Orders.jsx
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";

const STATUS_LABELS = { pending: "Chờ xử lý", processing: "Đang xử lý", done: "Hoàn thành", cancelled: "Đã hủy" };
const PAYMENT_LABELS = { unpaid: "Chưa thanh toán", paid: "Đã thanh toán" };

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [products, setProducts] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [custId, setCustId] = useState("");
  const [items, setItems] = useState([{ product_id: "", quantity: 1, price: 0 }]);

  const load = () => api.get("/orders").then(r => setOrders(r.data));
  useEffect(() => {
    load();
    api.get("/customers").then(r => setCustomers(r.data));
    api.get("/products").then(r => setProducts(r.data));
  }, []);

  const handleProductChange = (idx, productId) => {
    const product = products.find(p => p.id === Number(productId));
    const newItems = [...items];
    newItems[idx] = { ...newItems[idx], product_id: productId, price: product?.price || 0 };
    setItems(newItems);
  };

  const handleSubmitOrder = async () => {
    await api.post("/orders", {
      customer_id: Number(custId),
      items: items.map(i => ({ product_id: Number(i.product_id), quantity: Number(i.quantity), price: Number(i.price) }))
    });
    setShowForm(false);
    setCustId("");
    setItems([{ product_id: "", quantity: 1, price: 0 }]);
    load();
  };

  const handleDelete = async (id) => {
    if (confirm("Xóa đơn hàng này?")) {
      await api.delete(`/orders/${id}`);
      load();
    }
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4>Đơn hàng</h4>
        <button className="btn btn-success" onClick={() => setShowForm(!showForm)}>
          {showForm ? "Đóng" : "+ Tạo đơn hàng"}
        </button>
      </div>

      {/* Form tạo đơn hàng */}
      {showForm && (
        <div className="card mb-4 p-3">
          <div className="mb-2">
            <label className="form-label">Khách hàng</label>
            <select className="form-select" value={custId} onChange={e => setCustId(e.target.value)}>
              <option value="">-- Chọn khách hàng --</option>
              {customers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>

          <label className="form-label">Sản phẩm</label>
          {items.map((item, idx) => (
            <div key={idx} className="row g-2 mb-2">
              <div className="col-md-5">
                <select className="form-select" value={item.product_id}
                  onChange={e => handleProductChange(idx, e.target.value)}>
                  <option value="">-- Chọn sản phẩm --</option>
                  {products.map(p => <option key={p.id} value={p.id}>{p.name} ({p.price.toLocaleString("vi-VN")}đ)</option>)}
                </select>
              </div>
              <div className="col-md-3">
                <input className="form-control" type="number" min="1" placeholder="Số lượng"
                  value={item.quantity}
                  onChange={e => {
                    const newItems = [...items];
                    newItems[idx].quantity = e.target.value;
                    setItems(newItems);
                  }} />
              </div>
              <div className="col-md-2">
                <button className="btn btn-outline-danger w-100" onClick={() => setItems(items.filter((_, i) => i !== idx))}>Xóa</button>
              </div>
            </div>
          ))}

          <div className="d-flex gap-2 mt-2">
            <button className="btn btn-outline-secondary" onClick={() => setItems([...items, { product_id: "", quantity: 1, price: 0 }])}>
              + Thêm sản phẩm
            </button>
            <button className="btn btn-primary" onClick={handleSubmitOrder}>Tạo đơn hàng</button>
          </div>
        </div>
      )}

      <table className="table table-bordered table-hover">
        <thead className="table-light">
          <tr>
            <th>ID</th><th>Khách hàng</th><th>Ngày đặt</th><th>Trạng thái</th><th>Thanh toán</th><th>Tổng tiền</th><th>Thao tác</th>
          </tr>
        </thead>
        <tbody>
          {orders.map(o => (
            <tr key={o.id}>
              <td>{o.id}</td>
              <td>{o.customer_name}</td>
              <td>{new Date(o.order_date).toLocaleDateString("vi-VN")}</td>
              <td><span className="badge bg-secondary">{STATUS_LABELS[o.status] || o.status}</span></td>
              <td><span className="badge bg-info text-dark">{PAYMENT_LABELS[o.payment_status] || o.payment_status}</span></td>
              <td>{o.total_amount.toLocaleString("vi-VN")}đ</td>
              <td>
                <Link className="btn btn-sm btn-primary me-2" to={`/orders/${o.id}`}>Chi tiết</Link>
                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(o.id)}>Xóa</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}