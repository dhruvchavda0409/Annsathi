
import React from "react";
import { Link } from "react-router-dom";
import PhoneShots from "../components/PhoneShots";
import "../styles/pages/HowItWorks.css";

/* Image folder */
const G = "/images/gallery/";

/* Section label styling */
const labelStyle = {
  display: "inline-block",
  padding: "10px 24px",
  borderRadius: "999px",
  fontSize: "15px",
  fontWeight: 800,
  letterSpacing: "0.5px",
  background: "#fff1e6",
  color: "#ea580c",
  border: "1.5px solid #f97316",
  boxShadow: "0 4px 14px rgba(249, 115, 22, 0.20)",
  cursor: "default",
};

/* Six steps of AnnSathi */
const steps = [
  {
    icon: "⚙️",
    role: "Admin",
    title: "Set up your restaurant",
    text: "Add your menu, create tables and print their QR codes, and add staff accounts. Every role sees only the screens it needs.",
    points: ["Menu and inventory", "Tables and QR setup", "Staff roles"],
    kind: "browser",
    barTitle: "Admin Dashboard",
    shots: [
      {
        src: G + "admin-dashboard.webp",
        alt: "Admin dashboard with revenue, orders and staff",
        label: "Admin dashboard",
      },
    ],
  },
  {
    icon: "📱",
    role: "Customer",
    title: "Guest scans the QR and orders",
    text: "The guest scans the table QR, enters a name and browses the menu on their own phone. They add dishes, write notes for the chef and place the order.",
    points: [
      "Verified QR for the right table",
      "Search and veg filter",
      "Note for every dish",
    ],
    kind: "phone",
    shots: [
      {
        src: G + "customer-welcome.webp",
        alt: "Guest scans the QR and enters a name",
        label: "Scan & start",
      },
      {
        src: G + "customer-menu.webp",
        alt: "Guest browses the menu",
        label: "Menu",
      },
      {
        src: G + "customer-cart.webp",
        alt: "Guest reviews the cart",
        label: "Cart",
      },
    ],
  },
  {
    icon: "👨‍💼",
    role: "Manager",
    title: "Manager accepts the order",
    text: "The new table order appears on Floor Control with the table, guest name and amount. The manager accepts or rejects it in one tap.",
    points: [
      "Accept or Reject",
      "Instant Bill and Place Order",
      "Live table status",
    ],
    kind: "browser",
    barTitle: "Floor Control",
    shots: [
      {
        src: G + "manager-accept-order.webp",
        alt: "Manager accepts a new table order",
        label: "Accept order",
      },
    ],
  },
  {
    icon: "👨‍🍳",
    role: "Chef",
    title: "Kitchen cooks it live",
    text: "The accepted order lands on Kitchen Command. The chef starts the dishes, watches the timer and progress, and marks them ready.",
    points: [
      "Start All Prep",
      "Timer and progress bar",
      "Mark All Ready",
    ],
    kind: "browser",
    barTitle: "Kitchen Command",
    shots: [
      {
        src: G + "kitchen-new-order.webp",
        alt: "New order in the kitchen",
        label: "New order",
      },
      {
        src: G + "kitchen-preparing.webp",
        alt: "Order being prepared",
        label: "Cooking",
      },
      {
        src: G + "kitchen-order-ready.webp",
        alt: "Order moved to ready",
        label: "Ready",
      },
    ],
  },
  {
    icon: "🛎️",
    role: "Waiter",
    title: "Waiter serves the table",
    text: "The waiter gets an alert the moment dishes are ready, delivers them and marks the order delivered. For a free table, they can take an order too.",
    points: [
      "Ready to serve alert",
      "Deliver one dish or all",
      "Take Order and Add Dishes",
    ],
    kind: "browser",
    barTitle: "Waiter Station",
    shots: [
      {
        src: G + "waiter-serve.webp",
        alt: "Waiter delivers ready dishes",
        label: "Ready to serve",
      },
    ],
  },
  {
    icon: "🧾",
    role: "Customer",
    title: "Track, get the bill and pay",
    text: "The guest follows the order live, calls the waiter if needed and requests the final bill. After payment, the itemised invoice can be downloaded as a PDF.",
    points: [
      "Live order tracking",
      "Request Final Bill",
      "PDF receipt",
    ],
    kind: "phone",
    shots: [
      {
        src: G + "customer-track-order.webp",
        alt: "Guest tracks the order live",
        label: "Track order",
      },
      {
        src: G + "customer-bill.webp",
        alt: "Invoice and payment method",
        label: "Invoice & pay",
      },
      {
        src: G + "customer-bill-paid.webp",
        alt: "Bill settled",
        label: "Bill settled",
      },
      {
        src: G + "customer-receipt.webp",
        alt: "PDF receipt",
        label: "PDF receipt",
      },
    ],
  },
];

