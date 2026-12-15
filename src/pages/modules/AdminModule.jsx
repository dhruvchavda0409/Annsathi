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
  { icon: <Ico name="rupee" />, title: "Revenue at a glance", text: "Today's revenue and this month's total, with a shortcut to the orders behind the numbers." },
  { icon: <Ico name="bag" />, title: "Orders today", text: "Today's order count and the month's orders, with a Live Tracking shortcut." },
  { icon: <Ico name="receipt" />, title: "Total revenue and invoices", text: "Total revenue across all orders, with direct access to Invoices." },
  { icon: <Ico name="table" />, title: "Active tables", text: "See how many tables are occupied right now, with a Table Layout shortcut." },
  { icon: <Ico name="users" />, title: "Staff members", text: "See active team members and manage staff accounts and roles." },
  { icon: <Ico name="book" />, title: "Menu items and categories", text: "Know how many dishes and categories are listed, and update them from the Menu Hub." },
  { icon: <Ico name="chart" />, title: "30-day revenue trend", text: "A chart of the last 30 days shows how the business is moving, not just today's total." },
  { icon: <Ico name="history" />, title: "Recent orders live feed", text: "Order, table, customer, items, total, status and time for every recent order. Order History and Customers & History are in the menu." },
];

const journey = [
  { title: "Set up menu", text: "Adds dishes and categories." },
  { title: "Tables and QR", text: "Creates tables and QR codes." },
  { title: "Add staff", text: "Creates accounts for the team." },
  { title: "Go live", text: "Guests start ordering." },
  { title: "Watch revenue", text: "Follows revenue and orders live." },
  { title: "Review history", text: "Checks past orders and invoices." },
];

const benefits = [
  "One dashboard for the whole business",
  "Trends over 30 days, not just guesses",
  "Control over staff, menu and tables",
  "Order and customer history in one place",
];

const screen = (
  <DesktopShots
    shots={[
      { src: G + "admin-dashboard-thumb.webp", full: G + "admin-dashboard.webp", alt: "Admin dashboard", label: "Admin Dashboard" },
    ]}
  />
);

function AdminModule() {
  return (
    <>
      <style>{labelCss}</style>
      <ModulePage
        label="ADMIN MODULE"
        title={<>What an <span>admin</span> can do</>}
        intro="Revenue, orders and staff of the whole business on one dashboard, with full control of the setup."
        actionsTitle="Everything an admin can do"
        actionsSub="Real-time metrics and control in one place."
        actions={actions}
        screen={screen}
        screenType="browser"
        journeyTitle="An admin's journey"
        journeySub="From setup to insight, in six steps."
        journey={journey}
        whyTitle="Better decisions for the owner"
        benefits={benefits}
        ctaTitle="See the admin dashboard live"
        ctaText="Book a free 15-minute demo and explore the dashboard with your own numbers in mind."
        backText="See how the admin works together with the customer, waiter, chef and manager."
      />
    </>
  );
}

export default AdminModule;
