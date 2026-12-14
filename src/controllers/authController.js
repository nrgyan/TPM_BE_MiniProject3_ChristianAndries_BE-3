const bcrypt = require("bcrypt");
const prisma = require("../utils/prismaClient");
const { sukses, gagal } = require("../utils/response");

const register = async (req, res, next) => {
  try {
    const nama = req.body.nama.trim();
    const email = req.body.email.trim();

    const sudahAda = await prisma.user.findUnique({ where: { email } });
    if (sudahAda) {
      return gagal(res, 409, "Email sudah terdaftar");
    }

    const passwordHash = await bcrypt.hash(req.body.password, 10);
    const user = await prisma.user.create({
      data: { nama, email, password: passwordHash },
      select: { id: true, nama: true, email: true, createdAt: true },
    });

    sukses(res, 201, "Registrasi berhasil, silakan login", user);
  } catch (err) {
    next(err);
  }
};

module.exports = { register };
