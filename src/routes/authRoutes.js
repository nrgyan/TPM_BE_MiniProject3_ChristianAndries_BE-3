const express = require("express");
const authController = require("../controllers/authController");
const { validasiRegister } = require("../middlewares/validator");

const router = express.Router();

router.post("/register", validasiRegister, authController.register);

module.exports = router;
