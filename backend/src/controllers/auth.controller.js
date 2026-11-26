import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { Usuario } from "../models/Usuario.js";

const esTexto = (valor) => typeof valor === "string" && valor.trim() !== "";

function crearSesion(usuario) {
  const datos = { id: usuario._id.toString(), nombre: usuario.nombre, correo: usuario.correo };
  const token = jwt.sign(datos, process.env.JWT_SECRET, { expiresIn: "2h" });
  return { token, usuario: datos };
}

export async function registrar(req, res) {
  const { nombre, correo, password } = req.body ?? {};

  if (!esTexto(nombre) || !esTexto(correo) || !esTexto(password)) {
    return res.status(400).json({ mensaje: "Nombre, correo y contraseña son obligatorios" });
  }
  if (password.length < 8) {
    return res.status(400).json({ mensaje: "La contraseña debe tener mínimo 8 caracteres" });
  }
  if (await Usuario.findOne({ correo: correo.trim().toLowerCase() })) {
    return res.status(409).json({ mensaje: "Ya existe un usuario con ese correo" });
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const usuario = await Usuario.create({ nombre, correo, passwordHash });
  res.status(201).json(crearSesion(usuario));
}

export async function iniciarSesion(req, res) {
  const { correo, password } = req.body ?? {};

  if (!esTexto(correo) || !esTexto(password)) {
    return res.status(400).json({ mensaje: "Correo y contraseña son obligatorios" });
  }

  const usuario = await Usuario.findOne({ correo: correo.trim().toLowerCase() });
  const claveCorrecta = usuario && (await bcrypt.compare(password, usuario.passwordHash));

  // Mismo mensaje en ambos casos para no revelar qué correos existen
  if (!claveCorrecta) {
    return res.status(401).json({ mensaje: "Correo o contraseña incorrectos" });
  }
  res.json(crearSesion(usuario));
}
