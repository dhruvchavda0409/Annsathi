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
  { icon: <Ico name="grid" />, title: "Kitchen Command overview", text: "Live counters for total orders today, preparing now, ready orders and served today." },
  { icon: <Ico name="list" />, title: "Three-column board", text: "Orders are sorted into New / Placed, Preparing and Ready, so the whole kitchen is visible at once." },
  { icon: <Ico name="bell" />, title: "New orders arrive live", text: "Each order shows its number, table and the time since it was received, with every dish marked Waiting." },
  { icon: <Ico name="play" />, title: "Start cooking", text: "Start a single dish, or tap Start All Prep to begin the whole order." },
  { icon: <Ico name="clock" />, title: "Elapsed timer", text: "A timer on every preparing order shows how long it has been cooking." },
  { icon: <Ico name="flame" />, title: "Progress for each order", text: "A progress bar shows how many dishes are done and how many are still cooking." },
  { icon: <Ico name="check" />, title: "Mark ready", text: "Mark dishes ready one by one, or use Mark All Ready. The waiter is alerted right away." },
  { icon: <Ico name="undo" />, title: "Undo and wait time", text: "Marked a dish by mistake? Undo it. The Ready column shows the wait time until delivery." },
];

const journey = [
  { title: "Receive", text: "A new order appears on the board." },
  { title: "Start prep", text: "Starts the dishes, one by one or all." },
  { title: "Cook", text: "Follows the timer and progress bar." },
  { title: "Mark ready", text: "Marks the dishes ready." },
  { title: "Hand over", text: "The waiter picks up the order." },
  { title: "Served", text: "The order moves out of the kitchen." },
];

const benefits = [
  "No paper slips, no shouting across the kitchen",
  "A clear order of work, in the order dishes arrive",
  "See at a glance which order is running late",
  "Fewer wrong or forgotten dishes",
];

const screen = (
  <DesktopShots
    shots={[
      { src: G + "kitchen-new-order-thumb.webp", full: G + "kitchen-new-order.webp", alt: "Kitchen Command with a new order", label: "New Order" },
      { src: G + "kitchen-preparing-thumb.webp", full: G + "kitchen-preparing.webp", alt: "Kitchen Command preparing an order", label: "Preparing" },
      { src: G + "kitchen-ready-thumb.webp", full: G + "kitchen-ready.webp", alt: "Kitchen Command with a ready order", label: "Ready" },
    ]}
  />
);

function ChefModule() {
  return (
    <>
      <style>{labelCss}</style>
      <ModulePage
        label="CHEF MODULE"
        title={<>What a <span>chef</span> can do</>}
        intro="Kitchen Command shows every order live, with timers and progress, so the kitchen runs without paper slips."
        actionsTitle="Everything a chef can do"
        actionsSub="From a new order to a ready dish."
        actions={actions}
        screen={screen}
        screenType="browser"
        journeyTitle="An order in the kitchen"
        journeySub="From received to handed over, in six steps."
        journey={journey}
        whyTitle="Better for the kitchen, better for guests"
        benefits={benefits}
        ctaTitle="See the kitchen screen live"
        ctaText="Book a free 15-minute demo and watch an order move through Kitchen Command."
        backText="See how the chef works together with the customer, waiter, manager and admin."
      />
    </>
  );
}

export default ChefModule;
