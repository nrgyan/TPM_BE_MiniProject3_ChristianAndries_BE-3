const express = require("express");
const jenisController = require("../controllers/jenisController");
const { cekId, validasiJenis } = require("../middlewares/validator");
const { cekToken } = require("../middlewares/authMiddleware");

const router = express.Router();

router.get("/", jenisController.ambilSemua);
router.get("/:id", cekId, jenisController.ambilSatu);
router.post("/", cekToken, validasiJenis, jenisController.tambah);
router.put("/:id", cekToken, cekId, validasiJenis, jenisController.ubah);
router.delete("/:id", cekToken, cekId, jenisController.hapus);

module.exports = router;
