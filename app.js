const express = require("express");
const path = require("path");
const cors = require("cors");
const routes = require("./src/routes");
const errorHandler = require("./src/middlewares/errorHandler");
const { gagal } = require("./src/utils/response");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.get("/", (req, res) => {
  res.json({ pesan: "Server Kebun Kecilku jalan" });
});

app.use("/api", routes);

app.use((req, res) => {
  gagal(res, 404, "Endpoint tidak ditemukan");
});

app.use(errorHandler);

module.exports = app;
