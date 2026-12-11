import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../styles/pages/Gallery.css";

const B = "/images/gallery/";

/* Naya screenshot add karna ho to section ke items mein ek object jod do.
   thumb = card ka zoomed crop (optional), src = poora screenshot */
const sections = [
  {
    role: "Customer",
    note: "Mobile web · guest scans the table QR",
    layout: "phone",
    items: [
      {
        src: B + "customer-login.webp",
        title: "Scan QR & Get Started",
        text: "The guest lands on a verified page for their table and enters a name to begin.",
        points: ["Verified QR badge with restaurant and table", "Table and capacity detected automatically", "Name required, phone number optional"],
      },
      {
        src: B + "customer-menu.webp",
        title: "Browse the Menu",
        text: "A clean menu with categories, search and a veg filter.",
        points: ["Category sidebar with dish counts", "Photo, price and one-tap ADD", "Search dishes and filter veg only"],
      },
      {
        src: B + "customer-cart.webp",
        title: "Review & Place Order",
        text: "The guest checks the cart and sends the order straight to the kitchen.",
        points: ["Change quantity or remove any dish", "Add a note for each dish, e.g. less spicy", "Total amount shown with Place Order button"],
      },
      {
        src: B + "customer-track-order.webp",
        title: "Live Order Tracking",
        text: "Every stage of the order is visible in real time.",
        points: ["Placed, accepted, cooking, ready and served", "Status of each dish in the order", "Call the waiter, request the bill or order more"],
      },
      {
        src: B + "customer-bill.webp",
        title: "Bill & Receipt",
        text: "An itemised invoice that the guest can download after payment.",
        points: ["Dish-wise quantity and price", "Grand total with paid and settled status", "Download the official PDF receipt"],
      },
    ],
  },
  {
    role: "Waiter",
    note: "Waiter Station · floor and service",
    layout: "wide",
    items: [
      {
        src: B + "waiter-tables.webp",
        thumb: B + "waiter-tables-thumb.webp",
        title: "Table Management",
        text: "The waiter sees every table and can take an order in one tap.",
        points: ["Ready pickup, table calls, occupied and served counters", "Available and occupied tables at a glance", "Take Order for a free table, Add Dishes for a running one"],
      },
      {
        src: B + "waiter-serve.webp",
        thumb: B + "waiter-serve-thumb.webp",
        title: "Serve Ready Orders",
        text: "The waiter is alerted the moment the kitchen marks dishes ready.",
        points: ["Ready to Serve tab with guest and table name", "Deliver each dish or Deliver All", "Mark Delivered to Table closes the order"],
      },
    ],
  },
  {
    role: "Kitchen",
    note: "Kitchen Command · chef screen",
    layout: "wide",
    items: [
      {
        src: B + "kitchen-new-order.webp",
        thumb: B + "kitchen-new-order-thumb.webp",
        title: "New Orders",
        text: "Incoming orders appear instantly, with no paper slips.",
        points: ["Live counters: total, preparing, ready, served", "Order number, table and time received", "Start each dish or Start All Prep"],
      },
      {
        src: B + "kitchen-preparing.webp",
        thumb: B + "kitchen-preparing-thumb.webp",
        title: "Preparing",
        text: "The chef tracks cooking progress for every dish.",
        points: ["Elapsed timer for each order", "Progress bar showing dishes done", "Mark each dish ready or Mark All Ready"],
      },
      {
        src: B + "kitchen-ready.webp",
        thumb: B + "kitchen-ready-thumb.webp",
        title: "Ready for Delivery",
        text: "Finished dishes move to Ready and the waiter is notified.",
        points: ["Order moved to READY confirmation", "Wait time shown until delivery", "Undo if a dish was marked by mistake"],
      },
    ],
  },
  {
    role: "Manager",
    note: "Floor Control · live POS",
    layout: "wide",
    items: [
      {
        src: B + "manager-accept-order.webp",
        thumb: B + "manager-accept-order-thumb.webp",
        title: "Accept or Reject Orders",
        text: "New table orders wait for the manager's approval before they reach the kitchen.",
        points: ["New order card with table, guest and amount", "Accept or Reject in one tap", "Instant Bill, Place Order and Assign Guest shortcuts"],
      },
      {
        src: B + "manager-floor-control.webp",
        thumb: B + "manager-floor-control-thumb.webp",
        title: "Floor Control",
        text: "A live view of every table and the parcel queue.",
        points: ["Occupied, available, bill due and cleaning counters", "Table cards with capacity and status", "Staff, menu, inventory, QR setup and invoices in the menu"],
      },
    ],
  },
  {
    role: "Admin",
    note: "Admin dashboard · owner view",
    layout: "wide",
    items: [
      {
        src: B + "admin-dashboard.webp",
        thumb: B + "admin-dashboard-thumb.webp",
        title: "Admin Dashboard",
        text: "Revenue, orders and staff activity of the whole business in one place.",
        points: ["Today's revenue, orders, active tables, staff and menu items", "30-day revenue trend chart", "Recent orders live feed with status and time"],
      },
    ],
  },
];

/* flat list for the lightbox arrows */
const all = sections.flatMap((s) => s.items.map((i) => ({ ...i, role: s.role })));

function Gallery() {
  const [openIndex, setOpenIndex] = useState(null);

  const close = () => setOpenIndex(null);
  const next = () => setOpenIndex((i) => (i + 1) % all.length);
  const prev = () => setOpenIndex((i) => (i - 1 + all.length) % all.length);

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

  const current = isOpen ? all[openIndex] : null;
  const indexOf = (src) => all.findIndex((i) => i.src === src);

  return (
    <>
      <section className="page-hero">
        <span className="section-label">GALLERY</span>
        <h1>
          A look inside <span>AnnSathi</span>
        </h1>
        <p>Real screens from every role, from the guest's phone to the owner's dashboard.</p>
      </section>

      {sections.map((sec) => (
        <section className="page-section gl-section" key={sec.role}>
          <div className="page-container">
            <div className="gl-head">
              <h2>{sec.role}</h2>
              <span>{sec.note}</span>
            </div>

            <div className={`gl-grid gl-${sec.layout}`}>
              {sec.items.map((item) => (
                <figure className="gl-item" key={item.src}>
                  <button
                    type="button"
                    className="gl-thumb"
                    onClick={() => setOpenIndex(indexOf(item.src))}
                    aria-label={`Open ${item.title}`}
                  >
                    <img src={item.thumb || item.src} alt={item.title} loading="lazy" />
                    <span className="gl-zoom">Click to enlarge</span>
                  </button>
                  <figcaption>
                    <b>{item.title}</b>
                    <p>{item.text}</p>
                    <ul>
                      {item.points.map((p) => (
                        <li key={p}>✓ {p}</li>
                      ))}
                    </ul>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      ))}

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
              <span className="gl-role">{current.role}</span>
              <b>{current.title}</b>
              <span>{current.text}</span>
              <small>
                {openIndex + 1} / {all.length}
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