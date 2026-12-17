const multer = require("multer");
const path = require("path");
const fs = require("fs");

const folderUpload = path.join(__dirname, "../../uploads");
fs.mkdirSync(folderUpload, { recursive: true });

const tipeDiizinkan = ["image/jpeg", "image/png", "image/webp"];
const ekstensiDiizinkan = [".jpg", ".jpeg", ".png", ".webp"];

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, folderUpload);
  },
  filename: (req, file, cb) => {
    const ekstensi = path.extname(file.originalname).toLowerCase();
    const acak = Math.round(Math.random() * 1e6);
    cb(null, `tanaman-${Date.now()}-${acak}${ekstensi}`);
  },
});

const fileFilter = (req, file, cb) => {
  const ekstensi = path.extname(file.originalname).toLowerCase();
  if (tipeDiizinkan.includes(file.mimetype) && ekstensiDiizinkan.includes(ekstensi)) {
    return cb(null, true);
  }
  const err = new Error("Tipe file tidak diizinkan");
  err.code = "TIPE_FILE";
  cb(err);
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 2 * 1024 * 1024 },
});

module.exports = upload;
