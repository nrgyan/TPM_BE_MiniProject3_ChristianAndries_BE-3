const express = require("express");
const authRoutes = require("./authRoutes");
const jenisRoutes = require("./jenisRoutes");
const tanamanRoutes = require("./tanamanRoutes");

const router = express.Router();

router.use("/auth", authRoutes);
router.use("/jenis", jenisRoutes);
router.use("/tanaman", tanamanRoutes);

module.exports = router;
