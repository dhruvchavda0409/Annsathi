
import React from "react";
import { Link } from "react-router-dom";
import "../styles/pages/FeaturesPage.css";

const groups = [
  {
    id: "admin",
    number: "01",
    role: "ADMIN CONTROL CENTER",
    title: "Admin Features",
    subtitle: "Your complete restaurant. One powerful dashboard.",
    description:
      "Manage your entire restaurant business from one place. Monitor performance, manage your team, control menus and make smarter business decisions.",
    icon: "🛡️",
    theme: "admin",
    items: [
      {
        icon: "📊",
        name: "Live Business Dashboard",
        desc: "Get a complete overview of today's sales, orders, revenue and restaurant performance.",
      },
      {
        icon: "👥",
        name: "Staff Management",
        desc: "Manage your restaurant team, assign responsibilities and organize staff accounts.",
      },
      {
        icon: "🔐",
        name: "Roles & Permissions",
        desc: "Control access for Admin, Manager, Chef and Waiter with role-based permissions.",
      },
      {
        icon: "🍽️",
        name: "Menu Management",
        desc: "Add, edit and organize food items, categories, prices and menu availability.",
      },
      {
        icon: "📈",
        name: "Reports & Analytics",
        desc: "Understand sales trends, popular dishes and business performance through reports.",
      },
      {
        icon: "📦",
        name: "Inventory Management",
        desc: "Monitor stock levels and identify ingredients that need restocking.",
      },
      {
        icon: "🏢",
        name: "Multi-Branch Management",
        desc: "Manage multiple restaurant outlets from a centralized business dashboard.",
      },
      {
        icon: "🧾",
        name: "GST Billing Settings",
        desc: "Configure business details and tax information for professional restaurant invoices.",
      },
      {
        icon: "📱",
        name: "QR Code Management",
        desc: "Generate and manage table QR codes for a smooth customer ordering experience.",
      },
    ],
  },

  {
    id: "manager",
    number: "02",
    role: "RESTAURANT OPERATIONS",
    title: "Manager Features",
    subtitle: "Complete control over your restaurant floor.",
    description:
      "Handle daily restaurant operations, manage incoming orders, monitor tables and coordinate your team without confusion.",
    icon: "👨‍💼",
    theme: "manager",
    items: [
      {
        icon: "🪑",
        name: "Table & Floor Control",
        desc: "View available, occupied and reserved tables and manage restaurant seating.",
      },
      {
        icon: "🛍️",
        name: "Live Order Management",
        desc: "View incoming orders, accept requests and monitor order progress in real time.",
      },
      {
        icon: "🧾",
        name: "Billing Management",
        desc: "Generate customer bills, review order totals and manage payment status.",
      },
      {
        icon: "🏷️",
        name: "Discounts & Offers",
        desc: "Apply eligible discounts and offers to customer orders.",
      },
      {
        icon: "👨‍🍳",
        name: "Kitchen Coordination",
        desc: "Coordinate with chefs and monitor food preparation and order readiness.",
      },
      {
        icon: "🔔",
        name: "Order Notifications",
        desc: "Stay updated when new orders arrive or completed dishes are ready to serve.",
      },
    ],
  },

  {
    id: "chef",
    number: "03",
    role: "SMART KITCHEN",
    title: "Chef Features",
    subtitle: "A faster and more organized kitchen.",
    description:
      "Keep kitchen operations organized with a live order board. Help chefs prepare dishes efficiently and update order status.",
    icon: "👨‍🍳",
    theme: "chef",
    items: [
      {
        icon: "🖥️",
        name: "Kitchen Display System",
        desc: "View all incoming food orders on one organized kitchen screen.",
      },
      {
        icon: "⏱️",
        name: "Preparation Timers",
        desc: "Track preparation time and organize cooking tasks efficiently.",
      },
      {
        icon: "🍳",
        name: "Order Preparation",
        desc: "View dish details, quantities and special instructions for every order.",
      },
      {
        icon: "✅",
        name: "Order Status Updates",
        desc: "Update orders from pending to preparing and ready for serving.",
      },
      {
        icon: "🔔",
        name: "Ready Order Alerts",
        desc: "Notify the service team when dishes are ready to be delivered.",
      },
      {
        icon: "🚫",
        name: "Sold-out Control",
        desc: "Mark unavailable food items so customers cannot order them.",
      },
    ],
  },

  {
    id: "waiter",
    number: "04",
    role: "FAST TABLE SERVICE",
    title: "Waiter Features",
    subtitle: "Better service. Faster order delivery.",
    description:
      "Make table service easier for waiters. Take orders, manage customer requests and stay connected with the kitchen.",
    icon: "🛎️",
    theme: "waiter",
    items: [
      {
        icon: "📱",
        name: "Quick Order Taking",
        desc: "Enter customer orders quickly using a mobile phone or tablet.",
      },
      {
        icon: "🪑",
        name: "Table Management",
        desc: "View assigned tables and keep track of customer service requirements.",
      },
      {
        icon: "🍽️",
        name: "Order Tracking",
        desc: "Check the preparation status of customer orders without visiting the kitchen.",
      },
      {
        icon: "🔔",
        name: "Ready-to-Serve Alerts",
        desc: "Get notified when kitchen orders are ready for customer delivery.",
      },
      {
        icon: "📝",
        name: "Special Instructions",
        desc: "Add customer requests and special food instructions while taking orders.",
      },
      {
        icon: "⚡",
        name: "Fast Service Updates",
        desc: "Keep table service organized with quick order and status updates.",
      },
    ],
  },

  {
    id: "customer",
    number: "05",
    role: "DIGITAL CUSTOMER EXPERIENCE",
    title: "Customer Features",
    subtitle: "A simple and convenient dining experience.",
    description:
      "Let customers explore the menu, place orders and follow their food journey directly from their smartphones.",
    icon: "🧑",
    theme: "customer",
    items: [
      {
        icon: "📱",
        name: "Scan & View QR Menu",
        desc: "Scan the table QR code and instantly explore the restaurant menu.",
      },
      {
        icon: "🍕",
        name: "Digital Food Menu",
        desc: "Browse food items, descriptions, prices and available dishes.",
      },
      {
        icon: "🛒",
        name: "Easy Online Ordering",
        desc: "Select dishes, add quantities and place orders directly from your phone.",
      },
      {
        icon: "📍",
        name: "Live Order Tracking",
        desc: "Follow order progress from confirmation to food preparation and serving.",
      },
      {
        icon: "💳",
        name: "UPI QR Payments",
        desc: "Pay conveniently using supported UPI payment applications.",
      },
      {
        icon: "🧾",
        name: "Digital Bill",
        desc: "View your order bill and access digital receipt details.",
      },
    ],
  },
];

