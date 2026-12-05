import React from "react";
import { Link } from "react-router-dom";
import CTA from "../components/CTA";
import FeaturesPage from "./FeaturesPage";
import "../styles/pages/Home.css";

const modules = [
  {
    icon: "🧑",
    title: "Customer Module",
    description: "Online ordering, payments and order tracking.",
    path: "/modules/customer",
  },
  {
    icon: "👨‍💼",
    title: "Manager Module",
    description: "Manage staff, operations and restaurant performance.",
    path: "/modules/manager",
  },
  {
    icon: "👨‍🍳",
    title: "Chef Module",
    description: "Manage kitchen orders and food preparation.",
    path: "/modules/chef",
  },
  {
    icon: "🛡️",
    title: "Admin Module",
    description: "Control branches, users and system settings.",
    path: "/modules/admin",
  },
  {
    icon: "🛎️",
    title: "Waiter Module",
    description: "Take orders, manage tables and serve customers.",
    path: "/modules/waiter",
  },
];

const weekDays = ["M", "T", "W", "T", "F", "S", "S"];
const weekHeights = [45, 70, 55, 90, 65, 100, 78];

const facts = [
  { value: "5", label: "Role-based modules" },
  { value: "GST", label: "Ready billing" },
  { value: "UPI", label: "QR payments" },
  { value: "Live", label: "Kitchen display" },
];

const steps = [
  {
    icon: "📱",
    title: "Guest scans & orders",
    text: "Customers scan the table QR, browse the menu and place the order from their phone.",
  },
  {
    icon: "👨‍🍳",
    title: "Kitchen gets it live",
    text: "The order reaches the chef screen instantly. Waiters get an alert when food is ready.",
  },
  {
    icon: "🧾",
    title: "Bill, pay, report",
    text: "Generate GST bill, take UPI payment and see sales reports in real time.",
  },
];

function Home() {
  return (
    <>
      {/* HERO */}
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-content">
            <span className="hero-badge">
              ✨ COMPLETE RESTAURANT MANAGEMENT SYSTEM
            </span>

            <h1>
              Run Your Restaurant
              <br />
              <span>Smarter with AnnSathi.</span>
            </h1>

            <p>
              One powerful platform to manage restaurant operations, customers,
              orders, kitchen, payments and business growth.
            </p>

            <div className="hero-buttons">
              <Link to="/contact" className="btn btn-primary">
                Book Free Demo →
              </Link>

              <Link to="/modules" className="btn btn-outline">
                Explore Modules
              </Link>
            </div>

            <div className="hero-trust">
              <span>✓ Easy Management</span>
              <span>✓ Smart Operations</span>
              <span>✓ All-in-One Platform</span>
            </div>
          </div>

          <div className="hero-image-area">
            <div className="hero-decoration decoration-one"></div>
            <div className="hero-decoration decoration-two"></div>

            <div className="dashboard-card">
              <div className="dashboard-top">
                <div>
                  <span className="dashboard-small">RESTAURANT OVERVIEW</span>
                  <h3>Business Dashboard</h3>
                </div>
                <span className="live-dot">● Live</span>
              </div>

              <div className="dashboard-stats">
                <div className="stat-box">
                  <span>Total Orders</span>
                  <h2>248</h2>
                  <small>↗ Today's activity</small>
                </div>

                <div className="stat-box">
                  <span>Total Revenue</span>
                  <h2>₹48.5K</h2>
                  <small>↗ Sales overview</small>
                </div>
              </div>

              <div className="dashboard-chart">
                <div className="chart-heading">
                  <strong>Weekly Performance</strong>
                  <span>Last 7 days</span>
                </div>

                <div className="chart-bars">
                  {weekHeights.map((height, index) => (
                    <div className="chart-column" key={index}>
                      <div style={{ height: `${height}%` }}></div>
                      <span>{weekDays[index]}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="dashboard-bottom">
                <span>🟢 All Systems Running</span>
                <span>Powered by AnnSathi</span>
              </div>
            </div>

            <div className="floating-card floating-orders">
              <span>🛍️</span>
              <div>
                <strong>New Order</strong>
                <small>Order received!</small>
              </div>
            </div>

            <div className="floating-card floating-kitchen">
              <span>👨‍🍳</span>
              <div>
                <strong>Kitchen Ready</strong>
                <small>Operations active</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FACT STRIP */}
      <section className="home-strip">
        <div className="container strip-grid">
          {facts.map((f) => (
            <div className="strip-item" key={f.label}>
              <b>{f.value}</b>
              <span>{f.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES (bento, id="features" is inside Features.jsx) */}
      <FeaturesPage />

      {/* HOW IT WORKS */}
      <section className="section home-hiw" id="how">
        <div className="container">
          <div className="section-heading">
            <span className="section-label">HOW IT WORKS</span>
            <h2>From table to bill in 3 simple steps</h2>
            <p>No paper slips, no confusion, no waiting.</p>
          </div>

          <div className="hiw-grid">
            {steps.map((s, i) => (
              <div className="hiw-card" key={s.title}>
                <span className="hiw-number">{i + 1}</span>
                <div className="hiw-icon">{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>

          <div className="hiw-action">
            <Link to="/how-it-works" className="btn btn-outline">
              See Full Walkthrough →
            </Link>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="section home-about" id="about">
        <div className="container about-grid">
          <div className="about-illustration">
            <div className="about-main-icon">🍽️</div>
            <div className="about-mini-icon">📊</div>
            <div className="about-mini-icon second">🚀</div>
          </div>

          <div className="about-content">
            <span className="section-label">ABOUT ANNSATHI</span>

            <h2>
              One Platform.
              <br />
              <span className="text-orange">Complete Control.</span>
            </h2>

            <p>
              AnnSathi is a complete restaurant management platform designed to
              simplify restaurant operations. It brings customers, managers,
              chefs, waiters and administrators together.
            </p>

            <ul>
              <li>✓ Simplified restaurant management</li>
              <li>✓ Better customer experience</li>
              <li>✓ Faster order processing</li>
              <li>✓ Smarter business decisions</li>
            </ul>

            <Link to="/about" className="btn btn-primary">
              Discover AnnSathi →
            </Link>
          </div>
        </div>
      </section>

      {/* MODULES */}
      <section className="section home-modules">
        <div className="container">
          <div className="section-heading">
            <span className="section-label">OUR MODULES</span>
            <h2>One System, Multiple Roles</h2>
            <p>
              Dedicated tools for every person involved in restaurant
              management.
            </p>
          </div>

          <div className="module-grid">
            {modules.map((item) => (
              <div className="module-card" key={item.title}>
                <div className="module-icon">{item.icon}</div>

                <h3>{item.title}</h3>
                <p>{item.description}</p>

                <Link to={item.path}>Explore Module →</Link>
              </div>
            ))}
          </div>

          <div className="modules-action">
            <Link to="/modules" className="btn btn-primary">
              View All Modules →
            </Link>
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}

export default Home;