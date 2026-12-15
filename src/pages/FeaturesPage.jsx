
import React from "react";
import { Link } from "react-router-dom";
import "../styles/pages/FeaturesPage.css";

/* FEATURE GROUPS */

const groups = [
  {
    id: "ordering",
    title: "Ordering",
    text: "Make ordering fast for guests and waiters.",
    icon: "📱",
    items: [
      {
        icon: "📱",
        name: "QR Menu Ordering",
        desc: "Guests scan the table QR, browse the menu and order from their own phone.",
      },
      {
        icon: "🪑",
        name: "Table Management",
        desc: "See which tables are free, occupied or reserved in real time.",
      },
      {
        icon: "📝",
        name: "Fast Order Taking",
        desc: "Waiters punch orders on a phone or tablet, with special notes.",
      },
    ],
  },

  {
    id: "kitchen",
    title: "Kitchen",
    text: "No paper slips, no shouting, no missed dishes.",
    icon: "👨‍🍳",
    items: [
      {
        icon: "🖥️",
        name: "Kitchen Display",
        desc: "All incoming orders on one screen, in the order they arrive.",
      },
      {
        icon: "🔔",
        name: "Ready Alerts",
        desc: "Waiters get an instant alert when a dish is ready to serve.",
      },
      {
        icon: "🚫",
        name: "Sold-out Control",
        desc: "Chefs mark a dish unavailable so guests cannot order it.",
      },
    ],
  },

  {
    id: "billing",
    title: "Billing",
    text: "Clean bills and quick payments.",
    icon: "🧾",
    items: [
      {
        icon: "🧾",
        name: "GST-ready Billing",
        desc: "Generate proper bills with tax details in a few taps.",
      },
      {
        icon: "💳",
        name: "UPI QR Payments",
        desc: "Guests pay with any UPI app by scanning a QR code.",
      },
      {
        icon: "🏷️",
        name: "Discounts & Offers",
        desc: "Apply discounts and run offers to bring customers back.",
      },
    ],
  },

  {
    id: "business",
    title: "Business",
    text: "Know your restaurant, whenever you want.",
    icon: "📊",
    items: [
      {
        icon: "📊",
        name: "Live Dashboard",
        desc: "Sales, orders and staff activity in one live view.",
      },
      {
        icon: "📦",
        name: "Inventory Alerts",
        desc: "Low-stock warnings before ingredients run out.",
        soon: true,
      },
      {
        icon: "🏢",
        name: "Multi-branch Control",
        desc: "Manage every outlet from a single admin login.",
        soon: true,
      },
      {
        icon: "🔐",
        name: "Roles & Permissions",
        desc: "Each person sees only what their role allows.",
      },
      {
        icon: "📈",
        name: "Reports & Analytics",
        desc: "Daily, weekly and monthly reports on sales and popular dishes.",
      },
    ],
  },
];

function FeaturesPage() {
  return (
    <>
      {/* PAGE HERO */}

      <section className="page-hero">
        <span className="section-label">FEATURES</span>
        <h1>
          Everything your restaurant{" "}
          <span>needs</span>
        </h1>

        <p>
          One platform for ordering, kitchen, billing and reports,
          built for the way Indian restaurants actually work.
          Every feature below belongs to the AnnSathi system.
        </p>

        {/* JUMP NAVIGATION */}

        <nav className="fp-jump" aria-label="Jump to a section">
          {groups.map((group) => (
            <a
              href={`#${group.id}`}
              className={`fp-overview-card ${group.theme}`}
              key={group.id}
            >
              <span>{group.icon}</span>
              <strong>{group.title.replace(" Features", "")}</strong>
              <small>Explore module ↗</small>
            </a>
          ))}
        </div>
      </section>


      {/* FEATURE GROUPS */}

      {groups.map((group, index) => (
        <section
          className={`page-section fp-group ${
            index % 2 === 1 ? "fp-alt" : ""
          }`}
          id={group.id}
          className={`page-section fp-group ${index % 2 === 1 ? "fp-alt" : ""}`}
          key={group.id}
        >
          <div className="fp-container">

            {/* SECTION HEADING */}

            <div className="fp-section-heading">

              <div className="fp-heading-left">

                <span className="fp-num">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div>
                  <span className="fp-role-label">
                    ANNSATHI FEATURES
                  </span>

                  <h2>
                    {group.title}
                  </h2>

                  <h3>
                    {group.text}
                  </h3>
                </div>

              </div>

              <div className="fp-role-icon">
                {group.icon}
              </div>
            </div>


            {/* FEATURE CARDS */}

            <div className="fp-grid">

              {group.items.map((item) => (
                <article
                  className="fp-card"
                  key={item.name}
                >

                  <span className="fp-icon">
                    {item.icon}
                  </span>

                  <h3>
                    {item.name}

                    {item.soon && (
                      <em className="fp-soon">
                        Coming soon
                      </em>
                    )}
                  </h3>

                  <p>
                    {item.desc}
                  </p>

                  <div className="fp-card-line"></div>

                </article>
              ))}
            </div>
          </div>
        </section>
      ))}


      {/* CTA SECTION */}

      <section className="page-section fp-cta-section">

        <div className="page-container fp-cta">

          <h2>
            See these features in action
          </h2>

          <p>
            Book a free 15-minute live demo, or explore each role's screen.
          </p>

          <div className="fp-cta-buttons">

            <Link
              to="/contact"
              className="fp-btn fp-btn-primary"
            >
              Book Your Free Demo →
            </Link>

            <Link
              to="/roles"
              className="btn btn-outline"
            >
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