// backend/seed.js
const db = require("./db");

async function seed() {
  try {
    console.log("Bắt đầu thêm dữ liệu mẫu...");

    // Xóa data cũ (theo thứ tự để không lỗi foreign key)
    await db.query("DELETE FROM OrderItems");
    await db.query("DELETE FROM Orders");
    await db.query("DELETE FROM Products");
    await db.query("DELETE FROM Customers");

    // Reset auto increment
    await db.query("ALTER TABLE OrderItems AUTO_INCREMENT = 1");
    await db.query("ALTER TABLE Orders     AUTO_INCREMENT = 1");
    await db.query("ALTER TABLE Products   AUTO_INCREMENT = 1");
    await db.query("ALTER TABLE Customers  AUTO_INCREMENT = 1");

    // ── Khách hàng ──────────────────────────────────────────
    await db.query(`
      INSERT INTO Customers (name, phone, address) VALUES
        ('Nguyễn Văn An',   '0901111111', 'Hà Nội'),
        ('Trần Thị Bình',   '0902222222', 'TP. Hồ Chí Minh'),
        ('Lê Văn Cường',    '0903333333', 'Đà Nẵng'),
        ('Phạm Thị Dung',   '0904444444', 'Hải Phòng'),
        ('Hoàng Văn Em',    '0905555555', 'Cần Thơ')
    `);
    console.log("✓ Đã thêm 5 khách hàng");

    // ── Sản phẩm ────────────────────────────────────────────
    await db.query(`
      INSERT INTO Products (name, price, stock) VALUES
        ('Laptop Dell XPS 15',     25000000, 10),
        ('Chuột Logitech MX3',      1200000, 50),
        ('Bàn phím Keychron K2',    2500000, 30),
        ('Màn hình LG 27 inch',    8500000, 15),
        ('Tai nghe Sony WH-1000',   7000000, 20),
        ('USB-C Hub 7 cổng',         850000, 40),
        ('Webcam Logitech C920',    2200000, 25)
    `);
    console.log("✓ Đã thêm 7 sản phẩm");

    // ── Đơn hàng ────────────────────────────────────────────
    await db.query(`
      INSERT INTO Orders (customer_id, order_date, status, payment_status, total_amount) VALUES
        (1, '2025-05-01 09:00:00', 'done',       'paid',   26200000),
        (2, '2025-05-03 10:30:00', 'done',       'paid',    9700000),
        (3, '2025-05-05 14:00:00', 'processing', 'unpaid', 25000000),
        (4, '2025-05-07 08:45:00', 'pending',    'unpaid',  3350000),
        (1, '2025-05-09 16:00:00', 'cancelled',  'unpaid',  7000000),
        (5, '2025-05-10 11:00:00', 'done',       'paid',   10700000)
    `);
    console.log("✓ Đã thêm 6 đơn hàng");

    // ── Chi tiết đơn hàng ───────────────────────────────────
    await db.query(`
      INSERT INTO OrderItems (order_id, product_id, quantity, price) VALUES
        (1, 1, 1, 25000000),  -- Đơn 1: Laptop
        (1, 2, 1,  1200000),  -- Đơn 1: Chuột

        (2, 4, 1,  8500000),  -- Đơn 2: Màn hình
        (2, 6, 1,   850000),  -- Đơn 2: Hub
        (2, 2, 1,   350000),  -- Đơn 2: Chuột (giảm giá)

        (3, 1, 1, 25000000),  -- Đơn 3: Laptop

        (4, 3, 1,  2500000),  -- Đơn 4: Bàn phím
        (4, 6, 1,   850000),  -- Đơn 4: Hub

        (5, 5, 1,  7000000),  -- Đơn 5: Tai nghe (đã hủy)

        (6, 4, 1,  8500000),  -- Đơn 6: Màn hình
        (6, 7, 1,  2200000)   -- Đơn 6: Webcam
    `);
    console.log("✓ Đã thêm chi tiết cho 6 đơn hàng");

    console.log("\nSeed thành công!");
    process.exit(0);

  } catch (err) {
    console.error("Lỗi seed:", err.message);
    process.exit(1);
  }
}

seed();