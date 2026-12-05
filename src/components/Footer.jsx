import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

/* ---- Yahan apni asli details daalo ---- */
const PHONE = "+91 98765 43210";
const EMAIL = "contact@annsathi.com";

const socials = [
  {
    name: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    name: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: "youtube",
    label: "YouTube",
    href: "https://www.youtube.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="5" width="20" height="14" rx="4.5" />
        <path d="M10 9l5 3-5 3z" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: "facebook",
    label: "Facebook",
    href: "https://www.facebook.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
];

/* Team: href (LinkedIn/GitHub) optional hai, khali chhodo to sirf naam dikhega */
const developers = [
  { name: "Chirag", href: "" },
  { name: "Meet", href: "" },
  { name: "Dhruv", href: "" },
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
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                title={s.label}
                className={`social-${s.name}`}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        <nav className="footer-links" aria-label="Product">
          <h3>Product</h3>
          <Link to="/modules">Modules</Link>
          <Link to="/features">Features</Link>
          <Link to="/roles">Roles</Link>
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

        <span className="footer-dev">
          Developed by{" "}
          {developers.map((d, i) => (
            <React.Fragment key={d.name}>
              {d.href ? (
                <a href={d.href} target="_blank" rel="noreferrer">
                  {d.name}
                </a>
              ) : (
                <b>{d.name}</b>
              )}
              {i < developers.length - 2 && ", "}
              {i === developers.length - 2 && " & "}
            </React.Fragment>
          ))}
        </span>

        <span>Made with ❤️ in India</span>
      </div>
    </footer>
  );
}

export default Footer;