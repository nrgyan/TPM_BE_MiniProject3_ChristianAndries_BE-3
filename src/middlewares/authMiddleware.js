const jwt = require("jsonwebtoken");
const config = require("../config/app.config");
const { gagal } = require("../utils/response");

const cekToken = (req, res, next) => {
  const header = req.headers.authorization;
  if (!header) {
    return gagal(res, 401, "Token tidak ada, silakan login dulu");
  }

  const [tipe, token] = header.split(" ");
  if (tipe !== "Bearer" || !token) {
    return gagal(res, 401, "Format token salah, gunakan Bearer <token>");
  }

  try {
    const isiToken = jwt.verify(token, config.jwtSecret);
    req.user = { id: isiToken.id, email: isiToken.email };
    next();
  } catch (err) {
    if (err.name === "TokenExpiredError") {
      return gagal(res, 401, "Token sudah kedaluwarsa, silakan login lagi");
    }
    return gagal(res, 401, "Token tidak valid");
  }
};

module.exports = { cekToken };
