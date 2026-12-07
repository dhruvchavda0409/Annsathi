import React from "react";
import ModulePage from "../../components/ModulePage";

const actions = [
  { icon: "🖥️", title: "Kitchen display", text: "All incoming orders on one screen, with no paper slips and no shouting." },
  { icon: "📋", title: "Order queue", text: "Orders line up in the order they arrive, so nothing is missed or delayed." },
  { icon: "📝", title: "Read special notes", text: "See guest notes like less spicy, no onion or allergy, right on the order." },
  { icon: "🔥", title: "Start preparing", text: "Mark a dish as preparing so the waiter knows the progress." },
  { icon: "⏱️", title: "Watch timers", text: "Every order has a timer, so late orders stand out immediately." },
  { icon: "✅", title: "Mark ready", text: "One tap marks the order ready and alerts the waiter." },
  { icon: "🚫", title: "Sold-out control", text: "Mark a dish unavailable so guests cannot order it." },
  { icon: "📦", title: "Report low stock", text: "Tell the manager when an ingredient is about to run out." },
];

const journey = [
  { title: "Order arrives", text: "A new order appears on the screen." },
  { title: "Check notes", text: "Read special instructions." },
  { title: "Start cooking", text: "Mark the dish as preparing." },
  { title: "Track timer", text: "Keep an eye on waiting time." },
  { title: "Mark ready", text: "Tap once when the dish is ready." },
  { title: "Pick up", text: "The waiter takes it to the table." },
];

const benefits = [
  "No lost or unreadable paper slips",
  "Fewer wrong dishes, because notes are clear",
  "Faster kitchen with fewer interruptions",
  "Waiters know instantly when food is ready",
];

const screen = (
  <>
    <div className="cm-screen-head">
      <b>Kitchen Display</b>
      <small>3 active orders</small>
    </div>

    <div className="mk-kot hot">
      <div className="mk-kot-head">
        <span>#108 • T-03</span>
        <span className="mk-timer">06:12</span>
      </div>
      <ul>
        <li><span>1x Butter Paneer (Extra Spicy)</span><span>Cooking</span></li>
        <li><span>2x Tandoori Roti</span><span>Ready</span></li>
      </ul>
    </div>

    <div className="mk-kot">
      <div className="mk-kot-head">
        <span>#109 • T-07</span>
        <span className="mk-timer ok">02:40</span>
      </div>
      <ul>
        <li><span>2x Veg Biryani</span><span>Cooking</span></li>
        <li><span>1x Raita</span><span>Ready</span></li>
      </ul>
    </div>

    <div className="cm-btns">
      <span className="cm-btn">Sold Out</span>
      <span className="cm-btn cm-btn-primary">Mark Ready</span>
    </div>
  </>
);

function ChefModule() {
  return (
    <ModulePage
      label="CHEF MODULE"
      title={<>What a <span>chef</span> can do</>}
      intro="Manage kitchen orders, prepare food on time and keep the waiter updated, all on one screen."
      actionsTitle="Everything a chef can do"
      actionsSub="A smooth kitchen from the first order to the last."
      actions={actions}
      screen={screen}
      journeyTitle="An order in the kitchen"
      journeySub="From the moment it arrives to the moment it is served."
      journey={journey}
      whyTitle="A calmer, faster kitchen"
      benefits={benefits}
      ctaTitle="See the kitchen display live"
      ctaText="Book a free 15-minute demo and watch an order move through the kitchen."
      backText="See how the chef works together with the waiter, customer, manager and admin."
    />
  );
}

export default ChefModule;