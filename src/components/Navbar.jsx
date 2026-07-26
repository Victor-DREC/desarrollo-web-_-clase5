import { Link, useLocation } from "react-router-dom"; // Importamos useLocation opcionalmente para detectar la página activa
import "./Navbar.css"


function Navbar() {
  const location = useLocation(); // Esto nos ayuda a iluminar el enlace de la página en la que estamos

  return (
    <nav className="cinema-navbar">
      <div className="navbar-brand">
        <span className="brand-logo">🎬</span>
        <span className="brand-title">Lista de Películas</span>
      </div>
      <div className="navbar-links">
        <Link to="/" className="nav-link">
          Películas
        </Link>
        <Link to="/nuevo" className="nav-link btn-new">
          <span>+</span> Nueva Película
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;