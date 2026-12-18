const express = require("express");
const tanamanController = require("../controllers/tanamanController");
const { cekId, validasiTanaman } = require("../middlewares/validator");
const { cekToken, cekPemilik } = require("../middlewares/authMiddleware");
const uploadFoto = require("../middlewares/upload");

const router = express.Router();

router.get("/", tanamanController.ambilSemua);
router.get("/:id", cekId, tanamanController.ambilSatu);
router.post("/", cekToken, uploadFoto, validasiTanaman, tanamanController.tambah);
router.put("/:id", cekToken, cekId, cekPemilik, uploadFoto, validasiTanaman, tanamanController.ubah);
router.delete("/:id", cekToken, cekId, cekPemilik, tanamanController.hapus);

module.exports = router;
