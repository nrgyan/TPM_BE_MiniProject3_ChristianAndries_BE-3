const nodemailer = require("nodemailer");
const config = require("./app.config");

const transporter = nodemailer.createTransport({
  host: config.mail.host,
  port: config.mail.port,
  auth: {
    user: config.mail.user,
    pass: config.mail.pass,
  },
  connectionTimeout: 10000,
});

const kirimEmailSelamatDatang = async (user) => {
  if (!config.mail.user || !config.mail.pass) {
    console.log("Email selamat datang tidak dikirim karena MAIL_USER atau MAIL_PASS belum diisi");
    return;
  }

  try {
    await transporter.sendMail({
      from: config.mail.from,
      to: user.email,
      subject: "Selamat datang di Kebun Kecilku",
      text: `Halo ${user.nama}, akunmu di Kebun Kecilku sudah aktif. Sekarang kamu bisa login dan mulai mencatat tanaman pot yang kamu rawat.`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 480px; padding: 24px; border-radius: 12px; background: #f1f8ee;">
          <h2 style="color: #2f6b3a; margin-top: 0;">Halo ${user.nama} 🌱</h2>
          <p>Akunmu di <b>Kebun Kecilku</b> sudah aktif.</p>
          <p>Sekarang kamu bisa login dan mulai mencatat tanaman pot yang kamu rawat, lengkap dengan fotonya.</p>
          <p style="color: #6b7b6e; font-size: 13px;">Selamat berkebun!</p>
        </div>
      `,
    });
    console.log(`Email selamat datang terkirim ke ${user.email}`);
  } catch (err) {
    console.log("Gagal mengirim email selamat datang:", err.message);
  }
};

module.exports = { kirimEmailSelamatDatang };
