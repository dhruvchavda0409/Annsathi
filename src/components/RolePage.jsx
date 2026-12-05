import React from "react";
import { Link } from "react-router-dom";
import "../styles/pages/RolesPage.css";

const roles = [
  {
    icon: "🧑",
    name: "Customer",
    tag: "Guest self-service",
    title: "Scan, order and pay from the table",
    text: "Guests scan a QR code, see the menu on their phone, order food, track it live and ask for the bill, without waiting for anyone.",
    points: ["Visual menu with photos", "Live order tracking", "Call waiter in one tap", "Pay by UPI QR"],
    path: "/modules/customer",
  },
  {
    icon: "🛎️",
    name: "Waiter",
    tag: "Mobile service",
    title: "Take orders without running to the kitchen",
    text: "Waiters punch orders on a phone or tablet, send them straight to the kitchen and get an alert when food is ready.",
    points: ["Table-wise order taking", "Add items to running orders", "Kitchen-ready alerts", "Print or share the bill"],
    path: "/modules/waiter",
  },
  {
    icon: "👨‍🍳",
    name: "Chef",
    tag: "Kitchen display",
    title: "No paper slips, no shouting",
    text: "Orders appear on the kitchen screen with timers and customer notes. One tap tells the waiter the dish is ready.",
    points: ["Live order queue with timers", "Special instructions visible", "Mark dishes ready", "Mark sold-out items"],
    path: "/modules/chef",
  },
  {
    icon: "👨‍💼",
    name: "Manager",
    tag: "Daily operations",
    title: "Run the day with live numbers",
    text: "Managers watch sales, staff and stock in one place, so problems are caught before they hurt business.",
    points: ["Live sales and order count", "Low-stock alerts", "Staff and shift overview", "Daily reports"],
    path: "/modules/manager",
  },
  {
    icon: "🛡️",
    name: "Admin",
    tag: "Control center",
    title: "Control every branch from one login",
    text: "Admins manage branches, staff accounts, the menu and system settings, with the right permission for every role.",
    points: ["Multi-branch management", "Roles and permissions", "Menu and price control", "Reports and analytics"],
    path: "/modules/admin",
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
  return (
    <>
      <section className="page-hero">
        <span className="section-label">ROLES</span>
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
              <div className="rp-visual">
                <span className="rp-big-icon">{r.icon}</span>
                <b>{r.name}</b>
                <small>{r.tag}</small>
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
    </>
  );
}

export default RolesPage;