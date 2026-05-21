// backend/db.js
const mysql = require("mysql2");

const db = mysql.createPool({
  host: "localhost",
  user: "root",       // ← đổi theo máy bạn
  password: "",       // ← đổi theo máy bạn
  database: "order_management",
  waitForConnections: true,
});

module.exports = db.promise(); // dùng promise() để viết async/await