function FeaturesPage() {
  return (
    <>
      {/* HERO */}
      <section className="fp-hero">
        <div className="fp-hero-content">
          <span className="fp-hero-badge">
            ✨ POWERFUL FEATURES OF ANNSATHI
          </span>

          <h1>
            Everything Your Restaurant
            <span> Needs to Grow.</span>
          </h1>

          <p>
            From complete business control to seamless customer ordering,
            AnnSathi brings every restaurant role together in one smart platform.
          </p>

          <div className="fp-hero-actions">
            <Link to="/contact" className="fp-btn fp-btn-primary">
              Book Free Demo →
            </Link>

            <a href="#admin" className="fp-btn fp-btn-light">
              Explore Features ↓
            </a>
          </div>

          <div className="fp-hero-points">
            <span>✓ 5 Dedicated Modules</span>
            <span>✓ Smart Restaurant Operations</span>
            <span>✓ One Connected Platform</span>
          </div>
        </div>
      </section>

      {/* ROLE OVERVIEW */}
      <section className="fp-overview">
        <div className="fp-overview-grid">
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

      {/* ROLE-WISE FEATURES */}
      {groups.map((group, index) => (
        <section
          className={`fp-group ${index % 2 !== 0 ? "fp-alt" : ""} fp-${group.theme}`}
          id={group.id}
          key={group.id}
        >
          <div className="fp-container">
            <div className="fp-section-heading">
              <div className="fp-heading-left">
                <span className="fp-num">{group.number}</span>
                <div>
                  <span className="fp-role-label">
                    {group.role}
                  </span>
                  <h2>{group.title}</h2>
                  <h3>{group.subtitle}</h3>
                </div>
              </div>

              <div className="fp-role-icon">
                {group.icon}
              </div>
            </div>

            <p className="fp-group-description">
              {group.description}
            </p>

            <div className="fp-grid">
              {group.items.map((item, itemIndex) => (
                <article
                  className="fp-card"
                  key={item.name}
                  style={{ "--card-index": itemIndex }}
                >
                  <div className="fp-card-top">
                    <span className="fp-icon">{item.icon}</span>
                    <span className="fp-card-number">
                      {String(itemIndex + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h4>{item.name}</h4>
                  <p>{item.desc}</p>

                  <div className="fp-card-line"></div>
                </article>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* FINAL CTA */}
      <section className="fp-cta-section">
        <div className="fp-cta">
          <span className="fp-cta-icon">🚀</span>

          <h2>
            Ready to Make Your Restaurant
            <span> Smarter?</span>
          </h2>

          <p>
            Discover how AnnSathi can simplify your restaurant operations,
            improve service and help your business grow.
          </p>

          <div className="fp-cta-buttons">
            <Link to="/contact" className="fp-btn fp-btn-primary">
              Book Your Free Demo →
            </Link>

            <Link to="/roles" className="fp-btn fp-btn-light">
              Explore Roles
            </Link>
          </div>

          <small>One Platform. Five Roles. Complete Restaurant Management.</small>
        </div>
      </section>
    </>
  );
}

export default FeaturesPage;
