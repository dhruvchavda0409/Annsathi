import React from "react";
import { Link } from "react-router-dom";
import "./TopStrip.css";

function TopStrip() {
  return (
    <div className="top-strip">
      <span className="strip-dot"></span>
      <span>GST-Ready Billing & Instant UPI QR Payments for Restaurants</span>
      <Link to="/contact">Book Free Live Demo →</Link>
    </div>
  );
}

export default TopStrip;    