import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../styles/pages/Gallery.css";

const tabs = [
  { key: "all", label: "All" },
  { key: "customer", label: "Customer" },
  { key: "waiter", label: "Waiter" },
  { key: "chef", label: "Chef" },
  { key: "manager", label: "Manager" },
  { key: "admin", label: "Admin" },
];

/* image: asli screenshot ka path daalo, jaise "/images/gallery/menu.png".
   Khali chhodoge to gradient + icon dikhega. */
const items = [
  { id: 1, cat: "customer", icon: "📱", title: "Guest QR Menu", text: "Guests browse the menu and order from their phone.", image: "" },
  { id: 2, cat: "customer", icon: "📍", title: "Live Order Tracking", text: "See every stage of the order in real time.", image: "" },
  { id: 3, cat: "waiter", icon: "🪑", title: "Table Management", text: "Free, occupied and reserved tables at a glance.", image: "" },
  { id: 4, cat: "waiter", icon: "📝", title: "Order Taking", text: "Punch orders in seconds on a phone or tablet.", image: "" },
  { id: 5, cat: "chef", icon: "🖥️", title: "Kitchen Display", text: "All incoming orders on one screen with timers.", image: "" },
  { id: 6, cat: "chef", icon: "🔥", title: "Order Queue", text: "Orders line up in the order they arrive.", image: "" },
  { id: 7, cat: "manager", icon: "📊", title: "Sales Dashboard", text: "Live sales, orders and performance numbers.", image: "" },
  { id: 8, cat: "manager", icon: "📦", title: "Inventory Alerts", text: "Low-stock warnings before items run out.", image: "" },
  { id: 9, cat: "admin", icon: "🏢", title: "Branch Management", text: "Control every outlet from one login.", image: "" },
  { id: 10, cat: "admin", icon: "🔐", title: "Roles & Permissions", text: "Decide what each person can see and do.", image: "" },
];

function Gallery() {
  const [filter, setFilter] = useState("all");
  const [openIndex, setOpenIndex] = useState(null);

  const list = filter === "all" ? items : items.filter((i) => i.cat === filter);
  const current = openIndex !== null ? list[openIndex] : null;

  const close = () => setOpenIndex(null);
  const next = () => setOpenIndex((i) => (i + 1) % list.length);
  const prev = () => setOpenIndex((i) => (i - 1 + list.length) % list.length);

  /* keyboard: Esc, left, right */
  useEffect(() => {
    if (openIndex === null) return undefined;

    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openIndex, list.length]);

  const changeFilter = (key) => {
    setFilter(key);
    setOpenIndex(null);
  };

  const visual = (item, large) => (
    <div className={`gl-visual tone-${(item.id % 4) + 1} ${large ? "gl-large" : ""}`}>
      {item.image ? (
        <img src={item.image} alt={item.title} loading="lazy" />
      ) : (
        <span>{item.icon}</span>
      )}
    </div>
  );

  return (
    <>
      <section className="page-hero">
        <span className="section-label">GALLERY</span>
        <h1>
          A look inside <span>AnnSathi</span>
        </h1>
        <p>
          Explore the screens every role uses, from the guest's phone to the
          owner's dashboard.
        </p>
      </section>

      <section className="page-section">
        <div className="page-container">
          {/* FILTER TABS */}
          <div className="gl-tabs" role="tablist" aria-label="Gallery filter">
            {tabs.map((t) => (
              <button
                key={t.key}
                type="button"
                role="tab"
                aria-selected={filter === t.key}
                className={`gl-tab ${filter === t.key ? "active" : ""}`}
                onClick={() => changeFilter(t.key)}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* GRID */}
          <div className="gl-grid">
            {list.map((item, index) => (
              <button
                type="button"
                className="gl-card"
                key={item.id}
                onClick={() => setOpenIndex(index)}
                aria-label={`Open ${item.title}`}
              >
                {visual(item, false)}
                <div className="gl-info">
                  <span className="gl-cat">{item.cat}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="page-section gl-cta-section">
        <div className="page-container gl-cta">
          <h2>Like what you see?</h2>
          <p>Book a free live demo and see all of it working for your restaurant.</p>
          <Link to="/contact" className="btn btn-primary">
            Book Free Demo →
          </Link>
        </div>
      </section>

      {/* LIGHTBOX */}
      {current && (
        <div className="gl-lightbox" onClick={close} role="dialog" aria-modal="true">
          <div className="gl-modal" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="gl-close" onClick={close} aria-label="Close">
              ✕
            </button>

            {visual(current, true)}

            <div className="gl-modal-info">
              <span className="gl-cat">{current.cat}</span>
              <h3>{current.title}</h3>
              <p>{current.text}</p>
              <small>
                {openIndex + 1} / {list.length}
              </small>
            </div>

            {list.length > 1 && (
              <>
                <button type="button" className="gl-nav gl-prev" onClick={prev} aria-label="Previous">
                  ‹
                </button>
                <button type="button" className="gl-nav gl-next" onClick={next} aria-label="Next">
                  ›
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}

export default Gallery;