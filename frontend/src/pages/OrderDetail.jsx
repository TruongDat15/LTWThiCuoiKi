// frontend/src/pages/OrderDetail.jsx
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api";

export default function OrderDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [status, setStatus] = useState("");
  const [paymentStatus, setPaymentStatus] = useState("");

  useEffect(() => {
    api.get(`/orders/${id}`).then(r => {
      setOrder(r.data);
      setStatus(r.data.status);
      setPaymentStatus(r.data.payment_status);
    });
  }, [id]);

  const handleUpdate = async () => {
    await api.put(`/orders/${id}`, { status, payment_status: paymentStatus });
    alert("Cập nhật thành công!");
  };

  if (!order) return <p>Đang tải...</p>;

  return (
    <div>
      <button className="btn btn-outline-secondary mb-3" onClick={() => navigate(-1)}>← Quay lại</button>
      <h4>Chi tiết đơn hàng #{order.id}</h4>

      <div className="card p-3 mb-3">
        <p><strong>Khách hàng:</strong> {order.customer_name}</p>
        <p><strong>Ngày đặt:</strong> {new Date(order.order_date).toLocaleString("vi-VN")}</p>
        <p><strong>Tổng tiền:</strong> {order.total_amount.toLocaleString("vi-VN")}đ</p>

        <div className="row g-2 mt-2">
          <div className="col-md-4">
            <label className="form-label">Trạng thái đơn hàng</label>
            <select className="form-select" value={status} onChange={e => setStatus(e.target.value)}>
              <option value="pending">Chờ xử lý</option>
              <option value="processing">Đang xử lý</option>
              <option value="done">Hoàn thành</option>
              <option value="cancelled">Đã hủy</option>
            </select>
          </div>
          <div className="col-md-4">
            <label className="form-label">Thanh toán</label>
            <select className="form-select" value={paymentStatus} onChange={e => setPaymentStatus(e.target.value)}>
              <option value="unpaid">Chưa thanh toán</option>
              <option value="paid">Đã thanh toán</option>
            </select>
          </div>
          <div className="col-md-4 d-flex align-items-end">
            <button className="btn btn-primary w-100" onClick={handleUpdate}>Lưu thay đổi</button>
          </div>
        </div>
      </div>

      <h5>Danh sách sản phẩm</h5>
      <table className="table table-bordered">
        <thead className="table-light">
          <tr><th>Sản phẩm</th><th>Số lượng</th><th>Đơn giá</th><th>Thành tiền</th></tr>
        </thead>
        <tbody>
          {order.items.map(item => (
            <tr key={item.id}>
              <td>{item.product_name}</td>
              <td>{item.quantity}</td>
              <td>{item.price.toLocaleString("vi-VN")}đ</td>
              <td>{(item.quantity * item.price).toLocaleString("vi-VN")}đ</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}