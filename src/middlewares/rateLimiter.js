const { rateLimit } = require("express-rate-limit");
const { gagal } = require("../utils/response");

const batasLogin = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  skipSuccessfulRequests: true,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  handler: (req, res) => {
    gagal(res, 429, "Terlalu banyak percobaan login yang gagal, coba lagi 15 menit lagi");
  },
});

const batasRegister = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  handler: (req, res) => {
    gagal(res, 429, "Terlalu banyak pendaftaran dari perangkat ini, coba lagi nanti");
  },
});

module.exports = { batasLogin, batasRegister };
