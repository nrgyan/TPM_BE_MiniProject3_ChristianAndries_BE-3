const { gagal } = require("../utils/response");

const teksKosong = (nilai) => typeof nilai !== "string" || nilai.trim() === "";

const bukanAngkaBulat = (nilai) => typeof nilai !== "number" || !Number.isInteger(nilai);

const cekId = (req, res, next) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) {
    return gagal(res, 400, "ID harus berupa angka");
  }
  next();
};

const validasiJenis = (req, res, next) => {
  const { nama } = req.body || {};
  if (teksKosong(nama)) {
    return gagal(res, 400, "Nama jenis harus diisi");
  }
  next();
};

const validasiTanaman = (req, res, next) => {
  const { nama, jumlah, jenisId } = req.body || {};
  if (teksKosong(nama)) {
    return gagal(res, 400, "Nama tanaman harus diisi");
  }
  if (bukanAngkaBulat(jenisId)) {
    return gagal(res, 400, "Jenis tanaman harus dipilih");
  }
  if (bukanAngkaBulat(jumlah) || jumlah < 1) {
    return gagal(res, 400, "Jumlah pot minimal 1");
  }
  if (jumlah > 20) {
    return gagal(res, 400, "Jumlah pot maksimal 20");
  }
  next();
};

module.exports = { cekId, validasiJenis, validasiTanaman };