/* Before AnnSathi */
const before = [
  "Paper slips get lost or misread",
  "Waiters run to the kitchen again and again",
  "Wrong orders and long waiting",
  "Sales known only at end of the day",
];

/* After AnnSathi */
const after = [
  "Guests order by scanning a QR, no app to install",
  "The manager approves and the kitchen sees it instantly",
  "Waiters get an alert when food is ready",
  "Live sales and orders on the admin dashboard",
];

/* Step images */
function StepMedia({ step }) {
  if (step.kind === "phone") {
    return (
      <div className="hw-media">
        <div className="hw-phone">
          <PhoneShots
            shots={step.shots}
            ratio="1100 / 1595"
            interval={3200}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="hw-media">
      <div className="hw-browser">
        <div className="hw-bar">
          <i></i>
          <i></i>
          <i></i>
          <span>{step.barTitle}</span>
        </div>

        <PhoneShots
          shots={step.shots}
          ratio="11 / 5"
          interval={3200}
        />
      </div>
    </div>
  );
}

/* Main component */
function HowItWorks() {
  return (
    <>
      {/* HERO */}
      <section className="page-hero">
        <span className="section-label" style={labelStyle}>
          HOW IT WORKS
        </span>

        <h1>
          From table to bill in <span>6 simple steps</span>
        </h1>

        <p>
          See how every person in your restaurant stays connected,
          from the guest at the table to the owner at the dashboard.
        </p>
      </section>

      {/* TIMELINE */}
      <section className="page-section">
        <div className="page-container">
          <ol className="hw-timeline">
            {steps.map((s, i) => (
              <li className="hw-step" key={s.title}>

                <span className="hw-dot">
                  {i + 1}
                </span>

                {/* STEP DESCRIPTION */}
                <div className="hw-card">
                  <div className="hw-top">
                    <span className="hw-icon">
                      {s.icon}
                    </span>

                    <span className="hw-role">
                      {s.role}
                    </span>
                  </div>

                  <h3>{s.title}</h3>

                  <p>{s.text}</p>

                  <ul>
                    {s.points.map((p) => (
                      <li key={p}>
                        ✓ {p}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* STEP IMAGE */}
                <StepMedia step={s} />

              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* BEFORE / AFTER */}
      <section className="page-section hw-compare-section">
        <div className="page-container">

          <div className="section-heading">
            <h2>Life before and after AnnSathi</h2>
            <p>
              The same restaurant, a much calmer day.
            </p>
          </div>

          <div className="hw-compare">

            <div className="hw-box hw-before">
              <h3>😓 Without AnnSathi</h3>

              <ul>
                {before.map((t) => (
                  <li key={t}>
                    ✕ {t}
                  </li>
                ))}
              </ul>
            </div>

            <div className="hw-box hw-after">
              <h3>😊 With AnnSathi</h3>

              <ul>
                {after.map((t) => (
                  <li key={t}>
                    ✓ {t}
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="page-section">
        <div className="page-container hw-cta">

          <h2>Want to see it live?</h2>

          <p>
            Book a free 15-minute demo and we will walk you through it.
          </p>

          <div className="hw-cta-buttons">
            <Link to="/contact" className="btn btn-primary">
              Book Free Demo →
            </Link>

            <Link to="/modules" className="btn btn-outline">
              Explore Modules
            </Link>
          </div>

        </div>
      </section>
    </>
  );
}

export default HowItWorks;
