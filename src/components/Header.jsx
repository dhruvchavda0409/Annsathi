import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import "./Header.css";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="nav-container">
        <Link to="/" className="brand" onClick={closeMenu}>
          {logoFailed ? (
            <span className="brand-text">
              Ann<span>Sathi</span>
            </span>
          ) : (
            <img
              src="/images/annasathi-logo.png"
              alt="AnnSathi Logo"
              onError={() => setLogoFailed(true)}
            />
          )}
        </Link>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
          <NavLink to="/" end onClick={closeMenu}>Home</NavLink>
          <NavLink to="/modules" onClick={closeMenu}>Modules</NavLink>
          <NavLink to="/features" onClick={closeMenu}>Features</NavLink>
          <NavLink to="/roles" onClick={closeMenu}>Roles</NavLink>
          <NavLink to="/about" onClick={closeMenu}>About</NavLink>
          <NavLink to="/contact" onClick={closeMenu}>Contact</NavLink>

          <Link to="/contact" className="nav-cta" onClick={closeMenu}>
            Get Started →
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;