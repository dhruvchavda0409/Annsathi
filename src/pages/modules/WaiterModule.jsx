import React from "react";
import ModulePage from "../../components/ModulePage";
import PhoneRow from "../../components/PhoneRow";
import Ico from "../../components/Ico";

const G = "/images/gallery/";

/* Hero label ("CUSTOMER MODULE" vagere): LIVE ORDER JOURNEY jevu look (orange, bold, glow).
   Mouse lai jaso to kai nahi thay. !important che etle bija CSS thi override nahi thay.
   Upar ni position badalvi hoy to top: -14px ni value badlo. */
const labelCss = `
.page-hero .section-label {
  display: inline-block !important;
  position: relative !important;
  top: -14px !important;
  margin-bottom: 6px !important;
  padding: 10px 24px !important;
  border-radius: 999px !important;
  font-size: 17px !important;
  font-weight: 800 !important;
  letter-spacing: 0.6px !important;
  background: #fff1e6 !important;
  color: #ea580c !important;
  border: 1.5px solid #f97316 !important;
  box-shadow: 0 4px 14px rgba(249, 115, 22, 0.28) !important;
  cursor: default !important;
  transform: none !important;
}
`;

const actions = [
  { icon: <Ico name="grid" />, title: "Waiter Station overview", text: "Counters for ready pickup, table calls, occupied tables and dishes served today, all in one place." },
  { icon: <Ico name="bell" />, title: "Ready pickup alerts", text: "The moment the kitchen marks dishes ready, the order appears under Ready to Serve with the table and guest name." },
  { icon: <Ico name="volume" />, title: "Table calls and audio alerts", text: "When a guest taps the bell, the call shows up under Table Calls. Sound alerts make sure nothing is missed." },
  { icon: <Ico name="table" />, title: "Floor tables", text: "See every table as Available, Occupied or Cleaning, with seats and the guest's name. Search or filter in a tap." },
  { icon: <Ico name="plus" />, title: "Take Order", text: "For a free table, tap Take Order and punch the order for the guest." },
  { icon: <Ico name="dish" />, title: "Add Dishes", text: "A guest wants more? Add dishes to the running order of an occupied table." },
  { icon: <Ico name="check" />, title: "Deliver dishes", text: "Deliver each dish, or tap Deliver All, as the food reaches the table." },
  { icon: <Ico name="receipt" />, title: "Mark Delivered to Table", text: "One tap closes the order, and the guest's live tracker and the kitchen both stay in sync." },
];

const journey = [
  { title: "Check floor", text: "Sees every table and its status." },
  { title: "Take order", text: "Takes an order for a free table." },
  { title: "Get alert", text: "Ready dishes show up instantly." },
  { title: "Pick up", text: "Collects the dishes from the kitchen." },
  { title: "Deliver", text: "Serves each dish at the table." },
  { title: "Mark done", text: "Marks the order delivered." },
];

const benefits = [
  "Fewer trips to the kitchen to check on orders",
  "Instant alert when food is ready",
  "Every table's status at a glance",
  "No paper slips to carry or lose",
];

/* waiter-phone-serve.webp = phone-style (9:16) crop of the real Waiter Station screen.
   Jab phone se asli screenshots mil jayein, to unhe yahan jodo (row apne aap bhar jayegi). */
const screen = (
  <PhoneRow
    ratio="450 / 800"
    shots={[
      { src: G + "waiter-phone-serve.webp", alt: "Waiter station, ready to serve", label: "Ready to Serve" },
      // { src: G + "waiter-phone-calls.webp", alt: "Waiter table calls", label: "Table Calls" },
      // { src: G + "waiter-phone-tables.webp", alt: "Waiter floor tables", label: "Floor Tables" },
    ]}
  />
);

function WaiterModule() {
  return (
    <>
      <style>{labelCss}</style>
      <ModulePage
        label="WAITER MODULE"
        title={<>What a <span>waiter</span> can do</>}
        intro="Take orders, serve ready dishes and keep an eye on every table from one Waiter Station."
        actionsTitle="Everything a waiter can do"
        actionsSub="Fast actions for a busy floor."
        actions={actions}
        screen={screen}
        screenType="phones"
        journeyTitle="A waiter's service flow"
        journeySub="From checking the floor to a delivered order, in six steps."
        journey={journey}
        whyTitle="Better for waiters, better for guests"
        benefits={benefits}
        ctaTitle="See the waiter screen live"
        ctaText="Book a free 15-minute demo and try the Waiter Station yourself."
        backText="See how the waiter works together with the customer, chef, manager and admin."
      />
    </>
  );
}

export default WaiterModule;
