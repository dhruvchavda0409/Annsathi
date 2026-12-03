import React from "react";
import { Link } from "react-router-dom";
import "./AdminModule.css";

const features = [
  { icon: "📊", title: "Dashboard", text: "See sales, orders and staff activity of the whole restaurant in one place." },
  { icon: "👥", title: "User Management", text: "Add, edit or remove staff accounts for managers, chefs and waiters." },
  { icon: "🍽️", title: "Menu Management", text: "Create categories, add dishes, set prices and mark items available or sold out." },
  { icon: "🔐", title: "Roles & Permissions", text: "Control what each role can see and do inside the system." },
  { icon: "📈", title: "Reports & Analytics", text: "Daily, weekly and monthly reports on revenue, popular dishes and peak hours." },
  { icon: "⚙️", title: "System Settings", text: "Set restaurant details, tax, tables and payment options." },
];

const steps = [
  { title: "Login", text: "Admin signs in with a secure account." },
  { title: "Set up", text: "Add menu items, tables and staff members." },
  { title: "Monitor", text: "Track live orders and performance on the dashboard." },
  { title: "Improve", text: "Use reports to make better business decisions." },
];

function AdminModule() {
  return (
    <>
      <section className="page-hero">
        <h1>Admin <span>Module</span></h1>
        <p>
          The control center of Annasathi. The admin manages staff, menu,
          settings and reports for the entire restaurant.
        </p>
      </section>

      <section className="page-section">
        <div className="page-container">
          <div className="section-heading">
            <h2>What the Admin Can Do</h2>
            <p>Everything needed to run the restaurant system smoothly.</p>
          </div>

          <div className="app-grid">
            {features.map((item) => (
              <div className="common-card admin-card" key={item.title}>
                <span className="admin-icon">{item.icon}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section admin-steps-section">
        <div className="page-container">
          <div className="section-heading">
            <h2>How It Works for Admin</h2>
          </div>

          <div className="admin-steps">
            {steps.map((s, i) => (
              <div className="admin-step" key={s.title}>
                <span className="admin-step-number">{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="page-container admin-cta">
          <h2>Explore other modules</h2>
          <p>See how Customer, Waiter, Chef and Manager modules work together.</p>
          <Link to="/modules" className="app-btn">← Back to All Modules</Link>
        </div>
      </section>
    </>
  );
}

export default AdminModule;