const { gagal } = require("../utils/response");
const { hapusFile } = require("../utils/file");

const formatEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const teksKosong = (nilai) => typeof nilai !== "string" || nilai.trim() === "";

const bukanAngkaBulat = (nilai) => {
  if (typeof nilai === "boolean" || nilai === null || nilai === "") return true;
  return !Number.isInteger(Number(nilai));
};

const tolakDanHapusFoto = async (req, res, pesan) => {
  if (req.file) {
    await hapusFile(`uploads/${req.file.filename}`);
  }
  return gagal(res, 400, pesan);
};

const cekId = (req, res, next) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) {
    return gagal(res, 400, "ID harus berupa angka");
  }
  next();
};

const validasiRegister = (req, res, next) => {
  const { nama, email, password } = req.body || {};
  if (teksKosong(nama)) {
    return gagal(res, 400, "Nama harus diisi");
  }
  if (teksKosong(email) || !formatEmail.test(email.trim())) {
    return gagal(res, 400, "Format email tidak valid");
  }
  if (typeof password !== "string" || password.length < 6) {
    return gagal(res, 400, "Password minimal 6 karakter");
  }
  next();
};

const validasiLogin = (req, res, next) => {
  const { email, password } = req.body || {};
  if (teksKosong(email) || typeof password !== "string" || password === "") {
    return gagal(res, 400, "Email dan password harus diisi");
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
    return tolakDanHapusFoto(req, res, "Nama tanaman harus diisi");
  }
  if (bukanAngkaBulat(jenisId)) {
    return tolakDanHapusFoto(req, res, "Jenis tanaman harus dipilih");
  }
  if (bukanAngkaBulat(jumlah) || Number(jumlah) < 1) {
    return tolakDanHapusFoto(req, res, "Jumlah pot minimal 1");
  }
  if (Number(jumlah) > 20) {
    return tolakDanHapusFoto(req, res, "Jumlah pot maksimal 20");
  }
  next();
};

module.exports = { cekId, validasiRegister, validasiLogin, validasiJenis, validasiTanaman };
