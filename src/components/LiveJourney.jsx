
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./LiveJourney.css";

const IMG = "/images/gallery/";

const steps = [
  {
    key: "order",
    tab: "Scan & Order",
    icon: "📱",
    role: "Customer",
    moduleName: "Customer",
    path: "/modules/customer",
    title: "Guest scans the QR and orders",
    text: "The guest scans the table QR, sees the menu with categories, search and a Veg filter, adds dishes, writes notes for the chef and places the order from the cart.",
    points: [
      "Verified QR with the table already detected",
      "Categories, search and Veg filter",
      "A note for the chef on every dish",
    ],
    kind: "phones",
    shots: [
      {
        src: "customer-menu.webp",
        alt: "Customer QR menu",
      },
      {
        src: "customer-cart.webp",
        alt: "Customer cart review",
      },
    ],
  },
  {
    key: "accept",
    tab: "Manager Accepts",
    icon: "👨‍💼",
    role: "Manager",
    moduleName: "Manager",
    path: "/modules/manager",
    title: "Manager accepts the order",
    text: "The new order appears on Floor Control as a NEW ORDER card with the table, guest name, items and total. The manager taps Accept or Reject.",
    points: [
      "Live table counts: occupied, available, bill due",
      "Accept or Reject in one tap",
      "Instant Bill, Place Order and Assign Guest buttons",
    ],
    kind: "desktop",
    label: "Floor Control",
    shots: [
      {
        src: "manager-accept-order.webp",
        alt: "Manager accepting an order",
      },
    ],
  },
  {
    key: "kitchen",
    tab: "Kitchen Cooks",
    icon: "👨‍🍳",
    role: "Kitchen",
    moduleName: "Chef",
    path: "/modules/chef",
    title: "Kitchen cooks it on a live board",
    text: "Accepted orders land on Kitchen Command. The chef starts the dishes, watches the elapsed timer and marks the order ready.",
    points: [
      "New, Preparing and Ready columns",
      "Elapsed timer on every order",
      "Start All Prep and Mark All Ready",
    ],
    kind: "desktop",
    label: "Kitchen Command",
    shots: [
      {
        src: "kitchen-preparing.webp",
        alt: "Kitchen command preparing an order",
      },
    ],
  },
  {
    key: "serve",
    tab: "Waiter Serves",
    icon: "🛎️",
    role: "Waiter",
    moduleName: "Waiter",
    path: "/modules/waiter",
    title: "Waiter serves the table",
    text: "When the kitchen marks it ready, the Waiter Station shows the order under Ready to Serve with the table and guest name. The waiter delivers dish by dish or all at once.",
    points: [
      "Ready pickup counter with audio alerts",
      "Deliver one dish or Deliver All",
      "Floor tables with Take Order and Add Dishes",
    ],
    kind: "desktop",
    label: "Waiter Station",
    shots: [
      {
        src: "waiter-serve.webp",
        alt: "Waiter station ready to serve",
      },
    ],
  },
  {
    key: "track",
    tab: "Track & Bill",
    icon: "🧾",
    role: "Customer",
    moduleName: "Customer",
    path: "/modules/customer",
    title: "Guest tracks the order and gets the bill",
    text: "The guest follows the order from Placed to Served on their own phone. After the meal they see an itemised invoice and can download a PDF receipt.",
    points: [
      "Live status timeline for every order",
      "Request Final Bill or Order More",
      "Itemised invoice with a PDF receipt",
    ],
    kind: "phones",
    shots: [
      {
        src: "customer-track-order.webp",
        alt: "Customer tracking the order",
      },
      {
        src: "customer-bill.webp",
        alt: "Customer bill and receipt",
      },
    ],
  },
  {
    key: "admin",
    tab: "Owner Sees All",
    icon: "🛡️",
    role: "Admin",
    moduleName: "Admin",
    path: "/modules/admin",
    title: "The owner sees everything in one place",
    text: "Revenue, orders, active tables, staff and menu items sit on one dashboard with a 30-day revenue trend and the latest orders feed.",
    points: [
      "30-day revenue performance chart",
      "Staff, menu and table QR setup",
      "Recent orders live feed with status",
    ],
    kind: "desktop",
    label: "Admin Dashboard",
    shots: [
      {
        src: "admin-dashboard.webp",
        alt: "Admin dashboard",
      },
    ],
  },
];

function LiveJourney() {
  const [active, setActive] = useState(0);

  const s = steps[active];
  const isLast = active === steps.length - 1;

  return (
    <section className="section home-journey" id="journey">

      <div className="container">

        {/* SECTION HEADING */}

        <div className="section-heading">

          <span className="section-label">
            LIVE ORDER JOURNEY
          </span>

          <h2>
            Follow one order from the table to the bill
          </h2>

          <p>
            Real screens from the AnnSathi app. Click a step to see it.
          </p>

        </div>

        {/* STEP TABS */}

        <div className="lj-tabs" role="tablist">

          {steps.map((x, i) => (

            <button
              key={x.key}
              type="button"
              role="tab"
              aria-selected={active === i}
              aria-controls="lj-content"
              className={`lj-tab ${active === i ? "active" : ""}`}
              onClick={() => setActive(i)}
            >

              <b>{i + 1}</b>

              <span>{x.tab}</span>

            </button>

          ))}

        </div>

        {/* MAIN PANEL */}

        <div
          className="lj-panel"
          id="lj-content"
          key={s.key}
        >

          {/* CENTERED LARGE IMAGES */}

          <div className="lj-visual">

            {s.kind === "phones" ? (

              <div className="lj-phones">

                {s.shots.map((p) => (

                  <div className="lj-phone" key={p.src}>

                    <img
                      src={IMG + p.src}
                      alt={p.alt}
                      loading="lazy"
                    />

                  </div>

                ))}

              </div>

            ) : (

              <figure className="lj-frame">

                <div className="lj-bar">

                  <i></i>
                  <i></i>
                  <i></i>

                  <span>{s.label}</span>

                </div>

                <img
                  src={IMG + s.shots[0].src}
                  alt={s.shots[0].alt}
                  loading="lazy"
                />

              </figure>

            )}

          </div>

          {/* DESCRIPTION BELOW IMAGES */}

          <div className="lj-info">

            <span className="lj-role">
              {s.icon} {s.role}
            </span>

            <h3>
              {s.title}
            </h3>

            <p>
              {s.text}
            </p>

            {/* FEATURES */}

            <ul>

              {s.points.map((p) => (

                <li key={p}>
                  <span className="lj-check">✓</span>
                  {p}
                </li>

              ))}

            </ul>

            {/* ACTION BUTTONS */}

            <div className="lj-actions">

              <Link
                to={s.path}
                className="btn btn-primary"
              >
                Explore {s.moduleName} Module →
              </Link>

              <button
                type="button"
                className="btn btn-outline"
                onClick={() =>
                  setActive(isLast ? 0 : active + 1)
                }
              >
                {isLast ? "Start again ↺" : "Next step →"}
              </button>

            </div>

          </div>

        </div>

        {/* BOTTOM LINKS */}

        <div className="lj-more">

          <Link
            to="/how-it-works"
            className="btn btn-outline"
          >
            See Full Walkthrough →
          </Link>

          <Link
            to="/gallery"
            className="btn btn-outline"
          >
            Open Gallery →
          </Link>

        </div>

      </div>

    </section>
  );
}

export default LiveJourney;
