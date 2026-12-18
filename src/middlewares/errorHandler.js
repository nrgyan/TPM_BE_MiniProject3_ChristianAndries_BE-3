const { gagal } = require("../utils/response");
const { hapusFile } = require("../utils/file");

const errorHandler = (err, req, res, next) => {
  console.log(err.message);

  if (req.file) {
    hapusFile(`uploads/${req.file.filename}`);
  }

  if (err.type === "entity.parse.failed") {
    return gagal(res, 400, "Format JSON tidak valid");
  }
  if (err.code === "P2025") {
    return gagal(res, 404, "Data tidak ditemukan");
  }
  if (err.code === "P2002") {
    return gagal(res, 400, "Data dengan nama ini sudah ada");
  }
  if (err.code === "P2003") {
    return gagal(res, 400, "Jenis tanaman tidak ditemukan");
  }

  return gagal(res, 500, "Terjadi kesalahan di server");
};

module.exports = errorHandler;
