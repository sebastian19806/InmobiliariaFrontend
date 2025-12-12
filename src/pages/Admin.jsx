import axios from "../lib/axios";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Admin() {
  const navigate = useNavigate();

  const [showModal, setShowModal] = useState(false);

  const [form, setForm] = useState({
    title: "",
    description: "",
    price: "",
    address: "",
    locality: "",
    type: "casa",
    status: "venta",
    image: "", // ahora será base64
  });

  // Manejo de inputs
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // Convertir imagen a Base64
  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setForm({
        ...form,
        image: reader.result, // base64 completa
      });
    };

    reader.readAsDataURL(file);
  };

  // Crear propiedad (JSON, sin FormData)
  const crearPropiedad = async () => {
    try {
      console.log("ENVIANDO JSON:", form);

      const res = await axios.post("/properties", form);

      setShowModal(false);
      navigate(`/admin/form/${res.data.id}`);
    } catch (error) {
      console.error("ERROR:", error);
      alert("Error al crear la propiedad");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Panel de Administración</h1>

      <button type="button" onClick={() => setShowModal(true)}>
        Nueva Propiedad
      </button>

      {showModal && (
        <div style={modalBackdrop}>
          <div style={modalBox}>
            <h2>Crear nueva propiedad</h2>

            <input
              name="title"
              placeholder="Título"
              value={form.title}
              onChange={handleChange}
              style={inputStyle}
            />

            <input
              name="price"
              placeholder="Precio"
              value={form.price}
              onChange={handleChange}
              style={inputStyle}
            />

            <input
              name="address"
              placeholder="Dirección"
              value={form.address}
              onChange={handleChange}
              style={inputStyle}
            />

            <input
              name="locality"
              placeholder="Localidad"
              value={form.locality}
              onChange={handleChange}
              style={inputStyle}
            />

            <textarea
              name="description"
              placeholder="Descripción"
              value={form.description}
              onChange={handleChange}
              style={inputStyle}
            />

            <input
              type="file"
              name="image"
              onChange={handleImage}
              style={inputStyle}
            />

            <select
              name="type"
              value={form.type}
              onChange={handleChange}
              style={inputStyle}
            >
              <option value="casa">Casa</option>
              <option value="departamento">Departamento</option>
              <option value="terreno">Terreno</option>
            </select>

            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              style={inputStyle}
            >
              <option value="venta">Venta</option>
              <option value="alquiler">Alquiler</option>
            </select>

            <div style={{ marginTop: "15px" }}>
              <button onClick={crearPropiedad}>Crear</button>

              <button
                onClick={() => setShowModal(false)}
                style={{ marginLeft: "10px" }}
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ================================
// ESTILOS DEL MODAL
// ================================
const modalBackdrop = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100vw",
  height: "100vh",
  background: "rgba(0,0,0,0.5)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 1000,
};

const modalBox = {
  background: "white",
  padding: "20px",
  borderRadius: "8px",
  width: "400px",
  display: "flex",
  flexDirection: "column",
  gap: "10px",
};

const inputStyle = {
  padding: "8px",
  width: "100%",
  borderRadius: "4px",
  border: "1px solid #ccc",
};
