import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./RoleTabs.css";

const roles = [
  {
    key: "customer",
    label: "Customer",
    icon: "🧑",
    badge: "Guest Self-Service",
    title: "Scan, order and pay from the table",
    desc: "Guests scan a QR code, see the menu on their phone, order food, track it live and ask for the bill.",
    points: ["Visual menu with photos", "Live order tracking", "Call waiter in one tap"],
    path: "/modules/customer",
    mockTitle: "Guest Mobile QR View",
    mock: (
      <div className="rt-card">
        <div className="rt-head">
          <span className="rt-avatar">🍲</span>
          <div>
            <b>Table T-04 • Welcome!</b>
            <small>Spice Symphony Restaurant</small>
          </div>
        </div>
        <div className="rt-row"><span>Dal Makhani</span><b>₹220</b></div>
        <div className="rt-row"><span>Butter Naan x2</span><b>₹100</b></div>
        <div className="rt-row"><span>Sweet Lassi</span><b>₹300</b></div>
        <div className="rt-row rt-total"><span>Cart (3 items)</span><b>₹620</b></div>
        <div className="rt-actions">
          <span className="rt-btn rt-btn-primary">Place Order</span>
          <span className="rt-btn">Call Waiter</span>
        </div>
      </div>
    ),
  },
  {
    key: "waiter",
    label: "Waiter",
    icon: "🛎️",
    badge: "Mobile Service",
    title: "Take orders without running to the kitchen",
    desc: "Waiters punch orders on a phone or tablet, send them straight to the kitchen and get an alert when food is ready.",
    points: ["Table-wise order taking", "Add items to running orders", "Kitchen-ready alerts"],
    path: "/modules/waiter",
    mockTitle: "Waiter Mobile Assistant",
    mock: (
      <div className="rt-card">
        <div className="rt-head rt-between">
          <b>Table T-07 Service</b>
          <span className="rt-pill">6 Guests</span>
        </div>
        <div className="rt-actions">
          <span className="rt-btn rt-btn-primary">+ Add Items</span>
          <span className="rt-btn">Print Bill</span>
        </div>
        <div className="rt-alert">
          <span>🔔 T-02 Kitchen Ready! Pick up order.</span>
          <small>Now</small>
        </div>
        <div className="rt-row"><span>T-05 • 2 items pending</span><b>Cooking</b></div>
      </div>
    ),
  },
  {
    key: "chef",
    label: "Chef",
    icon: "👨‍🍳",
    badge: "Kitchen Display",
    title: "No paper slips, no shouting",
    desc: "Orders appear on the kitchen screen with timers and customer notes. One tap tells the waiter the dish is ready.",
    points: ["Live order queue with timers", "Special instructions visible", "Mark sold-out dishes"],
    path: "/modules/chef",
    mockTitle: "Kitchen Display System",
    mock: (
      <div className="rt-card rt-dark">
        <div className="rt-head rt-between">
          <b>KOT #108 • Table T-03</b>
          <span className="rt-timer">Timer 06:12</span>
        </div>
        <div className="rt-row"><span>1x Butter Paneer (Extra Spicy)</span><b className="rt-green">Preparing</b></div>
        <div className="rt-row"><span>2x Tandoori Roti</span><b className="rt-green">Ready</b></div>
        <div className="rt-actions">
          <span className="rt-btn rt-btn-primary rt-full">Mark All Ready & Call Waiter</span>
        </div>
      </div>
    ),
  },
  {
    key: "manager",
    label: "Manager",
    icon: "👨‍💼",
    badge: "Daily Operations",
    title: "Run the day with live numbers",
    desc: "Managers watch sales, staff and stock in one place, so problems are caught before they hurt business.",
    points: ["Live sales and order count", "Low-stock alerts", "Staff and shift overview"],
    path: "/modules/manager",
    mockTitle: "Manager Dashboard",
    mock: (
      <div className="rt-card">
        <div className="rt-stats">
          <div><small>Today's Sales</small><b>₹48.5K</b></div>
          <div><small>Orders</small><b>248</b></div>
        </div>
        <div className="rt-row"><span>⚠️ Low stock: Paneer</span><b>2 kg</b></div>
        <div className="rt-row"><span>⚠️ Low stock: Cooking oil</span><b>3 L</b></div>
        <div className="rt-row"><span>Staff on shift</span><b>8</b></div>
      </div>
    ),
  },
  {
    key: "admin",
    label: "Admin",
    icon: "🛡️",
    badge: "Control Center",
    title: "Control every branch from one login",
    desc: "Admins manage branches, staff accounts, menu and system settings, with the right permission for every role.",
    points: ["Multi-branch management", "Roles and permissions", "Reports and analytics"],
    path: "/modules/admin",
    mockTitle: "Admin Console",
    mock: (
      <div className="rt-card">
        <div className="rt-row"><span>📍 Ahmedabad (Main)</span><b className="rt-green">Active</b></div>
        <div className="rt-row"><span>📍 Surat Branch</span><b className="rt-green">Active</b></div>
        <div className="rt-row"><span>📍 Rajkot Branch</span><b className="rt-amber">Setting up</b></div>
        <div className="rt-row rt-total"><span>Staff accounts</span><b>24</b></div>
      </div>
    ),
  },
];

function RoleTabs() {
  const [active, setActive] = useState("customer");
  const role = roles.find((r) => r.key === active);

  return (
    <section className="page-section rt-section" id="roles">
      <div className="page-container">
        <div className="section-heading">
          <span className="section-label">ONE SYSTEM, FIVE ROLES</span>
          <h2>Every person gets their own screen</h2>
          <p>Click a role to see what they see.</p>
        </div>

        <div className="rt-tabs" role="tablist" aria-label="Restaurant roles">
          {roles.map((r) => (
            <button
              key={r.key}
              type="button"
              role="tab"
              aria-selected={active === r.key}
              className={`rt-tab ${active === r.key ? "active" : ""}`}
              onClick={() => setActive(r.key)}
            >
              <span>{r.icon}</span> {r.label}
            </button>
          ))}
        </div>

        <div className="rt-panel" role="tabpanel" key={role.key}>
          <div className="rt-info">
            <span className="rt-badge">{role.badge}</span>
            <h3>{role.title}</h3>
            <p>{role.desc}</p>
            <ul>
              {role.points.map((p) => (
                <li key={p}>✓ {p}</li>
              ))}
            </ul>
            <Link to={role.path} className="btn btn-primary">
              Explore {role.label} Module →
            </Link>
          </div>

          <div className="rt-window">
            <div className="rt-window-bar">
              <i></i><i></i><i></i>
              <span>{role.mockTitle}</span>
            </div>
            <div className="rt-window-body">{role.mock}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default RoleTabs;