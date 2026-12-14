const sukses = (res, status, pesan, data) => {
  return res.status(status).json({ status: "sukses", pesan, data });
};

const gagal = (res, status, pesan) => {
  return res.status(status).json({ status: "gagal", pesan });
};

module.exports = { sukses, gagal };
