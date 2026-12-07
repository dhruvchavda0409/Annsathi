import React from "react";
import ModulePage from "../../components/ModulePage";

const actions = [
  { icon: "🪑", title: "See all tables", text: "Know which tables are free, occupied, reserved or waiting for food, in real time." },
  { icon: "📝", title: "Take orders fast", text: "Punch orders on a phone or tablet, with notes like extra spicy or no onion." },
  { icon: "➕", title: "Add items anytime", text: "Add more dishes to a running order without creating a new one." },
  { icon: "👨‍🍳", title: "Send to kitchen", text: "Orders reach the chef screen instantly. No walking, no paper slips." },
  { icon: "🔔", title: "Get ready alerts", text: "A clear alert shows when a dish is ready, so food is served hot." },
  { icon: "🙋", title: "Handle guest requests", text: "See when a guest calls from the QR menu and respond quickly." },
  { icon: "🧾", title: "Generate the bill", text: "Create the bill with taxes and discounts, and mark payment as done." },
  { icon: "🧹", title: "Free the table", text: "Mark the table clear after the guest leaves, ready for the next one." },
];

const journey = [
  { title: "Greet", text: "Seat the guests and open the table." },
  { title: "Order", text: "Take the order on the phone." },
  { title: "Send", text: "Send it to the kitchen in one tap." },
  { title: "Alert", text: "Get notified when food is ready." },
  { title: "Serve", text: "Serve the table, add more if asked." },
  { title: "Bill", text: "Generate the bill and free the table." },
];

const benefits = [
  "Less running between the table and the kitchen",
  "No handwriting mistakes or lost slips",
  "Food reaches the guest while it is still hot",
  "Each waiter can handle more tables with ease",
];

const screen = (
  <>
    <div className="cm-screen-head">
      <b>Waiter • Rahul</b>
      <small>Section A • 6 tables</small>
    </div>

    <div className="mk-tables">
      <div className="mk-table free">T-01<small>Free</small></div>
      <div className="mk-table ready">T-02<small>Food ready</small></div>
      <div className="mk-table busy">T-03<small>Occupied</small></div>
      <div className="mk-table busy">T-04<small>Occupied</small></div>
      <div className="mk-table reserved">T-05<small>Reserved</small></div>
      <div className="mk-table free">T-06<small>Free</small></div>
    </div>

    <div className="mk-alert">🔔 T-02 is ready. Pick up the order.</div>

    <div className="cm-item"><span>T-03 • 3 items</span><b>Cooking</b></div>
    <div className="cm-item"><span>T-04 • 2 items</span><b>Served</b></div>

    <div className="cm-btns">
      <span className="cm-btn cm-btn-primary">+ Add Items</span>
      <span className="cm-btn">Print Bill</span>
    </div>
  </>
);

function WaiterModule() {
  return (
    <ModulePage
      label="WAITER MODULE"
      title={<>What a <span>waiter</span> can do</>}
      intro="Take orders faster, avoid mistakes and serve guests on time, all from a phone or tablet."
      actionsTitle="Everything a waiter can do"
      actionsSub="Simple tools made for a busy restaurant floor."
      actions={actions}
      screen={screen}
      journeyTitle="A waiter's service flow"
      journeySub="From greeting the guest to freeing the table, in six steps."
      journey={journey}
      whyTitle="Smoother service for everyone on the floor"
      benefits={benefits}
      ctaTitle="See the waiter app live"
      ctaText="Book a free 15-minute demo and try taking an order on a real table screen."
      backText="See how the waiter works together with the customer, chef, manager and admin."
    />
  );
}

export default WaiterModule;