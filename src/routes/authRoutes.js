const express = require("express");
const authController = require("../controllers/authController");
const { validasiRegister, validasiLogin } = require("../middlewares/validator");
const { cekToken } = require("../middlewares/authMiddleware");

const router = express.Router();

router.post("/register", validasiRegister, authController.register);
router.post("/login", validasiLogin, authController.login);
router.get("/profil", cekToken, authController.profil);

module.exports = router;
