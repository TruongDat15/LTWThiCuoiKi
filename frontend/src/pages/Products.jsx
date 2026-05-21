// frontend/src/pages/Products.jsx
import { useEffect, useState } from "react";
import api from "../api";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: "", price: "", stock: "" });
  const [editId, setEditId] = useState(null);

  const load = () => api.get("/products").then(r => setProducts(r.data));
  useEffect(() => { load(); }, []);

  const handleSubmit = async () => {
    const data = { name: form.name, price: Number(form.price), stock: Number(form.stock) };
    if (editId) {
      await api.put(`/products/${editId}`, data);
      setEditId(null);
    } else {
      await api.post("/products", data);
    }
    setForm({ name: "", price: "", stock: "" });
    load();
  };

  const handleEdit = (p) => {
    setForm({ name: p.name, price: p.price, stock: p.stock });
    setEditId(p.id);
  };

  const handleDelete = async (id) => {
    if (confirm("Xóa sản phẩm này?")) {
      await api.delete(`/products/${id}`);
      load();
    }
  };

  return (
    <div>
      <h4 className="mb-3">Sản phẩm</h4>

      <div className="card mb-4 p-3">
        <div className="row g-2">
          <div className="col-md-4">
            <input className="form-control" placeholder="Tên sản phẩm"
              value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
          </div>
          <div className="col-md-3">
            <input className="form-control" type="number" placeholder="Giá"
              value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} />
          </div>
          <div className="col-md-3">
            <input className="form-control" type="number" placeholder="Tồn kho"
              value={form.stock} onChange={e => setForm({ ...form, stock: e.target.value })} />
          </div>
          <div className="col-md-2">
            <button className="btn btn-primary w-100" onClick={handleSubmit}>
              {editId ? "Cập nhật" : "Thêm mới"}
            </button>
          </div>
        </div>
      </div>

      <table className="table table-bordered table-hover">
        <thead className="table-light">
          <tr>
            <th>ID</th><th>Tên</th><th>Giá</th><th>Tồn kho</th><th>Thao tác</th>
          </tr>
        </thead>
        <tbody>
          {products.map(p => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.name}</td>
              <td>{p.price.toLocaleString("vi-VN")}đ</td>
              <td>{p.stock}</td>
              <td>
                <button className="btn btn-sm btn-warning me-2" onClick={() => handleEdit(p)}>Sửa</button>
                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(p.id)}>Xóa</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}