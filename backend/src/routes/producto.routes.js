import { Router } from "express";
import { listar, obtener, crear, actualizar, eliminar } from "../controllers/producto.controller.js";
import { verificarToken } from "../middleware/auth.js";

const router = Router();

router.use(verificarToken); // todas las rutas de productos requieren sesión

router.get("/", listar);
router.get("/:id", obtener);
router.post("/", crear);
router.put("/:id", actualizar);
router.delete("/:id", eliminar);

export default router;
