
import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "../styles/pages/Modules.css";

const G = "/images/gallery/";

/* Five connected restaurant modules */
const modules = [
  {
    role: "Customer",
    step: "Customer orders",
    accent: "#f97316",
    title: "Customer Module",
    description:
      "Guests scan the table QR, browse the menu, order and track the order live. No app to install.",
    features: ["QR Table Ordering", "Live Order Tracking", "Bill & PDF Receipt"],
    screens: ["Login", "Menu", "Cart", "Order Tracking", "Bill"],
    path: "/modules/customer",
    shots: [
      { src: G + "customer-menu.webp", alt: "Customer menu" },
      { src: G + "customer-cart.webp", alt: "Customer cart" },
      { src: G + "customer-track-order.webp", alt: "Customer order tracking" },
    ],
    full: [
      { src: G + "customer-menu.webp", alt: "Customer menu" },
      { src: G + "customer-cart.webp", alt: "Customer cart" },
      { src: G + "customer-track-order.webp", alt: "Customer order tracking" },
    ],
  },
  {
    role: "Manager",
    step: "Manager accepts",
    accent: "#2563eb",
    title: "Manager Module",
    description:
      "Accept or reject orders, watch live table status and settle bills from Floor Control.",
    features: ["Accept / Reject Orders", "Instant Bill", "Live Table Status"],
    screens: [
      "Floor Control",
      "Staff Members",
      "Menu Dashboard",
      "Inventory Control",
      "Tables & QR Setup",
      "Tax Invoices",
    ],
    path: "/modules/manager",
    shots: [
      { src: G + "manager-floor-control-thumb.webp", alt: "Manager floor control" },
    ],
    full: [
      { src: G + "manager-floor-control.webp", alt: "Manager floor control" },
    ],
  },
  {
    role: "Chef",
    step: "Chef cooks",
    accent: "#16a34a",
    title: "Chef Module",
    description:
      "Kitchen Command shows every order with a timer. Start dishes and mark them ready in one tap.",
    features: ["Order Queue", "Start All Prep", "Mark All Ready"],
    screens: ["New / Placed", "Preparing", "Ready"],
    path: "/modules/chef",
    shots: [
      { src: G + "kitchen-preparing-thumb.webp", alt: "Kitchen command" },
    ],
    full: [
      { src: G + "kitchen-preparing.webp", alt: "Kitchen command" },
    ],
  },
  {
    role: "Waiter",
    step: "Waiter serves",
    accent: "#e11d48",
    title: "Waiter Module",
    description:
      "Take orders, serve ready dishes and keep an eye on every table from the Waiter Station.",
    features: ["Ready Pickup Alerts", "Take Order", "Add Dishes"],
    screens: ["Waiter Station", "Floor Tables", "Ready to Serve"],
    path: "/modules/waiter",
    shots: [
      { src: G + "waiter-tables-thumb.webp", alt: "Waiter station" },
    ],
    full: [
      { src: G + "waiter-tables.webp", alt: "Waiter station" },
    ],
  },
  {
    role: "Admin",
    step: "Admin tracks it all",
    accent: "#7c3aed",
    title: "Admin Module",
    description:
      "Revenue, orders and staff of the whole business on one dashboard, with full control of the setup.",
    features: ["Revenue Trend", "Live Orders Feed", "Staff & Menu Control"],
    screens: [
      "Admin Dashboard",
      "Order History",
      "Customers & History",
      "Tax Invoices",
    ],
    path: "/modules/admin",
    shots: [
      { src: G + "admin-dashboard-thumb.webp", alt: "Admin dashboard" },
    ],
    full: [
      { src: G + "admin-dashboard.webp", alt: "Admin dashboard" },
    ],
  },
];

/* Section label styling */
const labelStyle = {
  display: "inline-block",
  position: "relative",
  top: "-14px",
  marginBottom: "6px",
  padding: "10px 24px",
  borderRadius: "999px",
  fontSize: "17px",
  fontWeight: 800,
  letterSpacing: "0.6px",
  background: "#fff1e6",
  color: "#ea580c",
  border: "1.5px solid #f97316",
  boxShadow: "0 4px 14px rgba(249, 115, 22, 0.28)",
  cursor: "default",
};

const idOf = (m) => `step-${m.role.toLowerCase()}`;

