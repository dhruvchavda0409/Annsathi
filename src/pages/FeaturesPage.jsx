import React from "react";
import { Link } from "react-router-dom";
import "../styles/pages/FeaturesPage.css";

/* soon: true likho to card par "Coming soon" tag dikhega.
   Jo feature abhi app mein nahi bana, uspe soon: true zaroor lagao. */
const groups = [
  {
    id: "ordering",
    title: "Ordering",
    text: "Make ordering fast for guests and waiters.",
    items: [
      { icon: "📱", name: "QR Menu Ordering", desc: "Guests scan the table QR, browse the menu and order from their own phone." },
      { icon: "🪑", name: "Table Management", desc: "See which tables are free, occupied or reserved in real time." },
      { icon: "📝", name: "Fast Order Taking", desc: "Waiters punch orders on a phone or tablet, with special notes." },
    ],
  },
  {
    id: "kitchen",
    title: "Kitchen",
    text: "No paper slips, no shouting, no missed dishes.",
    items: [
      { icon: "🖥️", name: "Kitchen Display", desc: "All incoming orders on one screen, in the order they arrive." },
      { icon: "🔔", name: "Ready Alerts", desc: "Waiters get an instant alert when a dish is ready to serve." },
      { icon: "🚫", name: "Sold-out Control", desc: "Chefs mark a dish unavailable so guests cannot order it." },
    ],
  },
  {
    id: "billing",
    title: "Billing",
    text: "Clean bills and quick payments.",
    items: [
      { icon: "🧾", name: "GST-ready Billing", desc: "Generate proper bills with tax details in a few taps." },
      { icon: "💳", name: "UPI QR Payments", desc: "Guests pay with any UPI app by scanning a QR code." },
      { icon: "🏷️", name: "Discounts & Offers", desc: "Apply discounts and run offers to bring customers back." },
    ],
  },
  {
    id: "business",
    title: "Business",
    text: "Know your restaurant, whenever you want.",
    items: [
      { icon: "📊", name: "Live Dashboard", desc: "Sales, orders and staff activity in one live view." },
      { icon: "📦", name: "Inventory Alerts", desc: "Low-stock warnings before ingredients run out." },
      { icon: "🏢", name: "Multi-branch Control", desc: "Manage every outlet from a single admin login." },
      { icon: "🔐", name: "Roles & Permissions", desc: "Each person sees only what their role allows." },
      { icon: "📈", name: "Reports & Analytics", desc: "Daily, weekly and monthly reports on sales and popular dishes." },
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
          the way Indian restaurants actually work. Every feature below is
          grouped by what it helps you do.
        </p>

        <nav className="fp-jump" aria-label="Jump to a section">
          {groups.map((group) => (
            <a href={`#${group.id}`} key={group.id}>
              {group.title}
            </a>
          ))}
        </nav>
      </section>

      {/* FEATURE GROUPS */}
      {groups.map((group, index) => (
        <section
          id={group.id}
          className={`page-section fp-group ${index % 2 === 1 ? "fp-alt" : ""}`}
          key={group.id}
        >
          <div className="page-container">
            <div className="fp-head">
              <span className="fp-num">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h2>{group.title}</h2>
                <p>{group.text}</p>
              </div>
            </div>

            <div className="fp-grid">
              {group.items.map((item) => (
                <article className="fp-card" key={item.name}>
                  <div className="fp-card-top">
                    <span className="fp-icon">{item.icon}</span>
                  </div>

                  <h3>
                    {item.name}
                    {item.soon && <em className="fp-soon">Coming soon</em>}
                  </h3>
                  <p>{item.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="page-section fp-cta-section">
        <div className="page-container fp-cta">
          <h2>See these features in action</h2>
          <p>Book a free 15-minute live demo, or explore each role's screen.</p>

          <div className="fp-cta-buttons">
            <Link to="/contact" className="btn btn-primary">
              Book Your Free Demo →
            </Link>
            <Link to="/roles" className="btn btn-outline">
              View Roles
            </Link>
          </div>

          <small>One Platform. Five Roles. Complete Restaurant Management.</small>
        </div>
      </section>
    </>
  );
}

export default FeaturesPage;