import { Producto } from "../models/Producto.js";

// Solo se aceptan estos campos desde el cliente
const leerDatos = ({ nombre, categoria, cantidad, precio } = {}) => ({
  nombre,
  categoria,
  cantidad,
  precio,
});

const noEncontrado = (res) => res.status(404).json({ mensaje: "Producto no encontrado" });

export async function listar(_req, res) {
  const productos = await Producto.find().sort({ createdAt: 1 });
  res.json(productos);
}

export async function obtener(req, res) {
  const producto = await Producto.findById(req.params.id);
  if (!producto) return noEncontrado(res);
  res.json(producto);
}

export async function crear(req, res) {
  const producto = await Producto.create(leerDatos(req.body));
  res.status(201).json(producto);
}

export async function actualizar(req, res) {
  const producto = await Producto.findById(req.params.id);
  if (!producto) return noEncontrado(res);
  producto.set(leerDatos(req.body));
  await producto.save(); // aplica las validaciones del modelo
  res.json(producto);
}

export async function eliminar(req, res) {
  const producto = await Producto.findByIdAndDelete(req.params.id);
  if (!producto) return noEncontrado(res);
  res.status(204).end();
}
