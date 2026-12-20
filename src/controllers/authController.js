const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const prisma = require("../utils/prismaClient");
const config = require("../config/app.config");
const { kirimEmailSelamatDatang } = require("../config/mailer");
const { sukses, gagal } = require("../utils/response");

const register = async (req, res, next) => {
  try {
    const nama = req.body.nama.trim();
    const email = req.body.email.trim().toLowerCase();

    const sudahAda = await prisma.user.findUnique({ where: { email } });
    if (sudahAda) {
      return gagal(res, 409, "Email sudah terdaftar");
    }

    const passwordHash = await bcrypt.hash(req.body.password, 10);
    const user = await prisma.user.create({
      data: { nama, email, password: passwordHash },
      select: { id: true, nama: true, email: true, createdAt: true },
    });

    kirimEmailSelamatDatang(user);

    sukses(res, 201, "Registrasi berhasil, silakan login", user);
  } catch (err) {
    next(err);
  }
};

const login = async (req, res, next) => {
  try {
    const email = req.body.email.trim().toLowerCase();
    const user = await prisma.user.findUnique({ where: { email } });

    const passwordBenar = user && (await bcrypt.compare(req.body.password, user.password));
    if (!passwordBenar) {
      return gagal(res, 401, "Email atau password salah");
    }

    const token = jwt.sign({ id: user.id, email: user.email }, config.jwtSecret, {
      expiresIn: config.jwtExpiresIn,
    });

    sukses(res, 200, "Login berhasil", {
      token,
      user: { id: user.id, nama: user.nama, email: user.email },
    });
  } catch (err) {
    next(err);
  }
};

const profil = async (req, res, next) => {
  try {
    const jumlahTanaman = await prisma.tanaman.count({ where: { userId: req.user.id } });
    sukses(res, 200, "Berhasil mengambil profil", { ...req.user, jumlahTanaman });
  } catch (err) {
    next(err);
  }
};

module.exports = { register, login, profil };
