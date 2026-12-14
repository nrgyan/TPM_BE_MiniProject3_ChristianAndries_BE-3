const express = require("express");
const jenisRoutes = require("./jenisRoutes");
const tanamanRoutes = require("./tanamanRoutes");

const router = express.Router();

router.use("/jenis", jenisRoutes);
router.use("/tanaman", tanamanRoutes);

module.exports = router;
