
import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-content">

        <div className="footer-brand">
          <h2>Annasathi</h2>
          <p>
            Smart restaurant management for better
            operations and business growth.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/modules">Modules</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-links">
          <h3>Explore</h3>
          <Link to="/gallery">Gallery</Link>
          <Link to="/how-it-works">How It Works</Link>
          <Link to="/faqs">FAQs</Link>
        </div>

      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Annasathi. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;
