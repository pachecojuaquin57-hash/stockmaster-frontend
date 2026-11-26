import { useState } from "react";
import { iniciarSesion, registrarUsuario } from "../services/authService";

export function LoginForm({ onLogin, aviso }) {
  const [esRegistro, setEsRegistro] = useState(false);
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [enviando, setEnviando] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setEnviando(true);
    try {
      const sesion = esRegistro
        ? await registrarUsuario({ nombre, correo, password })
        : await iniciarSesion({ correo, password });
      onLogin(sesion);
    } catch (err) {
      setError(err.message);
    } finally {
      setEnviando(false);
    }
  };

  const cambiarModo = () => {
    setEsRegistro(!esRegistro);
    setError("");
  };

  return (
    <div style={{ maxWidth: "400px", margin: "5rem auto", padding: "2rem", backgroundColor: "white", textAlign: "center", border: "1px solid #cbd5e1", borderRadius: "8px", boxShadow: "0 4px 6px rgba(0,0,0,0.1)", fontFamily: "sans-serif" }}>
      <h2 style={{ textAlign: "center", color: "#1e293b" }}>📦 StockMaster - Acceso</h2>
      <p style={{ textAlign: "center", color: "#64748b", fontSize: "0.9rem" }}>
        {esRegistro ? "Crea tu cuenta de usuario" : "Ingresa tus credenciales para gestionar el inventario"}
      </p>
      
      {aviso && !error && <p style={{ color: "#92400e", fontSize: "0.85rem", backgroundColor: "#fef3c7", padding: "0.5rem", borderRadius: "4px" }}>{aviso}</p>}
      {error && <p role="alert" style={{ color: "#ef4444", fontSize: "0.85rem", backgroundColor: "#fee2e2", padding: "0.5rem", borderRadius: "4px" }}>{error}</p>}

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem", textAlign: "left" }}>
        {esRegistro && (
          <div>
            <label style={{ display: "block", marginBottom: "0.3rem", fontWeight: "bold" }}>Nombre:</label>
            <input
              type="text"
              placeholder="Tu nombre"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              style={{ width: "100%", padding: "0.6rem", borderRadius: "4px", border: "1px solid #94a3b8", boxSizing: "border-box" }}
              required
            />
          </div>
        )}
        <div>
          <label style={{ display: "block", marginBottom: "0.3rem", fontWeight: "bold" }}>Correo Electrónico:</label>
          <input
            type="email"
            placeholder="admin@stockmaster.com"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            style={{ width: "100%", padding: "0.6rem", borderRadius: "4px", border: "1px solid #94a3b8", boxSizing: "border-box" }}
            required
          />
        </div>
        <div>
          <label style={{ display: "block", marginBottom: "0.3rem", fontWeight: "bold" }}>Contraseña:</label>
          <input
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ width: "100%", padding: "0.6rem", borderRadius: "4px", border: "1px solid #94a3b8", boxSizing: "border-box" }}
            required
            minLength={esRegistro ? 8 : undefined}
          />
        </div>
        <button type="submit" disabled={enviando} style={{ backgroundColor: "#2563eb", color: "white", padding: "0.75rem", border: "none", borderRadius: "5px", fontWeight: "bold", cursor: "pointer" }}>
          {esRegistro ? "Registrarme" : "Iniciar Sesión"}
        </button>
      </form>

      <button type="button" onClick={cambiarModo} style={{ marginTop: "1rem", background: "none", border: "none", color: "#2563eb", cursor: "pointer" }}>
        {esRegistro ? "Ya tengo cuenta" : "Crear una cuenta nueva"}
      </button>
    </div>
  );
}
