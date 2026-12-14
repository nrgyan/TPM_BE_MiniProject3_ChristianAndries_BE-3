const express = require("express");
const jenisController = require("../controllers/jenisController");
const { cekId, validasiJenis } = require("../middlewares/validator");

const router = express.Router();

router.get("/", jenisController.ambilSemua);
router.get("/:id", cekId, jenisController.ambilSatu);
router.post("/", validasiJenis, jenisController.tambah);
router.put("/:id", cekId, validasiJenis, jenisController.ubah);
router.delete("/:id", cekId, jenisController.hapus);

module.exports = router;
