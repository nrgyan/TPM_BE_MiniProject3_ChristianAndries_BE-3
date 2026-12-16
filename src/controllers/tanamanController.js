const prisma = require("../utils/prismaClient");
const { sukses, gagal } = require("../utils/response");

const ambilSemua = async (req, res, next) => {
  try {
    const data = await prisma.tanaman.findMany({
      include: { jenis: true },
      orderBy: { id: "asc" },
    });
    sukses(res, 200, "Berhasil mengambil data tanaman", data);
  } catch (err) {
    next(err);
  }
};

const ambilSatu = async (req, res, next) => {
  try {
    const data = await prisma.tanaman.findUnique({
      where: { id: Number(req.params.id) },
      include: { jenis: true },
    });
    if (!data) {
      return gagal(res, 404, "Tanaman tidak ditemukan");
    }
    sukses(res, 200, "Berhasil mengambil detail tanaman", data);
  } catch (err) {
    next(err);
  }
};

const tambah = async (req, res, next) => {
  try {
    const { nama, jumlah, jenisId } = req.body;
    const data = await prisma.tanaman.create({
      data: {
        nama: nama.trim(),
        jumlah,
        jenisId,
        userId: req.user.id,
      },
      include: { jenis: true },
    });
    sukses(res, 201, "Tanaman berhasil ditambahkan", data);
  } catch (err) {
    next(err);
  }
};

const ubah = async (req, res, next) => {
  try {
    const { nama, jumlah, jenisId } = req.body;
    const data = await prisma.tanaman.update({
      where: { id: Number(req.params.id) },
      data: {
        nama: nama.trim(),
        jumlah,
        jenisId,
      },
      include: { jenis: true },
    });
    sukses(res, 200, "Tanaman berhasil diubah", data);
  } catch (err) {
    next(err);
  }
};

const hapus = async (req, res, next) => {
  try {
    await prisma.tanaman.delete({ where: { id: Number(req.params.id) } });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};

module.exports = { ambilSemua, ambilSatu, tambah, ubah, hapus };
