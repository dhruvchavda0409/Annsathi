import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../styles/pages/Gallery.css";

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

const IMG = "/images/gallery/";

const roles = {
  customer: "Customer",
  manager: "Manager",
  kitchen: "Kitchen",
  waiter: "Waiter",
  admin: "Admin",
};

const tabs = [{ key: "all", label: "All" }].concat(
  Object.entries(roles).map(([key, label]) => ({ key, label }))
);

/* order = ek order ka safar, Step 1 se 13 tak */
const items = [
  { role: "customer", src: "customer-welcome.webp", title: "Scan & Welcome",
    text: "The guest scans the table QR and lands on a verified welcome screen with the restaurant name, address and table already filled in.",
    points: ["Verified QR badge", "Table and capacity detected from the QR", "Name required, phone optional for the receipt"] },
  { role: "customer", src: "customer-menu.webp", title: "Browse the Menu",
    text: "Dishes are grouped by category with search and a Veg filter. Every dish shows a photo, price and an ADD button.",
    points: ["Category list with dish counts", "Search and Veg filter", "One-tap ADD with photo and price"] },
  { role: "customer", src: "customer-cart.webp", title: "Review the Cart",
    text: "Before placing the order the guest can change quantity, add a note for the chef on any dish and write special cooking instructions.",
    points: ["Quantity controls and remove option", "A note for the chef on every dish", "Total amount and Place Order button"] },
  { role: "manager", src: "manager-accept-order.webp", title: "Manager Accepts the Order",
    text: "The new order appears on Floor Control as a NEW ORDER card with the table, guest name, items and total. The manager can Accept or Reject it.",
    points: ["Table, guest name and order number", "Accept or Reject in one tap", "Live counts: occupied, available, bill due, cleaning"] },
  { role: "kitchen", src: "kitchen-new-order.webp", title: "New Order in the Kitchen",
    text: "Accepted orders drop into the New / Placed column of Kitchen Command with the table number and the time since received.",
    points: ["Table number and received timer", "Every dish marked WAITING with its own START", "Start All Prep for the whole order"] },
  { role: "kitchen", src: "kitchen-preparing.webp", title: "Cooking in Progress",
    text: "The order moves to Preparing with an elapsed timer and a progress counter. Each dish can be marked ready on its own.",
    points: ["Elapsed time on the order", "Progress: dishes done out of total", "Mark All Ready when the order is complete"] },
  { role: "customer", src: "customer-track-order.webp", title: "Track the Order Live",
    text: "The guest sees the order move through Placed, Accepted, Cooking, Ready and Served, with the status of every dish.",
    points: ["Live status timeline", "Request Final Bill or Order More", "Bell button to call the waiter"] },
  { role: "kitchen", src: "kitchen-order-ready.webp", title: "Order Ready",
    text: "Once every dish is marked ready, the order moves to the Ready column and waits for delivery to the table.",
    points: ["Confirmation: order moved to READY", "Wait time and table number", "Undo option for each dish"] },
  { role: "waiter", src: "waiter-serve.webp", title: "Waiter Serves the Table",
    text: "The Waiter Station lists the order under Ready to Serve with the guest name. The waiter delivers dish by dish or all at once.",
    points: ["Ready pickup counter and audio alerts", "Deliver one dish or Deliver All", "Mark Delivered to Table"] },
  { role: "customer", src: "customer-bill.webp", title: "Bill & Receipt",
    text: "The guest sees an itemised invoice with the grand total and the payment status, and can download an official PDF receipt.",
    points: ["Itemised invoice with quantity and price", "Bill settled and verified status", "Download PDF receipt"] },
  { role: "waiter", src: "waiter-floor-tables.webp", title: "Floor Tables",
    text: "Waiters see every table with its status, seats and guest. They can take a new order or add dishes to a running table.",
    points: ["Filters: All, Occupied, Available, Cleaning", "Take Order and Add Dishes buttons", "Table calls and served-today counters"] },
  { role: "manager", src: "manager-floor-control.webp", title: "Floor Control (Live POS)",
    text: "A live view of all tables and the parcel queue, with shortcuts for instant bill, placing a table order and assigning guests.",
    points: ["Parcel queue with active items and total", "Instant Bill, Place Order (Table), Assign Guest", "Sidebar: staff, menu, inventory, table QR, kitchen, tax invoices"] },
  { role: "admin", src: "admin-dashboard.webp", title: "Admin Dashboard",
    text: "The owner sees revenue, orders, active tables, staff and menu items in one place, with a 30-day revenue trend and the latest orders.",
    points: ["Revenue, orders, tables, staff and menu cards", "30-day revenue performance chart", "Recent orders live feed with status"] },
].map((it, i) => ({ ...it, step: i + 1 }));

