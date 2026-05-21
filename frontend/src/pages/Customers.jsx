// frontend/src/pages/Customers.jsx
import { useEffect, useState } from "react";
import api from "../api";

export default function Customers() {
  const [customers, setCustomers] = useState([]);
  const [form, setForm] = useState({ name: "", phone: "", address: "" });
  const [editId, setEditId] = useState(null);

  const load = () => api.get("/customers").then(r => setCustomers(r.data));
  useEffect(() => { load(); }, []);

  const handleSubmit = async () => {
    if (editId) {
      await api.put(`/customers/${editId}`, form);
      setEditId(null);
    } else {
      await api.post("/customers", form);
    }
    setForm({ name: "", phone: "", address: "" });
    load();
  };

  const handleEdit = (c) => {
    setForm({ name: c.name, phone: c.phone, address: c.address });
    setEditId(c.id);
  };

  const handleDelete = async (id) => {
    if (confirm("Xóa khách hàng này?")) {
      await api.delete(`/customers/${id}`);
      load();
    }
  };

  return (
    <div>
      <h4 className="mb-3">Khách hàng</h4>

      {/* Form thêm/sửa */}
      <div className="card mb-4 p-3">
        <div className="row g-2">
          <div className="col-md-4">
            <input className="form-control" placeholder="Tên"
              value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
          </div>
          <div className="col-md-3">
            <input className="form-control" placeholder="Số điện thoại"
              value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
          </div>
          <div className="col-md-3">
            <input className="form-control" placeholder="Địa chỉ"
              value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} />
          </div>
          <div className="col-md-2">
            <button className="btn btn-primary w-100" onClick={handleSubmit}>
              {editId ? "Cập nhật" : "Thêm mới"}
            </button>
          </div>
        </div>
      </div>

      {/* Bảng danh sách */}
      <table className="table table-bordered table-hover">
        <thead className="table-light">
          <tr>
            <th>ID</th><th>Tên</th><th>Điện thoại</th><th>Địa chỉ</th><th>Thao tác</th>
          </tr>
        </thead>
        <tbody>
          {customers.map(c => (
            <tr key={c.id}>
              <td>{c.id}</td>
              <td>{c.name}</td>
              <td>{c.phone}</td>
              <td>{c.address}</td>
              <td>
                <button className="btn btn-sm btn-warning me-2" onClick={() => handleEdit(c)}>Sửa</button>
                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(c.id)}>Xóa</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}