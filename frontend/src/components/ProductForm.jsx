import { useState } from "react";

export function ProductForm({ productoEditado, onGuardar, onCancelar }) {
  // Si llega un producto, el formulario se usa para editarlo
  const [nombre, setNombre] = useState(productoEditado?.nombre ?? "");
  const [categoria, setCategoria] = useState(productoEditado?.categoria ?? "Periféricos");
  const [cantidad, setCantidad] = useState(productoEditado?.cantidad ?? "");
  const [precio, setPrecio] = useState(productoEditado?.precio ?? "");
  const [enviando, setEnviando] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setEnviando(true);
    const guardado = await onGuardar({
      nombre,
      categoria,
      cantidad: Number(cantidad),
      precio: Number(precio),
    });
    setEnviando(false);

    // Solo se limpia el formulario si el servidor confirmó el guardado
    if (guardado && !productoEditado) {
      setNombre("");
      setCantidad("");
      setPrecio("");
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginBottom: "1.5rem", padding: "1rem", backgroundColor: "#f8fafc", borderRadius: "8px", border: "1px solid #e2e8f0" }}>
      <input type="text" placeholder="Nombre del producto" value={nombre} onChange={(e) => setNombre(e.target.value)} required style={{ padding: "0.5rem", flex: "2", borderRadius: "4px", border: "1px solid #cbd5e1" }} />
      <select value={categoria} onChange={(e) => setCategoria(e.target.value)} style={{ padding: "0.5rem", flex: "1", borderRadius: "4px", border: "1px solid #cbd5e1" }}>
        <option value="Periféricos">Periféricos</option>
        <option value="Pantallas">Pantallas</option>
        <option value="Almacenamiento">Almacenamiento</option>
        <option value="Accesorios">Accesorios</option>
      </select>
      <input type="number" placeholder="Cantidad" value={cantidad} onChange={(e) => setCantidad(e.target.value)} required min="0" step="1" style={{ padding: "0.5rem", width: "100px", borderRadius: "4px", border: "1px solid #cbd5e1" }} />
      <input type="number" placeholder="Precio ($)" value={precio} onChange={(e) => setPrecio(e.target.value)} required min="100" style={{ padding: "0.5rem", width: "130px", borderRadius: "4px", border: "1px solid #cbd5e1" }} />
      <button type="submit" disabled={enviando} style={{ backgroundColor: "#16a34a", color: "white", border: "none", padding: "0.5rem 1.2rem", borderRadius: "4px", fontWeight: "bold", cursor: "pointer" }}>
        {productoEditado ? "Guardar cambios" : "+ Agregar"}
      </button>
      {productoEditado && (
        <button type="button" onClick={onCancelar} style={{ backgroundColor: "#64748b", color: "white", border: "none", padding: "0.5rem 1.2rem", borderRadius: "4px", cursor: "pointer" }}>
          Cancelar
        </button>
      )}
    </form>
  );
}
