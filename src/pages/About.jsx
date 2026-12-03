import React from "react";
import { Link } from "react-router-dom";
import "./About.css";

const stats = [
  { number: "5", label: "Role-Based Modules" },
  { number: "24/7", label: "Live Order Tracking" },
  { number: "100%", label: "Paperless Workflow" },
  { number: "1", label: "Connected System" },
];

const values = [
  {
    icon: "⚡",
    title: "Speed",
    text: "Orders move from table to kitchen in seconds, so customers wait less.",
  },
  {
    icon: "🎯",
    title: "Accuracy",
    text: "Digital orders remove handwriting mistakes and missed items.",
  },
  {
    icon: "🔗",
    title: "Connected",
    text: "Customer, waiter, chef, manager and admin all work in one system.",
  },
  {
    icon: "📈",
    title: "Growth",
    text: "Reports and analytics help owners make smarter business decisions.",
  },
];

const roles = [
  { icon: "🧑", title: "Customer", text: "Browse the menu, order and track food." },
  { icon: "🛎️", title: "Waiter", text: "Take orders and manage tables." },
  { icon: "👨‍🍳", title: "Chef", text: "Handle the kitchen order queue." },
  { icon: "👨‍💼", title: "Manager", text: "Manage staff, inventory and reports." },
  { icon: "🛡️", title: "Admin", text: "Control branches, users and settings." },
];

function About() {
  return (
    <>
      <section className="page-hero">
        <h1>
          About <span>Annasathi</span>
        </h1>
        <p>
          Annasathi is a smart restaurant management system that connects every
          person in a restaurant, from the customer to the owner, on one simple
          platform.
        </p>
      </section>

      <section className="page-section">
        <div className="page-container about-story">
          <div className="about-story-text">
            <span className="about-label">OUR STORY</span>
            <h2>Making restaurants run smoother</h2>
            <p>
              Many restaurants still depend on paper slips, phone calls and
              manual billing. This causes delays, wrong orders and lost
              revenue.
            </p>
            <p>
              Annasathi solves this with one connected system. Every role gets
              its own module, and all of them share live information, so the
              whole restaurant stays in sync.
            </p>
          </div>

          <div className="about-mission common-card">
            <h3>🎯 Our Mission</h3>
            <p>
              To make restaurant operations easier, faster and smarter, so
              owners can focus on great food and happy customers.
            </p>
            <h3>👁️ Our Vision</h3>
            <p>
              To become the most trusted digital partner for restaurants of
              every size.
            </p>
          </div>
        </div>
      </section>

      <section className="about-stats-section">
        <div className="page-container about-stats">
          {stats.map((item) => (
            <div className="about-stat" key={item.label}>
              <h3>{item.number}</h3>
              <p>{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="page-section">
        <div className="page-container">
          <div className="section-heading">
            <h2>What We Believe In</h2>
            <p>The values behind every feature we build.</p>
          </div>

          <div className="about-values">
            {values.map((item) => (
              <div className="common-card about-value" key={item.title}>
                <span className="about-icon">{item.icon}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section about-roles-section">
        <div className="page-container">
          <div className="section-heading">
            <h2>One System, Five Roles</h2>
            <p>Everyone in the restaurant gets the tools they need.</p>
          </div>

          <div className="about-roles">
            {roles.map((item) => (
              <div className="about-role" key={item.title}>
                <span className="about-icon">{item.icon}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="page-container about-cta">
          <h2>Ready to see Annasathi in action?</h2>
          <p>Explore the modules or get in touch with our team.</p>
          <div className="about-cta-buttons">
            <Link to="/modules" className="app-btn">
              Explore Modules
            </Link>
            <Link to="/contact" className="app-btn about-btn-outline">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default About;