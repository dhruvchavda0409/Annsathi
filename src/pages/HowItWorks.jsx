import React from "react";
import { Link } from "react-router-dom";
import CTA from "../components/CTA";
import "../styles/pages/HowItWorks.css";

const phases = [
  {
    number: "01",
    icon: "⚙️",
    title: "Setup & Menu",
    description:
      "Add your restaurant details, configure dishes with photos and taxes, design floor tables, and download ready-to-print table QR codes.",
  },
  {
    number: "02",
    icon: "📱",
    title: "Instant Ordering",
    description:
      "Guests scan the table QR or waiters punch orders on a tablet. The manager verifies and accepts orders instantly.",
  },
  {
    number: "03",
    icon: "🍳",
    title: "Kitchen & Prep",
    description:
      "Digital KOT appears on the chef's screen with order modifiers. The chef marks dishes Ready to alert the floor captain and waiter.",
  },
  {
    number: "04",
    icon: "🧾",
    title: "Billing & Insights",
    description:
      "The cashier generates a GST invoice with a dynamic UPI QR code. Payment settles, stock deducts, and the owner dashboard updates.",
  },
];

const onboardingSteps = [
  {
    number: "01",
    title: "Request Demo",
    description:
      "Share your restaurant type and get a personalized walkthrough.",
  },
  {
    number: "02",
    title: "Outlet Profile",
    description:
      "Enter GST details, address, operating hours, and tax percentages.",
  },
  {
    number: "03",
    title: "Upload Menu",
    description:
      "Add menu items, photos, categories, variations, and add-on modifiers.",
  },
  {
    number: "04",
    title: "Print QR Codes",
    description:
      "Generate branded table QR stands or stickers.",
  },
  {
    number: "05",
    title: "Add Staff Roles",
    description:
      "Assign secure logins to managers, chefs, waiters, and cashiers.",
  },
  {
    number: "06",
    title: "Go Live",
    description:
      "Staff open AnnSathi in a phone browser or on a PC and start serving guests.",
  },
  {
    number: "07",
    title: "Track & Maximize Profits",
    description:
      "Use reports to identify bestsellers, reduce kitchen waste, and optimize staff.",
  },
];

function HowItWorks() {
  return (
    <>
      <section className="how-hero">
        <div className="container">
          <span className="how-tag">FRICTIONLESS WORKFLOW</span>

          <h1>How AnnSathi Works</h1>

          <p>
            From initial restaurant setup to guest order,
            kitchen preparation, billing and business reports.
          </p>
        </div>
      </section>

      {/* Four Main Phases */}
      <section className="how-phases-section">
        <div className="container">

          <div className="how-section-heading">
            <span>OUR WORKFLOW</span>
            <h2>4 Simple Phases</h2>
            <p>
              Manage your complete restaurant operation
              through one connected platform.
            </p>
          </div>

          <div className="phase-grid">
            {phases.map((phase) => (
              <div className="phase-card" key={phase.number}>

                <div className="phase-number">
                  {phase.number}
                </div>

                <div className="phase-icon">
                  {phase.icon}
                </div>

                <h3>{phase.title}</h3>

                <p>{phase.description}</p>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Seven Onboarding Steps */}
      <section className="onboarding-section">
        <div className="container">

          <div className="how-section-heading">
            <span>FAST ONBOARDING</span>
            <h2>Ready to Go Live in 7 Quick Steps</h2>
            <p>
              Get your restaurant ready with a simple setup process.
            </p>
          </div>

          <div className="onboarding-grid">
            {onboardingSteps.map((step) => (
              <div className="onboarding-card" key={step.number}>

                <span className="onboarding-number">
                  STEP {step.number}
                </span>

                <h3>{step.title}</h3>

                <p>{step.description}</p>

              </div>
            ))}
          </div>

          <div className="how-bottom-link">
            <Link to="/contact">
              Start with a Free Demo →
            </Link>
          </div>

        </div>
      </section>

      <CTA />
    </>
  );
}

export default HowItWorks;