const prisma = require("../utils/prismaClient");
const { sukses, gagal } = require("../utils/response");

const ambilSemua = async (req, res, next) => {
  try {
    const data = await prisma.jenis.findMany({
      include: { tanaman: true },
      orderBy: { id: "asc" },
    });
    sukses(res, 200, "Berhasil mengambil data jenis", data);
  } catch (err) {
    next(err);
  }
};

const ambilSatu = async (req, res, next) => {
  try {
    const data = await prisma.jenis.findUnique({
      where: { id: Number(req.params.id) },
      include: { tanaman: true },
    });
    if (!data) {
      return gagal(res, 404, "Jenis tidak ditemukan");
    }
    sukses(res, 200, "Berhasil mengambil detail jenis", data);
  } catch (err) {
    next(err);
  }
};

const tambah = async (req, res, next) => {
  try {
    const data = await prisma.jenis.create({
      data: { nama: req.body.nama.trim() },
    });
    sukses(res, 201, "Jenis berhasil ditambahkan", data);
  } catch (err) {
    next(err);
  }
};

const ubah = async (req, res, next) => {
  try {
    const data = await prisma.jenis.update({
      where: { id: Number(req.params.id) },
      data: { nama: req.body.nama.trim() },
    });
    sukses(res, 200, "Jenis berhasil diubah", data);
  } catch (err) {
    next(err);
  }
};

const hapus = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const jumlahTanaman = await prisma.tanaman.count({ where: { jenisId: id } });
    if (jumlahTanaman > 0) {
      return gagal(res, 400, "Jenis ini masih dipakai oleh tanaman, hapus tanamannya dulu");
    }
    await prisma.jenis.delete({ where: { id } });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};

module.exports = { ambilSemua, ambilSatu, tambah, ubah, hapus };
