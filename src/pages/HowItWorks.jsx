import React from "react";
import { Link } from "react-router-dom";
import "../styles/pages/HowItWorks.css";

const steps = [
  {
    icon: "⚙️",
    role: "Admin",
    title: "Set up your restaurant",
    text: "Add your menu, tables, staff accounts and branches. Set roles so everyone sees only what they need.",
    points: ["Menu and prices", "Tables and QR codes", "Staff roles"],
  },
  {
    icon: "📱",
    role: "Customer",
    title: "Guest scans and orders",
    text: "Guests scan the table QR, browse the menu on their phone and place the order without waiting for anyone.",
    points: ["Visual menu", "Special instructions", "Call waiter button"],
  },
  {
    icon: "👨‍🍳",
    role: "Chef",
    title: "Kitchen receives it live",
    text: "The order appears instantly on the kitchen screen with a timer. The chef marks each dish as preparing or ready.",
    points: ["Live order queue", "Timers", "Sold-out control"],
  },
  {
    icon: "🛎️",
    role: "Waiter",
    title: "Waiter serves the table",
    text: "The waiter gets an alert when food is ready, serves it and adds more items to the same table if needed.",
    points: ["Ready alerts", "Table-wise orders", "Add items anytime"],
  },
  {
    icon: "📊",
    role: "Manager",
    title: "Bill, payment and reports",
    text: "Generate the bill, take payment and watch sales, stock and staff activity on one live dashboard.",
    points: ["GST-ready bill", "UPI QR payment", "Daily reports"],
  },
];

const before = [
  "Paper slips get lost or misread",
  "Waiters run to the kitchen again and again",
  "Wrong orders and long waiting",
  "Sales known only at end of the day",
];

const after = [
  "Orders go digital, straight to the kitchen",
  "Instant alert when food is ready",
  "Fewer mistakes, faster service",
  "Live sales and stock reports",
];

function HowItWorks() {
  return (
    <>
      <section className="page-hero">
        <span className="section-label">HOW IT WORKS</span>
        <h1>
          From table to bill in <span>5 simple steps</span>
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