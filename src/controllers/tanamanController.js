const prisma = require("../utils/prismaClient");
const { sukses, gagal } = require("../utils/response");
const { hapusFile } = require("../utils/file");

const relasi = {
  jenis: true,
  user: { select: { id: true, nama: true } },
};

const lokasiFoto = (file) => (file ? `uploads/${file.filename}` : null);

const ambilSemua = async (req, res, next) => {
  try {
    const data = await prisma.tanaman.findMany({
      include: relasi,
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
      include: relasi,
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
  const fotoBaru = lokasiFoto(req.file);
  try {
    const { nama, jumlah, jenisId } = req.body;
    const data = await prisma.tanaman.create({
      data: {
        nama: nama.trim(),
        jumlah: Number(jumlah),
        jenisId: Number(jenisId),
        userId: req.user.id,
        foto: fotoBaru,
      },
      include: relasi,
    });
    sukses(res, 201, "Tanaman berhasil ditambahkan", data);
  } catch (err) {
    // simpan ke database gagal, foto yang terlanjur diupload ikut dihapus
    await hapusFile(fotoBaru);
    next(err);
  }
};

const ubah = async (req, res, next) => {
  const fotoBaru = lokasiFoto(req.file);
  const fotoLama = req.tanaman.foto;
  try {
    const { nama, jumlah, jenisId } = req.body;
    const dataBaru = {
      nama: nama.trim(),
      jumlah: Number(jumlah),
      jenisId: Number(jenisId),
    };
    if (fotoBaru) {
      dataBaru.foto = fotoBaru;
    }

    const data = await prisma.tanaman.update({
      where: { id: req.tanaman.id },
      data: dataBaru,
      include: relasi,
    });

    // foto lama dibersihkan setelah data baru berhasil disimpan
    if (fotoBaru && fotoLama) {
      await hapusFile(fotoLama);
    }
    sukses(res, 200, "Tanaman berhasil diubah", data);
  } catch (err) {
    await hapusFile(fotoBaru);
    next(err);
  }
};

const hapus = async (req, res, next) => {
  try {
    await prisma.tanaman.delete({ where: { id: req.tanaman.id } });
    await hapusFile(req.tanaman.foto);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};

module.exports = { ambilSemua, ambilSatu, tambah, ubah, hapus };
