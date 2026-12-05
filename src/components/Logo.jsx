import React from "react";
import "./Logo.css";

function Logo({ size = 44, showTagline = true }) {
  return (
    <div className="logo">
      <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <linearGradient id="logoGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#e11d48" />
            <stop offset="1" stopColor="#f97316" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="17" fill="url(#logoGrad)" />
        <path d="M13 31H51C51 43 43 51 32 51C21 51 13 43 13 31Z" fill="#fff" />
        <rect x="23" y="52.5" width="18" height="3.2" rx="1.6" fill="#fff" opacity="0.92" />
        <path d="M21 26C18 22 24 19 21 14" stroke="#fff" strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M43 26C40 22 46 19 43 14" stroke="#fff" strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M32 26C26.5 21.5 26 17.2 29.2 15.6C31 14.8 32 15.9 32 17C32 15.9 33 14.8 34.8 15.6C38 17.2 37.5 21.5 32 26Z" fill="#fff" />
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