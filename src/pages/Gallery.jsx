import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../styles/pages/Gallery.css";

const images = [
  { src: "/images/gallery/guest-qr-menu.webp", title: "Guest QR Menu", text: "Guests scan, browse the menu and order from their phone." },
  { src: "/images/gallery/live-order-tracking.webp", title: "Live Order Tracking", text: "Track every stage of the order and pay by UPI." },
  { src: "/images/gallery/table-management.webp", title: "Table Management", text: "See free, busy and reserved tables at a glance." },
  { src: "/images/gallery/order-taking.webp", title: "Order Taking", text: "Waiters punch orders in seconds, with special notes." },
  { src: "/images/gallery/kitchen-display.webp", title: "Kitchen Display", text: "All orders on one screen with timers, no paper slips." },
  { src: "/images/gallery/order-queue.webp", title: "Order Queue", text: "Orders line up in arrival order, with sold-out control." },
  { src: "/images/gallery/sales-dashboard.webp", title: "Sales Dashboard", text: "Live sales, orders and best-selling dishes." },
  { src: "/images/gallery/inventory-alerts.webp", title: "Inventory Alerts", text: "Low-stock warnings before ingredients run out." },
  { src: "/images/gallery/branch-management.webp", title: "Branch Management", text: "Control every outlet from one login." },
  { src: "/images/gallery/roles-permissions.webp", title: "Roles & Permissions", text: "Decide what each person can see and do." },
];

function Gallery() {
  const [openIndex, setOpenIndex] = useState(null);

  const close = () => setOpenIndex(null);
  const next = () => setOpenIndex((i) => (i + 1) % images.length);
  const prev = () => setOpenIndex((i) => (i - 1 + images.length) % images.length);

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
  }, [openIndex]);

  const isOpen = openIndex !== null;
  useEffect(() => {
    if (!isOpen) return undefined;
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = old;
    };
  }, [isOpen]);

  const current = isOpen ? images[openIndex] : null;

  return (
    <>
      <section className="page-hero">
        <span className="section-label">GALLERY</span>
        <h1>
          A look inside <span>AnnSathi</span>
        </h1>
        <p>Screens from the guest's phone to the owner's dashboard.</p>
      </section>

      <section className="page-section">
        <div className="page-container">
          <div className="gl-grid">
            {images.map((img, index) => (
              <figure className="gl-item" key={img.src}>
                <button
                  type="button"
                  className="gl-thumb"
                  onClick={() => setOpenIndex(index)}
                  aria-label={`Open ${img.title}`}
                >
                  <img src={img.src} alt={img.title} loading="lazy" />
                  <span className="gl-zoom">Click to enlarge</span>
                </button>
                <figcaption>
                  <b>{img.title}</b>
                  <span>{img.text}</span>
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
          <button type="button" className="gl-close" onClick={close} aria-label="Close">
            ✕
          </button>

          <button
            type="button"
            className="gl-nav gl-prev"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            aria-label="Previous"
          >
            ‹
          </button>

          <div className="gl-view" onClick={(e) => e.stopPropagation()}>
            <img className="gl-big" src={current.src} alt={current.title} />
            <div className="gl-cap">
              <b>{current.title}</b>
              <span>{current.text}</span>
              <small>
                {openIndex + 1} / {images.length}
              </small>
            </div>
          </div>

          <button
            type="button"
            className="gl-nav gl-next"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            aria-label="Next"
          >
            ›
          </button>
        </div>
      )}
    </>
  );
}

export default Gallery;