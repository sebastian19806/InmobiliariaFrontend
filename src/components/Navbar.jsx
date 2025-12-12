import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50); // Cambia color cuando se desplaza +50px
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`nav ${scrolled ? "nav-scrolled" : ""}`}>
      <div className="nav-container">
        <h2 className="logo">Inmobiliaria</h2>

        {/* Botón hamburguesa */}
        <button className="hamburger" onClick={() => setOpen(!open)}>
          <span className={open ? "line open" : "line"}></span>
          <span className={open ? "line open" : "line"}></span>
          <span className={open ? "line open" : "line"}></span>
        </button>

        {/* Links */}
        <div className={`nav-links ${open ? "active" : ""}`}>
          <Link to="/" onClick={() => setOpen(false)}>Propiedades</Link>
          <Link to="/favorites" onClick={() => setOpen(false)}>Favoritos</Link>
          <Link to="/login" onClick={() => setOpen(false)}>Login</Link>
          <Link to="/register" onClick={() => setOpen(false)}>Registrar</Link>
          <Link to="/admin" onClick={() => setOpen(false)}>Administrador</Link>
        </div>
      </div>
    </nav>
  );
}
