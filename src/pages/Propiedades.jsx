import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProperties } from "../redux/slices/propertiesSlice";

export default function Propiedades() {
  const dispatch = useDispatch();
  const { list: propiedades, loading, error } = useSelector(
    (state) => state.properties
  );

  useEffect(() => {
    dispatch(fetchProperties());
  }, [dispatch]);

  // 🔥 Convertir BLOB (Uint8Array) → Base64 usable en <img>
  const getImage = (img) => {
    if (!img) return "https://via.placeholder.com/300";

    // Caso: Sequelize devuelve { type, data: [...] }
    if (img.data) {
      const uint8 = new Uint8Array(img.data);
      let binary = "";
      uint8.forEach((b) => (binary += String.fromCharCode(b)));

      return `data:image/jpeg;base64,${btoa(binary)}`;
    }

    return img;
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Propiedades Disponibles</h1>

      {loading && <p style={styles.loading}>Cargando propiedades...</p>}
      {error && <p style={styles.error}>Error: {error}</p>}

      <div style={styles.grid}>
        {!loading && propiedades.length === 0 && (
          <p style={styles.noData}>No hay propiedades disponibles.</p>
        )}

        {propiedades.map((p) => (
          <div key={p.id} style={styles.card}>
            <img
              src={getImage(p.image)}
              alt={p.title}
              style={styles.image}
            />

            <h3 style={styles.name}>{p.title}</h3>
            <p style={styles.location}>
              <strong>Ubicación:</strong> {p.address || "Sin datos"}
            </p>
            <p style={styles.location}>
              <strong>Localidad:</strong> {p.locality || "Sin datos"}
            </p>
            <p style={styles.location}>
              <strong>Tipo:</strong> {p.type || "Sin tipo"}
            </p>

            <p style={styles.price}>${p.price}</p>

            <button style={styles.button}>Ver detalles</button>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "40px",
    background: "#eef3ff",
    minHeight: "100vh",
  },
  title: {
    fontSize: "32px",
    textAlign: "center",
    marginBottom: "30px",
    color: "#1a3cff",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
    gap: "25px",
  },
  card: {
    background: "white",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    textAlign: "center",
  },
  image: {
    width: "100%",
    height: "180px",
    objectFit: "cover",
    borderRadius: "10px",
  },
  name: {
    fontSize: "22px",
    margin: "15px 0 5px",
    color: "#222",
  },
  location: {
    fontSize: "15px",
    color: "#444",
    margin: "3px 0",
  },
  price: {
    fontSize: "20px",
    fontWeight: "bold",
    marginTop: "12px",
    color: "#1a3cff",
  },
  button: {
    marginTop: "12px",
    background: "#1a3cff",
    color: "white",
    border: "none",
    padding: "10px 18px",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "15px",
    transition: "0.3s",
  },
  loading: {
    textAlign: "center",
    color: "#444",
    fontSize: "18px",
  },
  error: {
    textAlign: "center",
    color: "red",
    fontSize: "18px",
  },
  noData: {
    gridColumn: "1 / -1",
    textAlign: "center",
    fontSize: "18px",
    color: "#444",
  },
};
