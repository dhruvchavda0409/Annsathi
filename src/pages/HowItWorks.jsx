import React from "react";
import { Link } from "react-router-dom";
import "../styles/pages/HowItWorks.css";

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

const steps = [
  {
    icon: "⚙️",
    role: "Admin",
    title: "Set up your restaurant",
    text: "Add your menu, create tables and print their QR codes, and add staff accounts. Every role sees only the screens it needs.",
    points: ["Menu and inventory", "Tables and QR setup", "Staff roles"],
  },
  {
    icon: "📱",
    role: "Customer",
    title: "Guest scans the QR and orders",
    text: "The guest scans the table QR, enters a name and browses the menu on their own phone. They add dishes, write notes for the chef and place the order.",
    points: ["Verified QR for the right table", "Search and veg filter", "Note for every dish"],
  },
  {
    icon: "👨‍💼",
    role: "Manager",
    title: "Manager accepts the order",
    text: "The new table order appears on Floor Control with the table, guest name and amount. The manager accepts or rejects it in one tap.",
    points: ["Accept or Reject", "Instant Bill and Place Order", "Live table status"],
  },
  {
    icon: "👨‍🍳",
    role: "Chef",
    title: "Kitchen cooks it live",
    text: "The accepted order lands on Kitchen Command. The chef starts the dishes, watches the timer and progress, and marks them ready.",
    points: ["Start All Prep", "Timer and progress bar", "Mark All Ready"],
  },
  {
    icon: "🛎️",
    role: "Waiter",
    title: "Waiter serves the table",
    text: "The waiter gets an alert the moment dishes are ready, delivers them and marks the order delivered. For a free table, they can take an order too.",
    points: ["Ready to serve alert", "Deliver one dish or all", "Take Order and Add Dishes"],
  },
  {
    icon: "🧾",
    role: "Customer",
    title: "Track, get the bill and pay",
    text: "The guest follows the order live, calls the waiter if needed and requests the final bill. After payment, the itemised invoice can be downloaded as a PDF.",
    points: ["Live order tracking", "Request Final Bill", "PDF receipt"],
  },
];

const before = [
  "Paper slips get lost or misread",
  "Waiters run to the kitchen again and again",
  "Wrong orders and long waiting",
  "Sales known only at end of the day",
];

const after = [
  "Guests order by scanning a QR, no app to install",
  "The manager approves and the kitchen sees it instantly",
  "Waiters get an alert when food is ready",
  "Live sales and orders on the admin dashboard",
];

function HowItWorks() {
  return (
    <>
      <section className="page-hero">
        <span className="section-label" style={labelStyle}>
          HOW IT WORKS
        </span>
        <h1>
          From table to bill in <span>6 simple steps</span>
        </h1>
        <p>
          See how every person in your restaurant stays connected, from the
          guest at the table to the owner at the dashboard.
        </p>
      </section>

      {/* TIMELINE */}
      <section className="page-section">
        <div className="page-container">
          <ol className="hw-timeline">
            {steps.map((s, i) => (
              <li className="hw-step" key={s.title}>
                <span className="hw-dot">{i + 1}</span>

                <div className="hw-card">
                  <div className="hw-top">
                    <span className="hw-icon">{s.icon}</span>
                    <span className="hw-role">{s.role}</span>
                  </div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <ul>
                    {s.points.map((p) => (
                      <li key={p}>✓ {p}</li>
                    ))}
                  </ul>
                </div>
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
            <p>The same restaurant, a much calmer day.</p>
          </div>

          <div className="hw-compare">
            <div className="hw-box hw-before">
              <h3>😓 Without AnnSathi</h3>
              <ul>
                {before.map((t) => (
                  <li key={t}>✕ {t}</li>
                ))}
              </ul>
            </div>

            <div className="hw-box hw-after">
              <h3>😊 With AnnSathi</h3>
              <ul>
                {after.map((t) => (
                  <li key={t}>✓ {t}</li>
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
          <p>Book a free 15-minute demo and we will walk you through it.</p>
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
