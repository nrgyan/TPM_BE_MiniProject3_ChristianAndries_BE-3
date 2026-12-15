const express = require("express");
const authController = require("../controllers/authController");
const { validasiRegister, validasiLogin } = require("../middlewares/validator");

const router = express.Router();

router.post("/register", validasiRegister, authController.register);
router.post("/login", validasiLogin, authController.login);

module.exports = router;
