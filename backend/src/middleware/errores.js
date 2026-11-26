export function manejarErrores(error, _req, res, _next) {
  if (error.name === "ValidationError") {
    const mensaje = Object.values(error.errors)
      .map((e) => (e.name === "CastError" ? `El valor de "${e.path}" no es válido` : e.message))
      .join(". ");
    return res.status(400).json({ mensaje });
  }
  if (error.name === "CastError") {
    return res.status(400).json({ mensaje: "Identificador no válido" });
  }
  if (error.code === 11000) {
    return res.status(409).json({ mensaje: "El registro ya existe" });
  }
  if (error.type === "entity.parse.failed") {
    return res.status(400).json({ mensaje: "El cuerpo de la petición no es un JSON válido" });
  }
  console.error(error);
  res.status(500).json({ mensaje: "Error interno del servidor" });
}
