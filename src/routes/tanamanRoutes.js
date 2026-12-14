const express = require("express");
const tanamanController = require("../controllers/tanamanController");
const { cekId, validasiTanaman } = require("../middlewares/validator");

const router = express.Router();

router.get("/", tanamanController.ambilSemua);
router.get("/:id", cekId, tanamanController.ambilSatu);
router.post("/", validasiTanaman, tanamanController.tambah);
router.put("/:id", cekId, validasiTanaman, tanamanController.ubah);
router.delete("/:id", cekId, tanamanController.hapus);

module.exports = router;
