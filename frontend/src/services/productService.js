import { peticion } from "./api";

export const obtenerProductos = () => peticion("/productos");
export const crearProducto = (producto) => peticion("/productos", { method: "POST", body: producto });
export const actualizarProducto = (id, producto) =>
  peticion(`/productos/${id}`, { method: "PUT", body: producto });
export const eliminarProducto = (id) => peticion(`/productos/${id}`, { method: "DELETE" });
