const jwt = require("jsonwebtoken");
const config = require("../config/app.config");
const { gagal } = require("../utils/response");

const cekToken = (req, res, next) => {
  const header = req.headers.authorization;
  if (!header || !header.startsWith("Bearer ")) {
    return gagal(res, 401, "Silakan login dulu");
  }

  try {
    const isiToken = jwt.verify(header.split(" ")[1], config.jwtSecret);
    req.user = { id: isiToken.id, email: isiToken.email };
    next();
  } catch (err) {
    return gagal(res, 401, "Token tidak valid");
  }
};

module.exports = { cekToken };
