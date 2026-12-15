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

/* order = ek order ka safar, Step 1 se aakhri tak */
const items = [
  { role: "customer", src: "customer-welcome.webp", title: "Scan & Welcome",
    text: "The guest scans the table QR and lands on a verified welcome page that already shows the restaurant, its address and the table. They only enter their name to begin.",
    points: ["Verified QR badge at the top", "Restaurant name, address and dine-in table (Table 12, capacity 2) filled in automatically", "Name required, phone optional: used for order confirmations and the digital receipt", "Contactless ordering, nothing to install"] },
  { role: "customer", src: "customer-menu.webp", title: "Browse the Menu",
    text: "Dishes are grouped by category, with a search box and a Veg filter. Every dish shows a photo, a veg marker, the price and an ADD button.",
    points: ["Category list with the number of dishes in each", "Search dishes by name, filter All or Veg", "Photo, price and one-tap ADD on every dish", "Bell button to call the waiter, and a Menu / Cart / Orders / Bill bar at the bottom"] },
  { role: "customer", src: "customer-cart.webp", title: "Review the Cart",
    text: "Before placing the order the guest reviews every dish, changes quantities, writes a note for the chef and adds special cooking instructions.",
    points: ["Quantity buttons and a delete icon on each dish", "A note for the chef on every dish, e.g. less spicy, no onions", "Optional special instructions for allergies or dietary needs", "Total amount, Add More and a Place Order button"] },
  { role: "manager", src: "manager-accept-order.webp", title: "Manager Accepts the Order",
    text: "The new order appears on Floor Control as a NEW ORDER card with the table, guest name, items and total. The manager can Accept or Reject it.",
    points: ["Table, guest name and order number", "Accept or Reject in one tap", "Live counts: occupied, available, bill due, cleaning"] },
  { role: "kitchen", src: "kitchen-new-order.webp", title: "New Order in the Kitchen",
    text: "Accepted orders drop into the New / Placed column of Kitchen Command with the table number and the time since received.",
    points: ["Table number and received timer", "Every dish marked WAITING with its own START", "Start All Prep for the whole order"] },
  { role: "kitchen", src: "kitchen-preparing.webp", title: "Cooking in Progress",
    text: "The order moves to Preparing with an elapsed timer and a progress counter. Each dish can be marked ready on its own.",
    points: ["Elapsed time on the order", "Progress: dishes done out of total", "Mark All Ready when the order is complete"] },
  { role: "kitchen", src: "kitchen-order-ready.webp", title: "Order Ready",
    text: "Once every dish is marked ready, the order moves to the Ready column and waits for delivery to the table.",
    points: ["Confirmation: order moved to READY", "Wait time and table number", "Undo option for each dish"] },
  { role: "waiter", src: "waiter-serve.webp", title: "Waiter Serves the Table",
    text: "The Waiter Station lists the order under Ready to Serve with the guest name. The waiter delivers dish by dish or all at once.",
    points: ["Ready pickup counter and audio alerts", "Deliver one dish or Deliver All", "Mark Delivered to Table"] },
  { role: "customer", src: "customer-track-order.webp", title: "Track the Order & Ask for the Bill",
    text: "The Order History page follows the order live through every stage. Once the food is served, the guest can ask for the final bill or order more.",
    points: ["Live Sync Active with the last update time", "Placed, Accepted, Cooking, Ready and Served, with the status and price of every dish", "Dining Bill Summary: orders placed, total dishes and total amount", "Request Final Bill, Order More and Add More buttons"] },
  { role: "customer", src: "customer-bill.webp", title: "Invoice & Payment Method",
    text: "When the bill is ready, an official invoice is issued with taxes and discounts applied. The guest picks how to pay: UPI / QR code or cash at the counter.",
    points: ["Official Invoice Issued, with its invoice number", "Itemised summary: dish, quantity and price", "Choose Payment Method: UPI / QR Code or Cash at Counter", "Bill breakdown with grand total and amount due, plus Order More Dishes"] },
  { role: "customer", src: "customer-bill-paid.webp", title: "Bill Settled",
    text: "After the payment is received the page turns green with a clear confirmation, the amount already paid, and a button to download the receipt.",
    points: ["Bill Settled & Verified banner", "Grand total and Already Paid shown side by side", "Download Official PDF Receipt in one tap"] },
  { role: "customer", src: "customer-receipt.webp", title: "PDF Receipt",
    text: "The downloadable receipt is a clean, printable bill with the restaurant's details, the dishes and the amount paid.",
    points: ["Restaurant name and address, bill number, date, customer and table", "Description, quantity, rate and amount for every dish", "Sub total, grand total and amount paid, with a thank-you line"] },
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
