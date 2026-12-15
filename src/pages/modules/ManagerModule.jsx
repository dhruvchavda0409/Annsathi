import React from "react";
import ModulePage from "../../components/ModulePage";
import DesktopShots from "../../components/DesktopShots";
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
  { icon: <Ico name="grid" />, title: "Floor Control, live POS", text: "Counters for tables, occupied, available, bill due, cleaning and revenue, updated live." },
  { icon: <Ico name="check" />, title: "Accept or reject orders", text: "New table orders show the table, guest, order number and amount. Accept or Reject in one tap." },
  { icon: <Ico name="table" />, title: "Table filters and search", text: "Filter by All, Occupied, Available, Bill Pending or Cleaning, or search for a table or guest." },
  { icon: <Ico name="bolt" />, title: "Instant Bill", text: "Settle a bill quickly without going through the full order flow." },
  { icon: <Ico name="plus" />, title: "Place Order (Table)", text: "Place an order for a table yourself, for guests who prefer not to use their phone." },
  { icon: <Ico name="userPlus" />, title: "Assign Guest", text: "Seat a guest at an available table and keep the floor status accurate." },
  { icon: <Ico name="bag" />, title: "Parcel queue", text: "A separate Parcel counter shows the active queue and the queue total." },
  { icon: <Ico name="users" />, title: "Run the restaurant", text: "Staff Members, Menu Dashboard, Inventory Control, Tables & QR Setup, Kitchen Command and Tax Invoices are one click away." },
];

const journey = [
  { title: "New order", text: "A table order arrives on Floor Control." },
  { title: "Accept", text: "Accepts it, or rejects it." },
  { title: "Track", text: "Watches the table status live." },
  { title: "Bill due", text: "The table moves to Bill Due." },
  { title: "Settle", text: "Settles the bill, even instantly." },
  { title: "Table ready", text: "The table is cleaned and available again." },
];

const benefits = [
  "Full control over what reaches the kitchen",
  "The whole floor on one screen",
  "Quick billing for walk-ins and parcels",
  "Staff, menu and inventory one click away",
];

const screen = (
  <DesktopShots
    shots={[
      { src: G + "manager-accept-order-thumb.webp", full: G + "manager-accept-order.webp", alt: "Manager accepting a new order", label: "Accept Order" },
      { src: G + "manager-floor-control-thumb.webp", full: G + "manager-floor-control.webp", alt: "Manager floor control", label: "Floor Control" },
    ]}
  />
);

function ManagerModule() {
  return (
    <>
      <style>{labelCss}</style>
      <ModulePage
        label="MANAGER MODULE"
        title={<>What a <span>manager</span> can do</>}
        intro="Accept orders, watch every table and settle bills from one live Floor Control screen."
        actionsTitle="Everything a manager can do"
        actionsSub="One screen for the whole floor."
        actions={actions}
        screen={screen}
        screenType="browser"
        journeyTitle="A manager's order flow"
        journeySub="From a new order to a free table, in six steps."
        journey={journey}
        whyTitle="Better control, calmer service"
        benefits={benefits}
        ctaTitle="See Floor Control live"
        ctaText="Book a free 15-minute demo and try accepting an order yourself."
        backText="See how the manager works together with the customer, waiter, chef and admin."
      />
    </>
  );
}

export default ManagerModule;
