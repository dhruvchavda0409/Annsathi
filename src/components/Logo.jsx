import React from "react";
import "./Logo.css";

function Logo({ size = 44, showTagline = true, dark = false }) {
  return (
    <div className={`logo ${dark ? "logo--dark" : ""}`}>
      <svg width={size} height={size} viewBox="0 0 96 96" aria-hidden="true">
        <defs>
          <linearGradient id="logoGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f97316" />
            <stop offset="1" stopColor="#e11d48" />
          </linearGradient>
        </defs>
        <rect x="4" y="4" width="88" height="88" rx="24" fill="url(#logoGrad)" />
        <circle cx="48" cy="29" r="4" fill="#fff" />
        <path d="M20 62 A28 28 0 0 1 76 62 Z" fill="#fff" />
        <rect x="14" y="66" width="68" height="6" rx="3" fill="#fff" />
        <path
          d="M38 53 L45 60 L58 46"
          fill="none"
          stroke="#e11d48"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <div className="logo-text">
        <span className="logo-name">
          Ann<span>Sathi</span>
        </span>
        {showTagline && <span className="logo-tagline">Smart Restaurant OS</span>}
      </div>
    </div>
  );
}

export default Logo;