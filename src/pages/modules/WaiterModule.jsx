import React from "react";
import { Link } from "react-router-dom";
import "./WaiterModule.css";

const features = [
  { icon: "🪑", title: "Table Management", text: "See which tables are free, occupied or reserved in real time." },
  { icon: "📝", title: "Take Orders", text: "Enter customer orders quickly from a phone or tablet, with special notes." },
  { icon: "👨‍🍳", title: "Send to Kitchen", text: "Orders go straight to the chef screen, with no paper slips." },
  { icon: "🔔", title: "Order Status Alerts", text: "Get notified the moment a dish is ready to be served." },
  { icon: "🧾", title: "Bill & Payment", text: "Generate the bill, apply discounts and mark payment as done." },
  { icon: "🙋", title: "Customer Requests", text: "Handle water, extra items or help requests from each table." },
];

const flow = [
  "Customer sits at a table",
  "Waiter takes the order",
  "Order reaches the chef",
  "Waiter serves the food",
  "Bill is generated and paid",
];

function WaiterModule() {
  return (
    <>
      <section className="page-hero">
        <h1>Waiter <span>Module</span></h1>
        <p>
          Helps the waiter take orders faster, avoid mistakes and serve
          customers on time.
        </p>
      </section>

      <section className="page-section">
        <div className="page-container">
          <div className="section-heading">
            <h2>What the Waiter Can Do</h2>
            <p>Simple tools made for a busy restaurant floor.</p>
          </div>

          <div className="app-grid">
            {features.map((item) => (
              <div className="common-card waiter-card" key={item.title}>
                <span className="waiter-icon">{item.icon}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section waiter-flow-section">
        <div className="page-container">
          <div className="section-heading">
            <h2>Order Flow</h2>
            <p>From the table to the bill, step by step.</p>
          </div>

          <ol className="waiter-flow">
            {flow.map((text, i) => (
              <li key={text}>
                <span className="waiter-flow-number">{i + 1}</span>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="page-section">
        <div className="page-container waiter-cta">
          <h2>Explore other modules</h2>
          <p>See how the waiter works together with the chef, manager and customer.</p>
          <Link to="/modules" className="app-btn">← Back to All Modules</Link>
        </div>
      </section>
    </>
  );
}

export default WaiterModule;