import React from "react";
import { Link } from "react-router-dom";
import Ico from "../components/Ico";
import "../styles/pages/FeaturesPage.css";

/* role = kaun use karta hai (badge + module link)
   soon: true = card par "Coming soon" tag. Jo feature app mein chal raha hai, uski soon line hata do. */
const modulePath = {
  Customer: "/modules/customer",
  Waiter: "/modules/waiter",
  Chef: "/modules/chef",
  Manager: "/modules/manager",
  Admin: "/modules/admin",
};

const groups = [
  {
    id: "ordering",
    title: "Ordering",
    text: "From the QR code on the table to a placed order, without waiting for anyone.",
    items: [
      { icon: "qr", name: "QR Table Ordering", role: "Customer", desc: "Guests scan the table QR, enter a name and see the menu on their own phone. No app to install." },
      { icon: "search", name: "Menu with Search & Veg Filter", role: "Customer", desc: "Browse by category, search by name or show veg dishes only. Every dish has a photo and a price." },
      { icon: "cart", name: "Notes for Every Dish", role: "Customer", desc: "Change quantities, write a note like less spicy for each dish, and add special instructions for the kitchen." },
      { icon: "pin", name: "Live Order Tracking", role: "Customer", desc: "Follow Placed, Accepted, Cooking, Ready and Served, with the status of every dish." },
      { icon: "table", name: "Table Management", role: "Waiter", desc: "See every table as available, occupied or cleaning, with seats and the guest's name." },
      { icon: "plus", name: "Take Order & Add Dishes", role: "Waiter", desc: "Take an order for a free table, or add dishes to the running order of an occupied one." },
    ],
  },
  {
    id: "kitchen",
    title: "Kitchen",
    text: "No paper slips, no shouting, no missed dishes.",
    items: [
      { icon: "monitor", name: "Kitchen Command", role: "Chef", desc: "A live board with New, Preparing and Ready columns, so the whole kitchen is visible at once." },
      { icon: "clock", name: "Timers & Progress", role: "Chef", desc: "Every order shows how long it has been cooking and how many dishes are done." },
      { icon: "play", name: "Start & Ready in One Tap", role: "Chef", desc: "Start or finish dishes one by one, or use Start All Prep and Mark All Ready. Undo a mistake anytime." },
      { icon: "bell", name: "Ready Alerts", role: "Waiter", desc: "The waiter is alerted the moment dishes are ready, and can deliver each dish or the whole order." },
      { icon: "x", name: "Sold-out Control", role: "Chef", soon: true, desc: "Mark a dish unavailable so guests cannot order it." },
    ],
  },
  {
    id: "billing",
    title: "Billing",
    text: "Clear bills and quick settlement.",
    items: [
      { icon: "receipt", name: "Itemised Bill", role: "Customer", desc: "Dish-wise quantity and price, with the grand total, right on the guest's phone." },
      { icon: "download", name: "Final Bill & PDF Receipt", role: "Customer", desc: "Guests request the final bill from the order screen and download an official PDF receipt after payment." },
      { icon: "bolt", name: "Instant Bill", role: "Manager", desc: "Settle a bill quickly for walk-ins and parcels, without the full order flow." },
      { icon: "book", name: "Tax Invoices", role: "Manager", desc: "Invoices are kept in one place and are one click away from the manager and admin menus." },
      { icon: "card", name: "UPI QR Payments", role: "Customer", soon: true, desc: "Guests pay with any UPI app by scanning a QR code." },
      { icon: "tag", name: "Discounts & Offers", role: "Manager", soon: true, desc: "Apply discounts to a bill and run offers to bring guests back." },
    ],
  },
  {
    id: "business",
    title: "Business",
    text: "Know how the restaurant is doing, whenever you want.",
    items: [
      { icon: "shield", name: "Accept or Reject Orders", role: "Manager", desc: "Every new table order waits for the manager's Accept or Reject before it reaches the kitchen." },
      { icon: "grid", name: "Floor Control", role: "Manager", desc: "Tables, occupied, bill due, cleaning and revenue on one live POS screen, with a separate parcel queue." },
      { icon: "rupee", name: "Live Dashboard", role: "Admin", desc: "Today's and total revenue, orders, active tables, staff and menu items in one view." },
      { icon: "chart", name: "30-Day Revenue Trend", role: "Admin", desc: "A chart of the last 30 days shows how the business is moving, not just today's total." },
      { icon: "history", name: "Order & Customer History", role: "Admin", desc: "A live feed of recent orders, plus full order history and customer history." },
      { icon: "users", name: "Staff & Roles", role: "Admin", desc: "Create staff accounts for every role, so each person sees only the screens they need." },
      { icon: "box", name: "Menu & Inventory Control", role: "Manager", desc: "Manage the menu and categories, and keep an eye on inventory from the same menu." },
      { icon: "lock", name: "Tables & QR Setup", role: "Admin", desc: "Create tables, set their capacity and print the QR codes, including a parcel counter QR." },
      { icon: "building", name: "Multi-branch Control", role: "Admin", soon: true, desc: "Manage every outlet from a single admin login." },
    ],
  },
];

function FeaturesPage() {
  return (
    <>
      <section className="page-hero">
        <span className="section-label">FEATURES</span>
        <h1>
          Everything your restaurant <span>needs</span>
        </h1>
        <p>
          One platform for ordering, kitchen, billing and reports, built for
          the way Indian restaurants actually work. Every feature below belongs
          to one of the five roles.
        </p>

        <nav className="fp-jump" aria-label="Jump to a section">
          {groups.map((g) => (
            <a href={`#${g.id}`} key={g.id}>
              {g.title}
            </a>
          ))}
        </nav>
      </section>

      {groups.map((g, gi) => (
        <section
          id={g.id}
          className={`page-section fp-group ${gi % 2 === 1 ? "fp-alt" : ""}`}
          key={g.id}
        >
          <div className="page-container">
            <div className="fp-head">
              <span className="fp-num">0{gi + 1}</span>
              <div>
                <h2>{g.title}</h2>
                <p>{g.text}</p>
              </div>
            </div>

            <div className="fp-grid">
              {g.items.map((item) => (
                <div className="fp-card" key={item.name}>
                  <div className="fp-card-top">
                    <span className="fp-icon">
                      <Ico name={item.icon} />
                    </span>
                    <Link to={modulePath[item.role]} className="fp-role">
                      {item.role}
                    </Link>
                  </div>

                  <h3>
                    {item.name}
                    {item.soon && <em className="fp-soon">Coming soon</em>}
                  </h3>
                  <p>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="page-section fp-cta-section">
        <div className="page-container fp-cta">
          <h2>See these features in action</h2>
          <p>Book a free 15-minute live demo, or look at the real screens first.</p>
          <div className="fp-cta-buttons">
            <Link to="/contact" className="btn btn-primary">
              Book Free Demo →
            </Link>
            <Link to="/gallery" className="btn btn-outline">
              View Gallery
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default FeaturesPage;