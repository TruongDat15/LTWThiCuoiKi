const express = require("express");
const router = express.Router();
const db = require("../db");

router.get("/", async (req, res) => {
  const [rows] = await db.query("SELECT * FROM Products");
  res.json(rows);
});

router.get("/:id", async (req, res) => {
  const [rows] = await db.query("SELECT * FROM Products WHERE id = ?", [req.params.id]);
  if (!rows[0]) return res.status(404).json({ error: "Không tìm thấy" });
  res.json(rows[0]);
});

router.post("/", async (req, res) => {
  const { name, price, stock } = req.body;
  const [result] = await db.query(
    "INSERT INTO Products (name, price, stock) VALUES (?, ?, ?)",
    [name, price, stock]
  );
  res.status(201).json({ id: result.insertId, name, price, stock });
});

router.put("/:id", async (req, res) => {
  const { name, price, stock } = req.body;
  await db.query(
    "UPDATE Products SET name=?, price=?, stock=? WHERE id=?",
    [name, price, stock, req.params.id]
  );
  res.json({ message: "Cập nhật thành công" });
});

router.delete("/:id", async (req, res) => {
  await db.query("DELETE FROM Products WHERE id = ?", [req.params.id]);
  res.json({ message: "Xóa thành công" });
});

module.exports = router;