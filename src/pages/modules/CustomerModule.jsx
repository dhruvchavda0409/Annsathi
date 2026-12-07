import React from "react";
import ModulePage from "../../components/ModulePage";

const actions = [
  { icon: "📱", title: "Scan QR & open menu", text: "Scan the QR on the table and the full menu opens on the phone. No app download needed." },
  { icon: "🔍", title: "Search & filter dishes", text: "Find dishes by name, category or veg / non-veg. See photos, prices and descriptions." },
  { icon: "🛒", title: "Add to cart & customize", text: "Choose quantity, add notes like less spicy or no onion, and review the cart before ordering." },
  { icon: "✅", title: "Place the order", text: "Send the order straight to the kitchen in one tap, without waiting for the waiter." },
  { icon: "📍", title: "Track order live", text: "See every stage in real time: received, preparing, ready and served." },
  { icon: "🔔", title: "Call waiter", text: "Need water, extra items or help? Call the waiter from the screen in one tap." },
  { icon: "💳", title: "Get the bill & pay", text: "See the bill with taxes and pay with any UPI app by scanning a QR." },
  { icon: "⭐", title: "Rate & give feedback", text: "Rate the food and service after the meal, so the restaurant can improve." },
];

const journey = [
  { title: "Scan", text: "Guest scans the table QR code." },
  { title: "Browse", text: "Menu opens with photos and prices." },
  { title: "Order", text: "Adds dishes and places the order." },
  { title: "Track", text: "Watches the order status live." },
  { title: "Pay", text: "Pays by UPI, no waiting for the bill." },
  { title: "Rate", text: "Shares feedback in a few taps." },
];

const benefits = [
  "No waiting to catch the waiter's attention",
  "Fewer mistakes, because the guest enters the order",
  "Clear prices and bill, no surprises",
  "Faster table turnover for the restaurant",
];

const screen = (
  <>
    <div className="cm-screen-head">
      <b>Table T-04</b>
      <small>Welcome to Spice Symphony</small>
    </div>

    <div className="cm-status">
      <span className="cm-status-title">Your order is being prepared</span>
      <div className="cm-progress">
        <i className="done"></i>
        <i className="done"></i>
        <i className="now"></i>
        <i></i>
      </div>
      <div className="cm-progress-labels">
        <span>Received</span>
        <span>Cooking</span>
        <span>Ready</span>
        <span>Served</span>
      </div>
    </div>

    <div className="cm-item"><span>Dal Makhani</span><b>₹220</b></div>
    <div className="cm-item"><span>Butter Naan x2</span><b>₹100</b></div>
    <div className="cm-item"><span>Sweet Lassi</span><b>₹300</b></div>
    <div className="cm-total"><span>Total</span><b>₹620</b></div>

    <div className="cm-btns">
      <span className="cm-btn">Call Waiter</span>
      <span className="cm-btn cm-btn-primary">Pay by UPI</span>
    </div>
  </>
);

function CustomerModule() {
  return (
    <ModulePage
      label="CUSTOMER MODULE"
      title={<>What a <span>customer</span> can do</>}
      intro="Guests order, track and pay from their own phone, with no app to install and no waiting for anyone."
      actionsTitle="Everything a guest can do"
      actionsSub="Simple steps, built for any age and any phone."
      actions={actions}
      screen={screen}
      journeyTitle="A customer's journey"
      journeySub="From sitting down to leaving happy, in six steps."
      journey={journey}
      whyTitle="Better for guests, better for the restaurant"
      benefits={benefits}
      ctaTitle="See the customer screen live"
      ctaText="Book a free 15-minute demo and try ordering from a real QR menu."
      backText="See how the customer works together with the waiter, chef, manager and admin."
    />
  );
}

export default CustomerModule;