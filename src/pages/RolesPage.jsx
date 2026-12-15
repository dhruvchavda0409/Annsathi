import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../styles/pages/RolesPage.css";

const G = "/images/gallery/";

/* Section labels: LIVE ORDER JOURNEY jevu look (orange, bold, glow). Hover ma kai nahi thay.
   Inline style che etle bija CSS thi override nahi thay. */
const labelStyle = {
  display: "inline-block",
  position: "relative",
  top: "-14px", // vadhare upar joiye to value motti karo (jem ke -24px)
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

/* shots = card mein dikhne wali images, full = click karne par bada preview */
const roles = [
  {
    name: "Customer",
    tag: "Guest self-service",
    title: "Scan, order and pay from the table",
    text: "Guests scan a QR code, see the menu on their phone, order food, track it live and ask for the bill, without waiting for anyone.",
    points: ["Menu with photos and veg filter", "Live order tracking", "Call waiter in one tap", "Download the PDF receipt"],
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
    name: "Waiter",
    tag: "Service station",
    title: "Take orders without running to the kitchen",
    text: "Waiters take orders on a phone or tablet, send them straight to the kitchen and get an alert when food is ready.",
    points: ["Table-wise order taking", "Add dishes to running orders", "Ready-to-serve alerts", "Mark delivered to the table"],
    path: "/modules/waiter",
    shots: [{ src: G + "waiter-serve-thumb.webp", alt: "Waiter station" }],
    full: [{ src: G + "waiter-serve.webp", alt: "Waiter station" }],
  },
  {
    name: "Chef",
    tag: "Kitchen command",
    title: "No paper slips, no shouting",
    text: "Orders appear on the kitchen screen with timers and progress. One tap tells the waiter the dishes are ready.",
    points: ["Live order queue with timers", "Progress for every dish", "Start All Prep", "Mark All Ready"],
    path: "/modules/chef",
    shots: [{ src: G + "kitchen-preparing-thumb.webp", alt: "Kitchen command" }],
    full: [{ src: G + "kitchen-preparing.webp", alt: "Kitchen command" }],
  },
  {
    name: "Manager",
    tag: "Floor control",
    title: "Run the floor with live numbers",
    text: "Managers accept orders, watch every table and settle bills from one live POS screen.",
    points: ["Accept or reject new orders", "Live table status", "Instant Bill and Place Order", "Staff, menu and inventory access"],
    path: "/modules/manager",
    shots: [{ src: G + "manager-accept-order-thumb.webp", alt: "Manager floor control" }],
    full: [{ src: G + "manager-accept-order.webp", alt: "Manager floor control" }],
  },
  {
    name: "Admin",
    tag: "Control center",
    title: "Control the whole business from one login",
    text: "Admins see revenue, orders and staff at a glance, and manage the menu, tables and team.",
    points: ["Revenue and orders overview", "30-day revenue trend", "Recent orders live feed", "Staff, menu and QR setup"],
    path: "/modules/admin",
    shots: [{ src: G + "admin-dashboard-thumb.webp", alt: "Admin dashboard" }],
    full: [{ src: G + "admin-dashboard.webp", alt: "Admin dashboard" }],
  },
];

/* true = kar sakta hai, false = nahi */
const matrix = [
  { task: "Place an order",        customer: true,  waiter: true,  chef: false, manager: false, admin: false },
  { task: "Track order status",    customer: true,  waiter: true,  chef: true,  manager: true,  admin: false },
  { task: "Cook and mark ready",   customer: false, waiter: false, chef: true,  manager: false, admin: false },
  { task: "Generate bill",         customer: false, waiter: true,  chef: false, manager: true,  admin: false },
  { task: "See sales reports",     customer: false, waiter: false, chef: false, manager: true,  admin: true  },
  { task: "Manage staff and menu", customer: false, waiter: false, chef: false, manager: false, admin: true  },
];

const cols = ["customer", "waiter", "chef", "manager", "admin"];

function RolesPage() {
  const [preview, setPreview] = useState(null); // role object or null

  useEffect(() => {
    if (!preview) return undefined;

    const onKey = (e) => {
      if (e.key === "Escape") setPreview(null);
    };
    window.addEventListener("keydown", onKey);

    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = old;
    };
  }, [preview]);

  return (
    <>
      <section className="page-hero">
        <span className="section-label" style={labelStyle}>
          ROLES
        </span>
        <h1>
          One system, <span>five roles</span>
        </h1>
        <p>
          Everyone in the restaurant gets their own screen, with exactly the
          tools they need and nothing extra.
        </p>
      </section>

      {/* ROLE BLOCKS */}
      <section className="page-section">
        <div className="page-container rp-list">
          {roles.map((r, i) => (
            <div className={`rp-row ${i % 2 === 1 ? "rp-flip" : ""}`} key={r.name}>
              <div className="rp-visual rp-has-shot">
                <button
                  type="button"
                  className="rp-shot"
                  onClick={() => setPreview(r)}
                  aria-label={`View ${r.name} screen in full`}
                >
                  <div className={`rp-imgs rp-imgs-${r.shots.length}`}>
                    {r.shots.map((s) => (
                      <img key={s.src} src={s.src} alt={s.alt} loading="lazy" />
                    ))}
                  </div>
                  <span className="rp-view">👁 View full image</span>
                </button>

                <div className="rp-label">
                  <b>{r.name}</b>
                  <small>{r.tag}</small>
                </div>
              </div>

              <div className="rp-text">
                <span className="rp-num">0{i + 1}</span>
                <h2>{r.title}</h2>
                <p>{r.text}</p>
                <ul>
                  {r.points.map((p) => (
                    <li key={p}>✓ {p}</li>
                  ))}
                </ul>
                <Link to={r.path} className="btn btn-primary">
                  Explore {r.name} Module →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* WHO CAN DO WHAT */}
      <section className="page-section rp-matrix-section">
        <div className="page-container">
          <div className="section-heading">
            <h2>Who can do what</h2>
            <p>Permissions keep things simple and safe.</p>
          </div>

          <div className="rp-table-wrap">
            <table className="rp-table">
              <thead>
                <tr>
                  <th>Task</th>
                  {cols.map((c) => (
                    <th key={c}>{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {matrix.map((row) => (
                  <tr key={row.task}>
                    <td>{row.task}</td>
                    {cols.map((c) => (
                      <td key={c}>
                        {row[c] ? <span className="rp-yes">✓</span> : <span className="rp-no">–</span>}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="page-section">
        <div className="page-container rp-cta">
          <h2>Ready to give your team their own screen?</h2>
          <p>Book a free live demo and see every role in action.</p>
          <div className="rp-cta-buttons">
            <Link to="/contact" className="btn btn-primary">
              Book Free Demo →
            </Link>
            <Link to="/features" className="btn btn-outline">
              View Features
            </Link>
          </div>
        </div>
      </section>

      {/* PREVIEW */}
      {preview && (
        <div
          className="rp-lb"
          onClick={() => setPreview(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`${preview.name} screen`}
        >
          <button type="button" className="rp-lb-close" onClick={() => setPreview(null)} aria-label="Close">
            ✕
          </button>

          <div className="rp-lb-view" onClick={(e) => e.stopPropagation()}>
            <div className="rp-lb-imgs">
              {preview.full.map((s) => (
                <img key={s.src} src={s.src} alt={s.alt} />
              ))}
            </div>
            <div className="rp-lb-cap">
              <b>{preview.name}</b>
              <span>{preview.tag}</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default RolesPage;
