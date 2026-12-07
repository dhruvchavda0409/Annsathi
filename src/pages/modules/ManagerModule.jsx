import React from "react";
import ModulePage from "../../components/ModulePage";

const actions = [
  { icon: "📊", title: "Live dashboard", text: "Sales, orders and performance numbers of today in one live view." },
  { icon: "👥", title: "Staff & shifts", text: "Add staff, plan shifts and see who is on duty right now." },
  { icon: "📦", title: "Inventory control", text: "Track ingredients and avoid wastage with a clear stock list." },
  { icon: "⚠️", title: "Low-stock alerts", text: "Get a warning before an ingredient runs out, not after." },
  { icon: "📈", title: "Sales reports", text: "Daily, weekly and monthly reports on revenue and best-selling dishes." },
  { icon: "🧾", title: "Order monitoring", text: "Watch live orders from all tables and spot delays quickly." },
  { icon: "🏷️", title: "Offers & discounts", text: "Create offers and discounts to bring guests back again." },
  { icon: "⭐", title: "Customer feedback", text: "Read ratings and reviews to improve food and service." },
];

const journey = [
  { title: "Open the day", text: "Check stock and today's staff." },
  { title: "Plan staff", text: "Set shifts and tables per waiter." },
  { title: "Monitor", text: "Watch live orders and delays." },
  { title: "Refill stock", text: "Act on low-stock alerts." },
  { title: "Review sales", text: "Check revenue and top dishes." },
  { title: "Close the day", text: "Read the report and plan tomorrow." },
];

const benefits = [
  "Problems are caught before they hurt business",
  "Decisions are based on numbers, not guesswork",
  "Less wastage with clear stock tracking",
  "A full picture of the day without being everywhere",
];

const screen = (
  <>
    <div className="cm-screen-head">
      <b>Manager Dashboard</b>
      <small>Today • Live</small>
    </div>

    <div className="mk-stats">
      <div className="mk-stat"><small>Sales</small><b>₹48.5K</b></div>
      <div className="mk-stat"><small>Orders</small><b>248</b></div>
    </div>

    <div className="mk-bars">
      <i style={{ height: "45%" }}></i>
      <i style={{ height: "70%" }}></i>
      <i style={{ height: "55%" }}></i>
      <i style={{ height: "90%" }}></i>
      <i style={{ height: "65%" }}></i>
      <i style={{ height: "100%" }}></i>
      <i style={{ height: "78%" }}></i>
    </div>

    <div className="cm-item"><span>⚠️ Low stock: Paneer</span><b>2 kg</b></div>
    <div className="cm-item"><span>⚠️ Low stock: Oil</span><b>3 L</b></div>
    <div className="cm-item"><span>Staff on shift</span><b>8</b></div>

    <div className="cm-btns">
      <span className="cm-btn">Staff</span>
      <span className="cm-btn cm-btn-primary">Reports</span>
    </div>
  </>
);

function ManagerModule() {
  return (
    <ModulePage
      label="MANAGER MODULE"
      title={<>What a <span>manager</span> can do</>}
      intro="Run daily restaurant operations, staff, inventory and sales from one dashboard."
      actionsTitle="Everything a manager can do"
      actionsSub="Full control over daily restaurant operations."
      actions={actions}
      screen={screen}
      journeyTitle="A manager's day"
      journeySub="From opening to closing, with live numbers at every step."
      journey={journey}
      whyTitle="Run the restaurant with clarity"
      benefits={benefits}
      ctaTitle="See the manager dashboard live"
      ctaText="Book a free 15-minute demo and explore real sales and stock reports."
      backText="See how the manager works together with the chef, waiter, customer and admin."
    />
  );
}

export default ManagerModule;