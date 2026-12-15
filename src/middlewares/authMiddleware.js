const jwt = require("jsonwebtoken");
const prisma = require("../utils/prismaClient");
const config = require("../config/app.config");
const { gagal } = require("../utils/response");

const cekToken = async (req, res, next) => {
  const header = req.headers.authorization;
  if (!header) {
    return gagal(res, 401, "Token tidak ada, silakan login dulu");
  }

  const [tipe, token] = header.split(" ");
  if (tipe !== "Bearer" || !token) {
    return gagal(res, 401, "Format token salah, gunakan Bearer <token>");
  }

  let isiToken;
  try {
    isiToken = jwt.verify(token, config.jwtSecret);
  } catch (err) {
    if (err.name === "TokenExpiredError") {
      return gagal(res, 401, "Token sudah kedaluwarsa, silakan login lagi");
    }
    return gagal(res, 401, "Token tidak valid");
  }

  try {
    const user = await prisma.user.findUnique({
      where: { id: isiToken.id },
      select: { id: true, nama: true, email: true },
    });
    if (!user) {
      return gagal(res, 401, "User pemilik token sudah tidak ada");
    }
    req.user = user;
    next();
  } catch (err) {
    next(err);
  }
};

module.exports = { cekToken };
