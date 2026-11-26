import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes.js";
import productoRoutes from "./routes/producto.routes.js";
import { manejarErrores } from "./middleware/errores.js";

export const app = express();

app.use(cors({ origin: process.env.FRONTEND_URL || "http://localhost:5173" }));
app.use(express.json());

// Registro en consola de cada petición (sirve como evidencia de la integración)
app.use((req, res, next) => {
  res.on("finish", () => {
    if (process.env.NODE_ENV !== "test") {
      console.log(`${req.method} ${req.originalUrl} -> ${res.statusCode}`);
    }
  });
  next();
});

app.get("/api/salud", (_req, res) => res.json({ estado: "ok" }));
app.use("/api/auth", authRoutes);
app.use("/api/productos", productoRoutes);
app.use((_req, res) => res.status(404).json({ mensaje: "Ruta no encontrada" }));
app.use(manejarErrores);
