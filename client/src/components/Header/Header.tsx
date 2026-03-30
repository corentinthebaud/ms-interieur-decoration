import "./Header.css";
import { Link } from "react-router";
import { useState } from "react";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);
  const toggleMenu = () => setMenuOpen((prev) => !prev);

  return (
    <header className="header">
      <div className="logo-container">
        <Link to="/" onClick={closeMenu}>
          <img src="images/logo1.png" alt="logo Ms Intérieur Décoration" />
        </Link>
      </div>

      <button
        type="button"
        className={`burger ${menuOpen ? "active" : ""}`}
        onClick={toggleMenu}
        aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
        aria-expanded={menuOpen}
        aria-controls="main-navigation"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <nav id="main-navigation" className={`nav ${menuOpen ? "open" : ""}`}>
        <Link to="/" onClick={closeMenu}>
          Accueil
        </Link>
        <Link to="/services" onClick={closeMenu}>
          Mes Prestations
        </Link>
        <Link to="/project" onClick={closeMenu}>
          Mes projets
        </Link>
        <Link to="/contact" onClick={closeMenu}>
          Me contacter
        </Link>
        <Link to="/about" onClick={closeMenu}>
          À propos
        </Link>
      </nav>
    </header>
  );
}

export default Header;
