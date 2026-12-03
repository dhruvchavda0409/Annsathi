import React from "react";
import { Link } from "react-router-dom";
import "./ChefModule.css";

const features = [
  { icon: "🖥️", title: "Kitchen Display", text: "See all incoming orders on one screen, with no paper slips." },
  { icon: "📋", title: "Order Queue", text: "Orders are lined up in the order they arrive, so nothing is missed." },
  { icon: "🔥", title: "Food Preparation", text: "Mark each dish as preparing so the waiter knows the progress." },
  { icon: "✅", title: "Order Completion", text: "Mark orders ready and notify the waiter instantly." },
  { icon: "📝", title: "Special Instructions", text: "See customer notes like less spicy or no onion." },
  { icon: "🚫", title: "Item Availability", text: "Mark a dish as sold out so customers cannot order it." },
];

const statuses = [
  { label: "New", text: "Order arrives in the kitchen." },
  { label: "Preparing", text: "Chef starts cooking." },
  { label: "Ready", text: "Dish is ready to serve." },
  { label: "Served", text: "Waiter delivers it to the table." },
];

function ChefModule() {
  return (
    <>
      <section className="page-hero">
        <h1>
          Chef <span>Module</span>
        </h1>
        <p>
          Helps the kitchen manage orders, prepare food on time and keep the
          waiter updated.
        </p>
      </section>

      <section className="page-section">
        <div className="page-container">
          <div className="section-heading">
            <h2>What the Chef Can Do</h2>
            <p>A smooth kitchen from first order to last.</p>
          </div>

          <div className="app-grid">
            {features.map((item) => (
              <div className="common-card chef-card" key={item.title}>
                <span className="chef-icon">{item.icon}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section chef-status-section">
        <div className="page-container">
          <div className="section-heading">
            <h2>Order Status Flow</h2>
            <p>Every order moves through four simple stages.</p>
          </div>

          <ol className="chef-status">
            {statuses.map((s, i) => (
              <li key={s.label}>
                <span className="chef-number">{i + 1}</span>
                <h3>{s.label}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="page-section">
        <div className="page-container chef-cta">
          <h2>Explore other modules</h2>
          <p>See how the chef works with the waiter, manager and customer.</p>
          <Link to="/modules" className="app-btn">
            ← Back to All Modules
          </Link>
        </div>
      </section>
    </>
  );
}

export default ChefModule;