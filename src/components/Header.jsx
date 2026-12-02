
import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import "./Header.css";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="nav-container">

        <Link to="/" className="brand" onClick={closeMenu}>
          <img
            src="/images/annasathi-logo.png"
            alt="Annasathi Logo"
            onError={(e) => {
              console.error("Logo image not found:", e.target.src);
            }}
          />
        </Link>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
          <NavLink to="/" end onClick={closeMenu}>Home</NavLink>
          <NavLink to="/modules" onClick={closeMenu}>Modules</NavLink>
          <Link to="/#features" onClick={closeMenu}>Features</Link>
          <NavLink to="/about" onClick={closeMenu}>About</NavLink>
          <NavLink to="/contact" onClick={closeMenu}>Contact</NavLink>

          <Link
            to="/modules"
            className="nav-cta"
            onClick={closeMenu}
          >
            Get Started →
          </Link>
        </nav>

      </div>
    </header>
  );
}

export default Header;
