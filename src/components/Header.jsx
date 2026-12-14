
import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import "./Header.css";

const subModules = [
  { icon: "🧑", name: "Customer", text: "Scan, order and track", path: "/modules/customer" },
  { icon: "🛎️", name: "Waiter", text: "Tables and service", path: "/modules/waiter" },
  { icon: "👨‍🍳", name: "Chef", text: "Kitchen Command", path: "/modules/chef" },
  { icon: "👨‍💼", name: "Manager", text: "Floor Control and billing", path: "/modules/manager" },
  { icon: "🛡️", name: "Admin", text: "Dashboard, staff and menu", path: "/modules/admin" },
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hideDrop, setHideDrop] = useState(false);

  const closeAll = () => {
    setMenuOpen(false);
    setHideDrop(true);
  };

  return (
    <header className="site-header">
      <div className="nav-container">

        {/* AnnSathi Original Logo */}
              <Link to="/" className="brand" onClick={closeAll}>
                <img
                  src="/annsathi logo.png"
                  alt="AnnSathi Logo"
                  className="header-logo"
                />
        
                <span className="brand-name">
                    Ann<span>साथी</span>
                </span>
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

          <NavLink to="/" end onClick={closeAll}>Home</NavLink>
          <NavLink to="/about" onClick={closeAll}>About</NavLink>

          <div
            className={`nav-drop ${hideDrop ? "hide" : ""}`}
            onMouseLeave={() => setHideDrop(false)}
          >
            <NavLink
              to="/modules"
              className="nav-drop-link"
              onClick={closeAll}
            >
              Modules
            </NavLink>

            <div className="nav-drop-menu">

              <Link to="/modules" className="drop-all" onClick={closeAll}>
                <span>All Modules</span>
                <span>→</span>
              </Link>

              {subModules.map((m) => (
                <Link
                  to={m.path}
                  className="drop-item"
                  key={m.path}
                  onClick={closeAll}
                >
                  <span className="drop-icon">{m.icon}</span>

                  <span className="drop-text">
                    <b>{m.name}</b>
                    <small>{m.text}</small>
                  </span>
                </Link>
              ))}

            </div>
          </div>

          <NavLink to="/features" onClick={closeAll}>Features</NavLink>
          <NavLink to="/roles" onClick={closeAll}>Roles</NavLink>
          <NavLink to="/how-it-works" onClick={closeAll}>How It Works</NavLink>
          <NavLink to="/gallery" onClick={closeAll}>Gallery</NavLink>
          <NavLink to="/contact" onClick={closeAll}>Contact</NavLink>

          <Link to="/contact" className="nav-cta" onClick={closeAll}>
            Get Started →
          </Link>

        </nav>
      </div>
    </header>
  );
}

export default Header;