function Gallery() {
  const [filter, setFilter] = useState("all");
  const [openIndex, setOpenIndex] = useState(null);
  const [broken, setBroken] = useState({});

  const list = filter === "all" ? items : items.filter((i) => i.role === filter);
  const isOpen = openIndex !== null;
  const current = isOpen ? list[openIndex] : null;

  const markBroken = (src) => setBroken((b) => ({ ...b, [src]: true }));
  const close = () => setOpenIndex(null);
  const next = () => setOpenIndex((i) => (i + 1) % list.length);
  const prev = () => setOpenIndex((i) => (i - 1 + list.length) % list.length);

  const changeFilter = (key) => {
    setFilter(key);
    setOpenIndex(null);
  };

  useEffect(() => {
    if (!isOpen) return undefined;

    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };

    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = old;
      window.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, list.length]);

  const picture = (it, className) =>
    broken[it.src] ? (
      <span className="gl-missing">Image not found</span>
    ) : (
      <img
        className={className}
        src={IMG + it.src}
        alt={it.title}
        loading="lazy"
        onError={() => markBroken(it.src)}
      />
    );

  return (
    <>
      <section className="page-hero">
        <span className="section-label" style={labelStyle}>
          GALLERY
        </span>
        <h1>
          A look inside <span>AnnSathi</span>
        </h1>
        <p>
          Follow one order through the real app: from the guest's phone to the
          kitchen, the waiter and the owner's dashboard.
        </p>
      </section>

      <section className="page-section">
        <div className="page-container">
          <div className="gl-tabs" role="tablist" aria-label="Filter by role">
            {tabs.map((t) => {
              const count = t.key === "all" ? items.length : items.filter((i) => i.role === t.key).length;
              return (
                <button
                  key={t.key}
                  type="button"
                  role="tab"
                  aria-selected={filter === t.key}
                  className={`gl-tab ${filter === t.key ? "active" : ""}`}
                  onClick={() => changeFilter(t.key)}
                >
                  {t.label} <em>{count}</em>
                </button>
              );
            })}
          </div>

          <div className="gl-grid">
            {list.map((it, index) => (
              <figure className="gl-item" key={it.src}>
                <button
                  type="button"
                  className={`gl-thumb ${it.role === "customer" ? "is-phone" : ""}`}
                  onClick={() => setOpenIndex(index)}
                  aria-label={`Open ${it.title}`}
                >
                  <span className="gl-step">{it.step}</span>
                  {picture(it)}
                  <span className="gl-zoom">Click to enlarge</span>
                </button>

                <figcaption>
                  <span className={`gl-role role-${it.role}`}>{roles[it.role]}</span>
                  <b>{it.title}</b>
                  <span className="gl-text">{it.text}</span>
                  <ul>
                    {it.points.map((p) => (
                      <li key={p}>✓ {p}</li>
                    ))}
                  </ul>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section gl-cta-section">
        <div className="page-container gl-cta">
          <h2>Like what you see?</h2>
          <p>Book a free live demo and see it working for your restaurant.</p>
          <Link to="/contact" className="btn btn-primary">
            Book Free Demo →
          </Link>
        </div>
      </section>

      {current && (
        <div className="gl-lightbox" onClick={close} role="dialog" aria-modal="true" aria-label={current.title}>
          <button type="button" className="gl-close" onClick={close} aria-label="Close">✕</button>

          <button
            type="button"
            className="gl-nav gl-prev"
            onClick={(e) => { e.stopPropagation(); prev(); }}
            aria-label="Previous"
          >‹</button>

          <div className="gl-view" onClick={(e) => e.stopPropagation()}>
            <div className="gl-stage">{picture(current, "gl-big")}</div>

            <div className="gl-side">
              <span className={`gl-role role-${current.role}`}>{roles[current.role]}</span>
              <small className="gl-stepline">Step {current.step} of {items.length}</small>
              <h3>{current.title}</h3>
              <p>{current.text}</p>
              <ul>
                {current.points.map((p) => (
                  <li key={p}>✓ {p}</li>
                ))}
              </ul>
              <small className="gl-count">{openIndex + 1} / {list.length}</small>
            </div>
          </div>

          <button
            type="button"
            className="gl-nav gl-next"
            onClick={(e) => { e.stopPropagation(); next(); }}
            aria-label="Next"
          >›</button>
        </div>
      )}
    </>
  );
}

export default Gallery;
