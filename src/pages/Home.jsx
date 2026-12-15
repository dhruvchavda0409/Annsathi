import React from "react";
import { Link } from "react-router-dom";
import { Users, QrCode, ChefHat, FileText } from "lucide-react";

import CTA from "../components/CTA";
import LiveJourney from "../components/LiveJourney";
import PhoneShots from "../components/PhoneShots";

import "../styles/pages/Home.css";
import "../styles/pages/HomeReal.css";

const IMG = "/images/gallery/";

/* Order Modules page jaisa: Customer, Manager, Chef, Waiter, Admin */
const modules = [
  { icon: "🧑", title: "Customer Module", description: "Scan the QR, order, track the order live and get the bill.", path: "/modules/customer", img: "customer-menu.webp" },
  { icon: "👨‍💼", title: "Manager Module", description: "Accept orders, control tables and run the floor live.", path: "/modules/manager", img: "manager-floor-control.webp" },
  { icon: "👨‍🍳", title: "Chef Module", description: "Cook from a live board with timers and one-tap status.", path: "/modules/chef", img: "kitchen-preparing.webp" },
  { icon: "🛎️", title: "Waiter Module", description: "Ready-to-serve alerts, floor tables and fast order entry.", path: "/modules/waiter", img: "waiter-serve.webp" },
  { icon: "🛡️", title: "Admin Module", description: "Revenue, staff, menu and table QR setup in one place.", path: "/modules/admin", img: "admin-dashboard.webp" },
];

const facts = [
  { icon: Users, value: "5", label: "Role-based modules" },
  { icon: QrCode, value: "QR", label: "Table ordering" },
  { icon: ChefHat, value: "Live", label: "Kitchen board" },
  { icon: FileText, value: "PDF", label: "Invoice & receipts" },
];

/* About section ke bade phone me ek ke baad ek screens */
const phoneShots = [
  { src: IMG + "customer-welcome.webp", alt: "Customer scans the QR and enters a name", label: "Scan & start" },
  { src: IMG + "customer-menu.webp", alt: "Customer browses the menu", label: "Menu" },
  { src: IMG + "customer-cart.webp", alt: "Customer reviews the cart", label: "Cart" },
  { src: IMG + "customer-track-order.webp", alt: "Customer tracks the order live", label: "Track & bill" },
  { src: IMG + "customer-bill.webp", alt: "Customer invoice and payment method", label: "Invoice & pay" },
  { src: IMG + "customer-bill-paid.webp", alt: "Customer bill settled", label: "Bill settled" },
  { src: IMG + "customer-receipt.webp", alt: "Customer PDF receipt", label: "PDF receipt" },
];

function Home() {
  return (
    <>
      {/* HERO */}
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-content">
            <span className="hero-badge">
              <span aria-hidden="true">✨ </span>COMPLETE RESTAURANT MANAGEMENT SYSTEM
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
            <div className="hero-decoration decoration-one" aria-hidden="true"></div>
            <div className="hero-decoration decoration-two" aria-hidden="true"></div>

            <figure className="hero-shot">
              <div className="hs-bar">
                <i></i><i></i><i></i>
                <span>Business Dashboard</span>
                <em>● Live</em>
              </div>

              <img
                src={IMG + "business-dashboard.webp"}
                alt="AnnSathi admin business dashboard"
                width="1586"
                height="860"
                fetchpriority="high"
                decoding="async"
              />
            </figure>

            <div className="floating-card floating-orders" aria-hidden="true">
              <span>🛍️</span>
              <div>
                <strong>New Order #239</strong>
                <small>Table 13 • 4 dishes</small>
              </div>
            </div>

            <div className="floating-card floating-kitchen" aria-hidden="true">
              <span>👨‍🍳</span>
              <div>
                <strong>Kitchen Ready</strong>
                <small>Order #239 is ready to serve</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FACT STRIP */}
      <section className="home-strip">
        <div className="container strip-grid">
          {facts.map(({ icon: Icon, value, label }) => (
            <div className="strip-item" key={label}>
              <div className="strip-icon" aria-hidden="true">
                <Icon size={30} strokeWidth={2.2} />
              </div>
              <b>{value}</b>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* LIVE ORDER JOURNEY */}
      <LiveJourney />

      {/* ABOUT */}
      <section className="section home-about" id="about">
        <div className="container about-label-wrap">
          <span className="section-label">ABOUT ANNSATHI</span>
        </div>

        <div className="container about-grid">
          <div className="about-collage">
            <figure className="ac-main">
              <div className="hs-bar">
                <i></i><i></i><i></i>
                <span>Floor Control</span>
              </div>
              <img
                src={IMG + "manager-floor-control.webp"}
                alt="Manager floor control screen"
                loading="lazy"
                decoding="async"
              />
            </figure>

            <div className="ac-device">
              <div className="ac-device-frame">
                <span className="ac-device-cam" aria-hidden="true" />
                <div className="ac-device-screen">
                  <PhoneShots shots={phoneShots} ratio="1100 / 1595" interval={3000} />
                </div>
              </div>
            </div>
          </div>

          <div className="about-content">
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
              <div className="module-card" key={item.path}>
                <div className="module-thumb">
                  <img
                    src={IMG + item.img}
                    alt={`${item.title} screen`}
                    loading="lazy"
                    decoding="async"
                  />
                </div>

                <h3>
                  <span className="mi" aria-hidden="true">{item.icon}</span>
                  {item.title}
                </h3>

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

      {/* CTA */}
      <CTA />
    </>
  );
}

export default Home;