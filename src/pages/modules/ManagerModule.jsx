import React from "react";
import { Link } from "react-router-dom";
import "./ManagerModule.css";

const features = [
  { icon: "👥", title: "Staff Management", text: "Add staff, set shifts and track attendance for waiters and chefs." },
  { icon: "📦", title: "Inventory Control", text: "Track ingredients, get low-stock alerts and avoid wastage." },
  { icon: "📈", title: "Sales Reports", text: "Daily, weekly and monthly reports on revenue and best-selling dishes." },
  { icon: "🧾", title: "Order Monitoring", text: "Watch live orders from all tables and check delays." },
  { icon: "🏷️", title: "Offers & Discounts", text: "Create offers and discounts to bring more customers." },
  { icon: "⭐", title: "Customer Feedback", text: "Read reviews and ratings to improve food and service." },
];

const responsibilities = [
  "Plan staff shifts",
  "Check daily sales",
  "Refill inventory",
  "Review customer feedback",
];

function ManagerModule() {
  return (
    <>
      <section className="page-hero">
        <h1>
          Manager <span>Module</span>
        </h1>
        <p>
          Helps the manager run daily restaurant operations, staff, inventory
          and sales from one dashboard.
        </p>
      </section>

      <section className="page-section">
        <div className="page-container">
          <div className="section-heading">
            <h2>What the Manager Can Do</h2>
            <p>Full control over daily restaurant operations.</p>
          </div>

          <div className="app-grid">
            {features.map((item) => (
              <div className="common-card manager-card" key={item.title}>
                <span className="manager-icon">{item.icon}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section manager-day-section">
        <div className="page-container">
          <div className="section-heading">
            <h2>A Manager's Day</h2>
            <p>Simple daily tasks, made easy.</p>
          </div>

          <ol className="manager-day">
            {responsibilities.map((text, i) => (
              <li key={text}>
                <span className="manager-number">{i + 1}</span>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="page-section">
        <div className="page-container manager-cta">
          <h2>Explore other modules</h2>
          <p>See how the manager works with the chef, waiter and admin.</p>
          <Link to="/modules" className="app-btn">
            ← Back to All Modules
          </Link>
        </div>
      </section>
    </>
  );
}

export default ManagerModule;