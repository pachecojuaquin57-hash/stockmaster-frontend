import { peticion } from "./api";

export const iniciarSesion = (datos) => peticion("/auth/login", { method: "POST", body: datos });
export const registrarUsuario = (datos) => peticion("/auth/registro", { method: "POST", body: datos });