function Modules() {
  const [preview, setPreview] = useState(null);

  const closeRef = useRef(null);
  const lastFocused = useRef(null);

  /* Image preview keyboard and scroll handling */
  useEffect(() => {
    if (!preview) return undefined;

    lastFocused.current = document.activeElement;
    closeRef.current?.focus();

    const onKey = (e) => {
      if (e.key === "Escape") {
        setPreview(null);
      }
    };

    window.addEventListener("keydown", onKey);

    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKey);

      document.body.style.overflow = oldOverflow;

      lastFocused.current?.focus?.();
    };
  }, [preview]);

  return (
    <>
      {/* HERO SECTION */}
      <section className="page-hero">
        <span className="section-label" style={labelStyle}>
          EXPLORE OUR ANNSATHI ECOSYSTEM
        </span>

        <h1>
          Powerful Modules for <span>Every Restaurant Role</span>
        </h1>

        <p>
          Five connected modules, one for each person in your restaurant.
          Every order moves from the table to the kitchen to the bill
          without a single paper slip.
        </p>

        <ol className="md-flow" aria-label="How the modules connect">
          {modules.map((m, i) => (
            <li key={m.path}>
              <a href={`#${idOf(m)}`}>
                {m.step}
              </a>

              {i < modules.length - 1 && (
                <i aria-hidden="true">→</i>
              )}
            </li>
          ))}
        </ol>
      </section>

      {/* MODULES SECTION */}
      <section className="page-section">
        <div className="page-container">

          <div className="section-heading">
            <span className="section-label">
              EXPLORE MODULES
            </span>

            <h2>Choose Your Module</h2>

            <p>
              Click a screen to see it full size, or open the module
              to learn more.
            </p>
          </div>

          <ol className="md-steps">

            {modules.map((m, index) => (
              <li
                className="md-step"
                id={idOf(m)}
                key={m.path}
                style={{ "--accent": m.accent }}
              >

                {/* MODULE IMAGE */}
                <button
                  type="button"
                  className="md-shot"
                  onClick={() => setPreview(m)}
                  aria-label={`View ${m.role} screen in full`}
                >
                  <div className={`md-imgs md-imgs-${m.shots.length}`}>
                    {m.shots.map((s) => (
                      <img
                        key={s.src}
                        src={s.src}
                        alt={s.alt}
                        loading="lazy"
                      />
                    ))}
                  </div>

                  <span className="md-view">
                    👁 View full image
                  </span>

                  <span className="md-num">
                    0{index + 1}
                  </span>
                </button>

                {/* MODULE DESCRIPTION */}
                <div className="md-body">

                  <div className="md-meta">
                    <span className="md-role">
                      {m.role}
                    </span>

                    <span className="md-stepname">
                      Step {index + 1} · {m.step}
                    </span>
                  </div>

                  <h3>{m.title}</h3>

                  <p>{m.description}</p>

                  {/* FEATURES */}
                  <div className="md-tags">
                    {m.features.map((f) => (
                      <span key={f}>
                        ✓ {f}
                      </span>
                    ))}
                  </div>

                  {/* SCREENS */}
                  <div className="md-screens">
                    <small>Screens inside</small>

                    <ul>
                      {m.screens.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                  </div>

                  <Link to={m.path} className="md-link">
                    Explore {m.role} Module →
                  </Link>

                </div>
                {/* IMPORTANT: md-body closes with div */}

              </li>
            ))}

          </ol>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="page-section md-cta-section">
        <div className="page-container md-cta">

          <h2>Want to see every module live?</h2>

          <p>
            Book a free 15-minute demo and we will walk you
            through all five.
          </p>

          <div className="md-cta-buttons">
            <Link to="/contact" className="btn btn-primary">
              Book Free Demo →
            </Link>

            <Link to="/gallery" className="btn btn-outline">
              View Gallery
            </Link>
          </div>

        </div>
      </section>

      {/* FULL IMAGE PREVIEW */}
      {preview && (
        <div
          className="md-lb"
          onClick={() => setPreview(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`${preview.role} screen`}
        >

          <button
            ref={closeRef}
            type="button"
            className="md-lb-close"
            onClick={() => setPreview(null)}
            aria-label="Close"
          >
            ✕
          </button>

          <div
            className="md-lb-view"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="md-lb-imgs">
              {preview.full.map((s, i) => (
                <img
                  key={s.src + i}
                  src={s.src}
                  alt={s.alt}
                />
              ))}
            </div>

            <div className="md-lb-cap">
              <b>{preview.title}</b>

              <Link
                to={preview.path}
                onClick={() => setPreview(null)}
              >
                Explore module →
              </Link>
            </div>

          </div>
        </div>
      )}
    </>
  );
}

export default Modules;
