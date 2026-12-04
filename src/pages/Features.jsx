import React from "react";
import Reveal from "../components/Reveal";

function Features() {
  return (
    <section className="page-section" id="features">
      <div className="page-container">
        <div className="section-heading">
          <h2>Everything your restaurant needs</h2>
          <p>One platform, five roles, zero paperwork.</p>
        </div>

        <Reveal>
          <div className="bento">
            <div className="bento-item bento-big">
              <span className="bento-icon">📊</span>
              <h3>Live Dashboard</h3>
              <p>Sales, orders and staff activity in real time.</p>
            </div>
            <div className="bento-item">
              <span className="bento-icon">🛎️</span>
              <h3>Waiter App</h3>
              <p>Orders in seconds.</p>
            </div>
            <div className="bento-item">
              <span className="bento-icon">👨‍🍳</span>
              <h3>Kitchen Display</h3>
              <p>No paper slips.</p>
            </div>
            <div className="bento-item bento-wide">
              <span className="bento-icon">📱</span>
              <h3>Customer Ordering</h3>
              <p>Browse, order, pay and track food live.</p>
            </div>
            <div className="bento-item">
              <span className="bento-icon">📦</span>
              <h3>Inventory</h3>
              <p>Low-stock alerts.</p>
            </div>
            <div className="bento-item">
              <span className="bento-icon">🔐</span>
              <h3>Roles</h3>
              <p>Secure access.</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default Features;