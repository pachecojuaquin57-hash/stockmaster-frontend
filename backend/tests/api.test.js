// Pruebas funcionales de la API contra MongoDB.
// Usan una base de datos aparte (stockmaster_test) para no tocar los datos reales.
import "dotenv/config";
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import mongoose from "mongoose";

process.env.NODE_ENV = "test";
process.env.JWT_SECRET ||= "secreto_solo_para_pruebas";

const { app } = await import("../src/app.js");
const { conectarBD } = await import("../src/config/db.js");
const { Usuario } = await import("../src/models/Usuario.js");
const { Producto } = await import("../src/models/Producto.js");

const BD_PRUEBAS = "stockmaster_test";
const credenciales = { correo: "pruebas@stockmaster.com", password: "ClaveSegura123" };
let servidor, base, token, idProducto;

async function pedir(metodo, ruta, { cuerpo, conToken = true } = {}) {
  const headers = { "Content-Type": "application/json" };
  if (conToken && token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(base + ruta, {
    method: metodo,
    headers,
    body: cuerpo ? JSON.stringify(cuerpo) : undefined,
  });
  return { status: res.status, datos: res.status === 204 ? null : await res.json() };
}

const limpiar = () => Promise.all([Usuario.deleteMany({}), Producto.deleteMany({})]);

before(async () => {
  assert.ok(process.env.MONGODB_URI, "Define MONGODB_URI en backend/.env");
  await conectarBD(process.env.MONGODB_URI, BD_PRUEBAS);
  await Usuario.init();
  await limpiar();
  await new Promise((listo) => (servidor = app.listen(0, listo)));
  base = `http://localhost:${servidor.address().port}/api`;
});

after(async () => {
  if (mongoose.connection.readyState === 1) await limpiar();
  servidor?.close();
  await mongoose.disconnect();
});

test("CP-01 Registro de usuario: responde 201 y guarda la contraseña cifrada", async () => {
  const r = await pedir("POST", "/auth/registro", { cuerpo: { nombre: "Pruebas", ...credenciales } });
  assert.equal(r.status, 201);
  const guardado = await Usuario.findOne({ correo: credenciales.correo });
  assert.ok(guardado);
  assert.notEqual(guardado.passwordHash, credenciales.password);
});

test("CP-02 Inicio de sesión correcto: responde 200 y entrega un token", async () => {
  const r = await pedir("POST", "/auth/login", { cuerpo: credenciales });
  assert.equal(r.status, 200);
  assert.ok(r.datos.token);
  token = r.datos.token;
});

test("CP-03 Inicio de sesión con clave errónea: responde 401", async () => {
  const r = await pedir("POST", "/auth/login", {
    cuerpo: { correo: credenciales.correo, password: "incorrecta123" },
  });
  assert.equal(r.status, 401);
  assert.equal(r.datos.token, undefined);
});

test("CP-04 Acceso a productos sin sesión: responde 401", async () => {
  const r = await pedir("GET", "/productos", { conToken: false });
  assert.equal(r.status, 401);
});

test("CP-05 Crear producto: responde 201 y queda en la colección", async () => {
  const r = await pedir("POST", "/productos", {
    cuerpo: { nombre: "Teclado USB", categoria: "Periféricos", cantidad: 15, precio: 45000 },
  });
  assert.equal(r.status, 201);
  idProducto = r.datos.id;
  assert.equal((await Producto.findById(idProducto)).nombre, "Teclado USB");
});

test("CP-06 Datos inválidos (nombre vacío y precio -1000): responde 400 y no guarda", async () => {
  const antes = await Producto.countDocuments();
  const r = await pedir("POST", "/productos", {
    cuerpo: { nombre: "", categoria: "Periféricos", cantidad: 1, precio: -1000 },
  });
  assert.equal(r.status, 400);
  assert.equal(await Producto.countDocuments(), antes);
});

test("CP-07 Consultar productos: responde 200 e incluye el producto creado", async () => {
  const r = await pedir("GET", "/productos");
  assert.equal(r.status, 200);
  assert.ok(r.datos.some((p) => p.id === idProducto));
});

test("CP-08 Actualizar producto: responde 200 y el cambio persiste", async () => {
  const r = await pedir("PUT", `/productos/${idProducto}`, {
    cuerpo: { nombre: "Teclado USB", categoria: "Periféricos", cantidad: 3, precio: 48000 },
  });
  assert.equal(r.status, 200);
  const guardado = await Producto.findById(idProducto);
  assert.equal(guardado.cantidad, 3);
  assert.equal(guardado.precio, 48000);
});

test("CP-09 Eliminar producto: responde 204 y desaparece de la colección", async () => {
  const r = await pedir("DELETE", `/productos/${idProducto}`);
  assert.equal(r.status, 204);
  assert.equal(await Producto.findById(idProducto), null);
});
