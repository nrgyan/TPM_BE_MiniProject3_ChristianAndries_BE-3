const express = require("express");
const authController = require("../controllers/authController");
const { validasiRegister, validasiLogin } = require("../middlewares/validator");
const { batasLogin, batasRegister } = require("../middlewares/rateLimiter");
const { cekToken } = require("../middlewares/authMiddleware");

const router = express.Router();

router.post("/register", batasRegister, validasiRegister, authController.register);
router.post("/login", batasLogin, validasiLogin, authController.login);
router.get("/profil", cekToken, authController.profil);

module.exports = router;
