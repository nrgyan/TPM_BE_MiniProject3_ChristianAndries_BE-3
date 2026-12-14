const app = require("./app");
const config = require("./src/config/app.config");

app.listen(config.port, () => {
  console.log(`Server jalan di http://localhost:${config.port}`);
});
