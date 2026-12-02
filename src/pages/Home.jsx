
import React from "react";
import { Link } from "react-router-dom";
import CTA from "../components/CTA";
import "../styles/pages/Home.css";

function Home() {
  const features = [
    {
      icon: "🛒",
      title: "Smart POS",
      description: "Manage restaurant orders and billing easily."
    },
    {
      icon: "📦",
      title: "Order Management",
      description: "Track and manage every order in one place."
    },
    {
      icon: "👨‍🍳",
      title: "Kitchen Display",
      description: "Connect your kitchen with live order updates."
    },
    {
      icon: "📊",
      title: "Business Reports",
      description: "Understand sales and restaurant performance."
    }
  ];

  const modules = [
    {
      icon: "🧑",
      title: "Customer Module",
      description: "Online ordering, payments and order tracking.",
      path: "/modules/customer"
    },
    {
      icon: "👨‍💼",
      title: "Manager Module",
      description: "Manage staff, operations and restaurant performance."
    },
    {
      icon: "👨‍🍳",
      title: "Chef Module",
      description: "Manage kitchen orders and food preparation."
    },
    {
      icon: "🛡️",
      title: "Admin Module",
      description: "Control branches, users and system settings."
    }
  ];

  return (
    <main>

      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="container hero-grid">

          <div className="hero-content">
            <span className="hero-badge">
              ✨ COMPLETE RESTAURANT MANAGEMENT SYSTEM
            </span>

            <h1>
              Run Your Restaurant
              <br />
              <span>Smarter with Annasathi.</span>
            </h1>

            <p>
              One powerful platform to manage restaurant
              operations, customers, orders, kitchen,
              payments and business growth.
            </p>

            <div className="hero-buttons">
              <Link to="/modules" className="btn btn-primary">
                Explore Modules →
              </Link>

              <a href="#features" className="btn btn-outline">
                Discover Features
              </a>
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
                  <span className="dashboard-small">
                    RESTAURANT OVERVIEW
                  </span>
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
                  {[45, 70, 55, 90, 65, 100, 78].map(
                    (height, index) => (
                      <div className="chart-column" key={index}>
                        <div style={{ height: `${height}%` }}></div>
                        <span>
                          {["M", "T", "W", "T", "F", "S", "S"][index]}
                        </span>
                      </div>
                    )
                  )}
                </div>
              </div>

              <div className="dashboard-bottom">
                <span>🟢 All Systems Running</span>
                <span>Powered by Annasathi</span>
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

      {/* FEATURES */}
      <section className="section home-features" id="features">
        <div className="container">

          <div className="section-heading">
            <span className="section-label">
              POWERFUL FEATURES
            </span>

            <h2>
              Everything Your Restaurant
              <span className="text-orange"> Needs</span>
            </h2>

            <p>
              Simplify daily restaurant operations with
              smart and easy-to-use management tools.
            </p>
          </div>

          <div className="feature-grid">
            {features.map((feature, index) => (
              <div className="feature-card" key={index}>
                <div className="feature-icon">
                  {feature.icon}
                </div>

                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
                <span className="feature-arrow">→</span>
              </div>
            ))}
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
            <span className="section-label">ABOUT ANNASATHI</span>

            <h2>
              One Platform.
              <br />
              <span className="text-orange">
                Complete Control.
              </span>
            </h2>

            <p>
              Annasathi is a complete restaurant management
              platform designed to simplify restaurant
              operations. It brings customers, managers,
              chefs, waiters and administrators together.
            </p>

            <ul>
              <li>✓ Simplified restaurant management</li>
              <li>✓ Better customer experience</li>
              <li>✓ Faster order processing</li>
              <li>✓ Smarter business decisions</li>
            </ul>

            <Link to="/modules" className="btn btn-primary">
              Discover Annasathi →
            </Link>
          </div>

        </div>
      </section>

      {/* MODULES PREVIEW */}
      <section className="section home-modules">
        <div className="container">

          <div className="section-heading">
            <span className="section-label">OUR MODULES</span>
            <h2>One System, Multiple Roles</h2>
            <p>
              Dedicated tools for every person involved
              in restaurant management.
            </p>
          </div>

          <div className="module-grid">
            {modules.map((module, index) => (
              <div className="module-card" key={index}>
                <div className="module-icon">
                  {module.icon}
                </div>

                <h3>{module.title}</h3>
                <p>{module.description}</p>

                {module.path ? (
                  <Link to={module.path}>
                    Explore Module →
                  </Link>
                ) : (
                  <Link to="/modules">
                    View All Modules →
                  </Link>
                )}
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

      {/* CTA */}
      <CTA />

    </main>
  );
}

export default Home;