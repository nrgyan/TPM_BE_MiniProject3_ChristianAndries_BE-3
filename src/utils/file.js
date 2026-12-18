const fs = require("fs/promises");
const path = require("path");

const folderUtama = path.join(__dirname, "../..");

const hapusFile = async (lokasi) => {
  if (!lokasi) return;
  try {
    await fs.unlink(path.join(folderUtama, lokasi));
  } catch (err) {
    if (err.code !== "ENOENT") {
      console.log("Gagal menghapus file:", err.message);
    }
  }
};

module.exports = { hapusFile };
