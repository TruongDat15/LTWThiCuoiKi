const express = require("express");
const router = express.Router();
const db = require("../db");

router.get("/", async (req, res) => {
  const [rows] = await db.query("SELECT * FROM Customers");
  res.json(rows);
});

router.get("/:id", async (req, res) => {
  const [rows] = await db.query("SELECT * FROM Customers WHERE id = ?", [req.params.id]);
  if (!rows[0]) return res.status(404).json({ error: "Không tìm thấy" });
  res.json(rows[0]);
});

router.post("/", async (req, res) => {
  const { name, phone, address } = req.body;
  const [result] = await db.query(
    "INSERT INTO Customers (name, phone, address) VALUES (?, ?, ?)",
    [name, phone, address]
  );
  res.status(201).json({ id: result.insertId, name, phone, address });
});

router.put("/:id", async (req, res) => {
  const { name, phone, address } = req.body;
  await db.query(
    "UPDATE Customers SET name=?, phone=?, address=? WHERE id=?",
    [name, phone, address, req.params.id]
  );
  res.json({ message: "Cập nhật thành công" });
});

router.delete("/:id", async (req, res) => {
  await db.query("DELETE FROM Customers WHERE id = ?", [req.params.id]);
  res.json({ message: "Xóa thành công" });
});

module.exports = router;