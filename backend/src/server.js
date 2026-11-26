import "dotenv/config";
import { app } from "./app.js";
import { conectarBD } from "./config/db.js";

const { PORT = 3000, MONGODB_URI, MONGODB_DB = "stockmaster_db", JWT_SECRET } = process.env;

if (!MONGODB_URI || !JWT_SECRET) {
  console.error("Faltan MONGODB_URI o JWT_SECRET. Revisa el archivo backend/.env");
  process.exit(1);
}

try {
  await conectarBD(MONGODB_URI, MONGODB_DB);
  app.listen(PORT, () => console.log(`API de StockMaster en http://localhost:${PORT}`));
} catch (error) {
  console.error("No fue posible conectar con MongoDB:", error.message);
  process.exit(1);
}
