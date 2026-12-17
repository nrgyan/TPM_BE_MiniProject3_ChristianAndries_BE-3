const multer = require("multer");
const upload = require("../config/multer");
const { gagal } = require("../utils/response");

const uploadFoto = (req, res, next) => {
  upload.single("foto")(req, res, (err) => {
    if (!err) return next();

    if (err.code === "LIMIT_FILE_SIZE") {
      return gagal(res, 400, "Ukuran foto maksimal 2 MB");
    }
    if (err.code === "TIPE_FILE") {
      return gagal(res, 400, "Foto harus berformat JPG, PNG, atau WEBP");
    }
    if (err instanceof multer.MulterError) {
      return gagal(res, 400, "Upload gagal, pastikan file dikirim lewat field foto");
    }
    next(err);
  });
};

module.exports = uploadFoto;
