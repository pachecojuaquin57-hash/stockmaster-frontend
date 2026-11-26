const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api";
const CLAVE_SESION = "stockmaster_sesion";

export const leerSesion = () => {
  try {
    return JSON.parse(sessionStorage.getItem(CLAVE_SESION));
  } catch {
    return null;
  }
};
export const guardarSesion = (sesion) => sessionStorage.setItem(CLAVE_SESION, JSON.stringify(sesion));
export const borrarSesion = () => sessionStorage.removeItem(CLAVE_SESION);

// Función única para llamar a la API REST
export async function peticion(ruta, { method = "GET", body } = {}) {
  const sesion = leerSesion();
  const headers = { "Content-Type": "application/json" };
  if (sesion?.token) headers.Authorization = `Bearer ${sesion.token}`;

  let respuesta;
  try {
    respuesta = await fetch(`${API_URL}${ruta}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new Error("No hay conexión con el servidor. Verifica que el backend esté encendido.");
  }

  const datos = respuesta.status === 204 ? null : await respuesta.json().catch(() => null);

  if (!respuesta.ok) {
    const error = new Error(datos?.mensaje || "Error en la petición");
    error.status = respuesta.status;
    throw error;
  }
  return datos;
}
