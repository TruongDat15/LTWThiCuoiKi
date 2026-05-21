// backend/server.js
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Gắn các route
app.use("/api/customers", require("./routes/customers"));
app.use("/api/products",  require("./routes/products"));
app.use("/api/orders",    require("./routes/orders"));

const PORT = 5000;
app.listen(PORT, () => console.log(`Server đang chạy tại http://localhost:${PORT}`));