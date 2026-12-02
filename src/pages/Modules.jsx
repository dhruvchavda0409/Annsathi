
import React from "react";
import { Link } from "react-router-dom";

function Modules() {
  const modules = [
    {
      icon: "🧑",
      title: "Customer Module",
      description:
        "Discover restaurants, browse menus, order food, make payments and track orders.",
      features: ["Online Ordering", "Payments", "Live Tracking"],
      path: "/modules/customer",
      active: true
    },
    {
      icon: "👨‍💼",
      title: "Manager Module",
      description:
        "Manage restaurant operations, staff, inventory and sales reports.",
      features: ["Staff Management", "Inventory", "Reports"]
    },
    {
      icon: "👨‍🍳",
      title: "Chef Module",
      description:
        "Manage kitchen orders, food preparation and order completion.",
      features: ["Kitchen Display", "Order Queue", "Food Preparation"]
    },
    {
      icon: "🛡️",
      title: "Admin Module",
      description:
        "Manage restaurant branches, users and overall system settings.",
      features: ["Branch Management", "User Control", "Analytics"]
    },
    {
      icon: "🛎️",
      title: "Waiter Module",
      description:
        "Manage table orders, customer requests and restaurant service.",
      features: ["Table Management", "Order Taking", "Service Updates"]
    }
  ];

  return (
    <main className="modules-page">

      <section className="modules-hero">
        <div className="container">
          <span className="section-label">ANNASATHI ECOSYSTEM</span>

          <h1>
            Powerful Modules for
            <br />
            <span className="text-orange">
              Every Restaurant Role
            </span>
          </h1>

          <p>
            A connected restaurant management system
            designed to make every operation easier,
            faster and smarter.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">

          <div className="section-heading">
            <span className="section-label">EXPLORE MODULES</span>
            <h2>Choose Your Module</h2>
            <p>
              Every role gets the tools and features
              needed to perform better.
            </p>
          </div>

          <div className="all-modules-grid">
            {modules.map((module, index) => (
              <div className="all-module-card" key={index}>

                <div className="all-module-top">
                  <div className="module-icon">
                    {module.icon}
                  </div>

                  <span className="module-number">
                    0{index + 1}
                  </span>
                </div>

                <h3>{module.title}</h3>

                <p>{module.description}</p>

                <div className="module-tags">
                  {module.features.map((feature, i) => (
                    <span key={i}>{feature}</span>
                  ))}
                </div>

                <Link
                  to={module.active ? module.path : "/modules"}
                  className="module-link"
                >
                  {module.active
                    ? "Explore Module →"
                    : "Coming Soon →"}
                </Link>

              </div>
            ))}
          </div>

        </div>
      </section>

    </main>
  );
}

export default Modules;