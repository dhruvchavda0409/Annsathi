import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

/* ---- Yahan apni asli details daalo ---- */
const PHONE = "+91 98765 43210";
const EMAIL = "contact@annsathi.com";

const socials = [
  { label: "LinkedIn", short: "in", href: "https://www.linkedin.com" },
  { label: "Instagram", short: "ig", href: "https://www.instagram.com" },
  { label: "YouTube", short: "yt", href: "https://www.youtube.com" },
  { label: "Facebook", short: "fb", href: "https://www.facebook.com" },
];

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-content">
        <div className="footer-brand">
          <h2 className="footer-name">
            Ann<span>Sathi</span>
          </h2>
          <p>
            Smart restaurant management for better operations and business
            growth.
          </p>

          <div className="footer-contact">
            <a href={`tel:${PHONE.replace(/\s/g, "")}`}>📞 {PHONE}</a>
            <a href={`mailto:${EMAIL}`}>✉️ {EMAIL}</a>
          </div>

          <div className="footer-socials">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                title={s.label}
              >
                {s.short}
              </a>
            ))}
          </div>
        </div>

        <nav className="footer-links" aria-label="Product">
          <h3>Product</h3>
          <Link to="/modules">Modules</Link>
          <Link to="/#features">Features</Link>
          <Link to="/#roles">Roles</Link>
          <Link to="/how-it-works">How It Works</Link>
          <Link to="/gallery">Gallery</Link>
        </nav>

        <nav className="footer-links" aria-label="Company">
          <h3>Company</h3>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/faqs">FAQs</Link>
          <Link to="/contact">Contact</Link>
        </nav>

        <nav className="footer-links" aria-label="Legal">
          <h3>Legal</h3>
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms & Conditions</Link>
        </nav>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} AnnSathi. All Rights Reserved.</span>
        <span>Made with ❤️ in India</span>
      </div>
    </footer>
  );
}

export default Footer;