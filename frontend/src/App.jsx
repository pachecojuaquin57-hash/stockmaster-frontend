import { useState, useEffect, useCallback } from "react";
import { Navbar } from "./components/Navbar";
import { LoginForm } from "./components/LoginForm";
import { ProductForm } from "./components/ProductForm";
import { ProductList } from "./components/ProductList";
import { leerSesion, guardarSesion, borrarSesion } from "./services/api";
import {
  obtenerProductos,
  crearProducto,
  actualizarProducto,
  eliminarProducto,
} from "./services/productService";

function App() {
  const [sesion, setSesion] = useState(leerSesion);
  const [productos, setProductos] = useState([]);
  const [productoEditado, setProductoEditado] = useState(null);
  const [mensaje, setMensaje] = useState(null);
  const [aviso, setAviso] = useState("");

  const cerrarSesion = useCallback((motivo = "") => {
    borrarSesion();
    setSesion(null);
    setProductos([]);
    setProductoEditado(null);
    setMensaje(null);
    setAviso(motivo);
  }, []);

  const mostrarError = useCallback(
    (error) => {
      if (error.status === 401) return cerrarSesion(error.message);
      setMensaje({ tipo: "error", texto: error.message });
    },
    [cerrarSesion]
  );

  // Consulta siempre los datos reales guardados en la base de datos
  const cargarProductos = useCallback(
    () => obtenerProductos().then(setProductos).catch(mostrarError),
    [mostrarError]
  );

  useEffect(() => {
    if (sesion) cargarProductos();
  }, [sesion, cargarProductos]);

  const iniciar = (nuevaSesion) => {
    guardarSesion(nuevaSesion);
    setAviso("");
    setSesion(nuevaSesion);
  };

  const guardar = async (datos) => {
    try {
      if (productoEditado) {
        await actualizarProducto(productoEditado.id, datos);
        setProductoEditado(null);
        setMensaje({ tipo: "ok", texto: "Producto actualizado correctamente." });
      } else {
        await crearProducto(datos);
        setMensaje({ tipo: "ok", texto: "Producto registrado correctamente." });
      }
      await cargarProductos();
      return true;
    } catch (error) {
      mostrarError(error);
      return false;
    }
  };

  const eliminar = async (producto) => {
    if (!window.confirm(`¿Eliminar el producto "${producto.nombre}"?`)) return;
    try {
      await eliminarProducto(producto.id);
      if (productoEditado?.id === producto.id) setProductoEditado(null);
      setMensaje({ tipo: "ok", texto: "Producto eliminado correctamente." });
      await cargarProductos();
    } catch (error) {
      mostrarError(error);
    }
  };

  if (!sesion) {
    return <LoginForm onLogin={iniciar} aviso={aviso} />;
  }

  const stockBajo = productos.filter((p) => p.cantidad < 5).length;
  const esError = mensaje?.tipo === "error";

  return (
    <div style={{ minHeight: "100vh" }}>
      <Navbar usuario={sesion.usuario.nombre} onLogout={() => cerrarSesion()} />

      <main style={{ maxWidth: "1000px", margin: "2rem auto", padding: "1.5rem", backgroundColor: "white", borderRadius: "8px", boxShadow: "0 2px 4px rgba(0,0,0,0.05)" }}>
        <div style={{ display: "flex", gap: "1rem", marginBottom: "1.5rem" }}>
          <div style={{ flex: 1, padding: "1rem", backgroundColor: "#dbeafe", borderRadius: "6px" }}>
            <strong>Total Productos:</strong> {productos.length}
          </div>
          <div style={{ flex: 1, padding: "1rem", backgroundColor: "#fee2e2", borderRadius: "6px" }}>
            <strong>Alertas Stock Bajo:</strong> {stockBajo}
          </div>
        </div>

        {mensaje && (
          <p role="status" style={{ padding: "0.7rem", borderRadius: "6px", backgroundColor: esError ? "#fee2e2" : "#dcfce7", color: esError ? "#b91c1c" : "#166534" }}>
            {mensaje.texto}
          </p>
        )}

        <h3>{productoEditado ? "Editar Producto" : "Registrar Nuevo Producto"}</h3>
        <ProductForm
          key={productoEditado?.id ?? "nuevo"}
          productoEditado={productoEditado}
          onGuardar={guardar}
          onCancelar={() => setProductoEditado(null)}
        />

        <h3>Inventario Actual</h3>
        <ProductList productos={productos} onEditar={setProductoEditado} onEliminar={eliminar} />
      </main>
    </div>
  );
}

export default App;
