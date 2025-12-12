import { useEffect, useState } from "react";
import axios from "../lib/axios";
import { Link } from "react-router-dom";

export default function AdminList() {
  const [properties, setProperties] = useState([]);
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("");
  const [filterStatus, setFilterStatus] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const cargarPropiedades = async () => {
    const res = await axios.get("/properties");
    setProperties(res.data);
  };

  const eliminarPropiedad = async (id) => {
    if (!window.confirm("¿Seguro que deseas eliminar esta propiedad?")) return;
    await axios.delete(`/properties/${id}`);
    cargarPropiedades();
  };

  useEffect(() => {
    cargarPropiedades();
  }, []);

  const propiedadesFiltradas = properties.filter((prop) => {
    return (
      prop.title.toLowerCase().includes(search.toLowerCase()) ||
      prop.locality?.toLowerCase().includes(search.toLowerCase()) ||
      prop.type?.toLowerCase().includes(search.toLowerCase())
    );
  }).filter((prop) => {
    return (
      (filterType ? prop.type === filterType : true) &&
      (filterStatus ? prop.status === filterStatus : true)
    );
  });

  const totalPages = Math.ceil(propiedadesFiltradas.length / itemsPerPage);

  const propiedadesPagina = propiedadesFiltradas.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div style={styles.container}>
      <h1>Panel de Administrador</h1>

      {/* BUSCADOR Y FILTROS */}
      <div style={styles.filters}>
        <input
          style={styles.search}
          placeholder="Buscar por nombre, localidad o tipo..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select value={filterType} onChange={(e) => setFilterType(e.target.value)} style={styles.select}>
          <option value="">Tipo</option>
          <option value="casa">Casa</option>
          <option value="departamento">Departamento</option>
          <option value="duplex">Dúplex</option>
        </select>

        <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} style={styles.select}>
          <option value="">Estado</option>
          <option value="venta">Venta</option>
          <option value="alquiler">Alquiler</option>
        </select>

        <Link to="/admin/new" style={styles.createButton}>+ Crear propiedad</Link>
      </div>

      {/* TABLA */}
      <table style={styles.table}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Título</th>
            <th>Localidad</th>
            <th>Precio</th>
            <th>Tipo</th>
            <th>Estado</th>
            <th>Imagen</th>
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>
          {propiedadesPagina.map((prop) => (
            <tr key={prop.id}>
              <td>{prop.id}</td>
              <td>{prop.title}</td>
              <td>{prop.locality}</td>
              <td>${prop.price}</td>
              <td>{prop.type}</td>
              <td>{prop.status}</td>

              <td>
                <img
                  src={prop.image}
                  alt=""
                  style={{
                    width: 70,
                    height: 50,
                    objectFit: "cover",
                    borderRadius: 6,
                  }}
                />
              </td>

              <td>
                <Link to={`/admin/edit/${prop.id}`} style={styles.editBtn}>Editar</Link>
                <button onClick={() => eliminarPropiedad(prop.id)} style={styles.deleteBtn}>
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* PAGINACIÓN */}
      <div style={styles.pagination}>
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
          style={styles.pageBtn}
        >
          ◀ Anterior
        </button>

        <span style={styles.pageNumber}>
          Página {currentPage} de {totalPages}
        </span>

        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(currentPage + 1)}
          style={styles.pageBtn}
        >
          Siguiente ▶
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: { padding: "40px" },

  filters: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
    alignItems: "center",
  },
  search: {
    padding: "10px",
    flex: 1,
    border: "1px solid #ccc",
    borderRadius: 6,
  },
  select: {
    padding: "10px",
    borderRadius: 6,
    border: "1px solid #ccc",
  },

  createButton: {
    padding: "10px 16px",
    background: "#1a3cff",
    color: "white",
    borderRadius: "8px",
    textDecoration: "none",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "20px",
  },

  editBtn: {
    padding: "6px 10px",
    background: "#2d8cff",
    color: "white",
    borderRadius: "6px",
    marginRight: "10px",
    textDecoration: "none",
  },

  deleteBtn: {
    padding: "6px 10px",
    background: "#e63946",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },

  pagination: {
    marginTop: "20px",
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    alignItems: "center",
  },

  pageBtn: {
    padding: "10px 14px",
    border: "1px solid #888",
    borderRadius: 6,
    cursor: "pointer",
    background: "#f1f1f1",
  },

  pageNumber: {
    fontSize: "16px",
    fontWeight: "bold",
  },
};
