import jwt from "jsonwebtoken";

// Protege las rutas: exige el encabezado "Authorization: Bearer <token>"
export function verificarToken(req, res, next) {
  const [tipo, token] = (req.headers.authorization ?? "").split(" ");

  if (tipo !== "Bearer" || !token) {
    return res.status(401).json({ mensaje: "Debes iniciar sesión" });
  }
  try {
    req.usuario = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ mensaje: "La sesión no es válida o ya expiró" });
  }
}
