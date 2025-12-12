import { useEffect, useState } from "react";
import axios from "../lib/axios";
import { Link } from "react-router-dom";

export default function AdminPropiedades() {
  const [propiedades, setPropiedades] = useState([]);
  const [loading, setLoading] = useState(true);

  const cargarPropiedades = async () => {
    try {
      const res = await axios.get("/properties");
      setPropiedades(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const eliminarPropiedad = async (id) => {
    if (!confirm("¿Seguro que querés eliminar esta propiedad?")) return;

    try {
      await axios.delete(`/properties/${id}`);
      setPropiedades(propiedades.filter((p) => p.id !== id));
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    cargarPropiedades();
  }, []);

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Panel de Administrador</h1>

      <Link to="/admin/crear" style={styles.addBtn}>
        + Agregar Propiedad
      </Link>

      {loading ? (
        <p style={styles.loading}>Cargando...</p>
      ) : (
        <table style={styles.table}>
          <thead>
            <tr>
              <th>Imagen</th>
              <th>Nombre</th>
              <th>Localidad</th>
              <th>Tipo</th>
              <th>Precio</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {propiedades.map((p) => (
              <tr key={p.id}>
                <td>
                  <img
                    src={p.image}
                    style={{ width: 70, height: 70, objectFit: "cover" }}
                  />
                </td>
                <td>{p.name}</td>
                <td>{p.city}</td>
                <td>{p.type}</td>
                <td>${p.price}</td>

                <td>
                  <Link
                    to={`/admin/editar/${p.id}`}
                    style={styles.editBtn}
                  >
                    Editar
                  </Link>

                  <button
                    onClick={() => eliminarPropiedad(p.id)}
                    style={styles.deleteBtn}
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

const styles = {
  container: { padding: 40 },
  title: { fontSize: 30, marginBottom: 20 },
  loading: { fontSize: 20 },
  addBtn: {
    background: "#1a3cff",
    color: "white",
    padding: "10px 15px",
    borderRadius: 8,
    textDecoration: "none",
    fontWeight: "bold",
  },
  table: {
    width: "100%",
    marginTop: 25,
    borderCollapse: "collapse",
  },
  editBtn: {
    background: "orange",
    color: "white",
    padding: "6px 10px",
    marginRight: 10,
    borderRadius: 6,
    textDecoration: "none",
  },
  deleteBtn: {
    background: "red",
    color: "white",
    padding: "6px 10px",
    borderRadius: 6,
    cursor: "pointer",
    border: "none",
  },
};
