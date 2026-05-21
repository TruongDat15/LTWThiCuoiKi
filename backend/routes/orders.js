const express = require("express");
const router = express.Router();
const db = require("../db");

router.get("/", async (req, res) => {
  const [rows] = await db.query(`
    SELECT Orders.*, Customers.name AS customer_name
    FROM Orders
    JOIN Customers ON Orders.customer_id = Customers.id
    ORDER BY Orders.order_date DESC
  `);
  res.json(rows);
});

router.get("/:id", async (req, res) => {
  const [orders] = await db.query(`
    SELECT Orders.*, Customers.name AS customer_name
    FROM Orders
    JOIN Customers ON Orders.customer_id = Customers.id
    WHERE Orders.id = ?
  `, [req.params.id]);

  if (!orders[0]) return res.status(404).json({ error: "Không tìm thấy" });

  const [items] = await db.query(`
    SELECT OrderItems.*, Products.name AS product_name
    FROM OrderItems
    JOIN Products ON OrderItems.product_id = Products.id
    WHERE OrderItems.order_id = ?
  `, [req.params.id]);

  res.json({ ...orders[0], items });
});

router.post("/", async (req, res) => {
  const { customer_id, items } = req.body;
  const total_amount = items.reduce((sum, i) => sum + i.quantity * i.price, 0);

  // Lấy một connection riêng để dùng transaction
  const conn = await db.getConnection();
  try {
    await conn.beginTransaction();

    const [result] = await conn.query(
      "INSERT INTO Orders (customer_id, total_amount) VALUES (?, ?)",
      [customer_id, total_amount]
    );
    const order_id = result.insertId;

    for (const item of items) {
      await conn.query(
        "INSERT INTO OrderItems (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)",
        [order_id, item.product_id, item.quantity, item.price]
      );
    }

    await conn.commit();
    res.status(201).json({ id: order_id, customer_id, total_amount });
  } catch (err) {
    await conn.rollback();
    res.status(500).json({ error: "Lỗi tạo đơn hàng", detail: err.message });
  } finally {
    conn.release(); // trả connection về pool
  }
});

router.put("/:id", async (req, res) => {
  const { status, payment_status } = req.body;
  await db.query(
    "UPDATE Orders SET status=?, payment_status=? WHERE id=?",
    [status, payment_status, req.params.id]
  );
  res.json({ message: "Cập nhật thành công" });
});

router.delete("/:id", async (req, res) => {
  await db.query("DELETE FROM OrderItems WHERE order_id = ?", [req.params.id]);
  await db.query("DELETE FROM Orders WHERE id = ?", [req.params.id]);
  res.json({ message: "Xóa thành công" });
});

module.exports = router;