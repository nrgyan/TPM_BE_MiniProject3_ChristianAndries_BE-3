const app = require("./app");
const config = require("./src/config/app.config");

if (!config.jwtSecret) {
  console.log("JWT_SECRET belum diisi di file .env, server tidak dijalankan");
  process.exit(1);
}

app.listen(config.port, () => {
  console.log(`Server jalan di http://localhost:${config.port}`);
});
