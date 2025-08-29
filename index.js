const express = require("express");
const bodyParser = require("body-parser");

const app = express();
const PORT = 3000;

// Middleware đọc dữ liệu JSON
app.use(bodyParser.json());

// Test route
app.get("/", (req, res) => {
  res.send("Hello World từ Chatbot Zalo!");
});

// Server lắng nghe cổng 3000
app.listen(PORT, () => {
  console.log(`Server đang chạy tại cổng ${PORT}`);
});