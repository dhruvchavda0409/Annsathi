import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "./About.css";

/* ---------- SVG ICONS (koi package install karne ki zaroorat nahi) ---------- */
const ICON_PATHS = {
  zap: <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />,
  target: (
    <>
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" />
    </>
  ),
  link: (
    <>
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </>
  ),
  growth: (
    <>
      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
      <polyline points="16 7 22 7 22 13" />
    </>
  ),
  user: (
    <>
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </>
  ),
  waiter: (
    <>
      <path d="M4 17a8 8 0 0 1 16 0" />
      <path d="M3 17h18" />
      <path d="M2 20.5h20" />
      <path d="M12 9V6" />
      <path d="M10 6h4" />
    </>
  ),
  chef: (
    <>
      <path d="M6 13.87A4 4 0 0 1 7.41 6a5.11 5.11 0 0 1 1.05-1.54 5 5 0 0 1 7.08 0A5.11 5.11 0 0 1 16.59 6 4 4 0 0 1 18 13.87V21H6Z" />
      <line x1="6" y1="17" x2="18" y2="17" />
    </>
  ),
  manager: (
    <>
      <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </>
  ),
  shield: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />,
  eye: (
    <>
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
};

function Icon({ name, size = 32 }) {
  return (
    <svg
      className="svg-icon"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICON_PATHS[name]}
    </svg>
  );
}

/* ---------- LABEL STYLE ---------- */
const labelStyle = {
  display: "inline-block",
  position: "relative",
  top: "-14px", // vadhare upar: ni value motti karo = vadhare upar
  marginBottom: "6px",
  padding: "10px 24px",
  borderRadius: "999px",
  fontSize: "17px", // LIVE ORDER JOURNEY jevu motu text
  fontWeight: 800,
  letterSpacing: "0.6px",
  background: "#fff1e6",
  color: "#ea580c", // LIVE ORDER JOURNEY jevo orange
  border: "1.5px solid #f97316",
  boxShadow: "0 4px 14px rgba(249, 115, 22, 0.28)", // orange glow
  cursor: "default",
};

/* ---------- DATA ---------- */
const stats = [
  { end: 5, suffix: "", label: "Role-Based Modules" },
  { end: 24, suffix: "/7", label: "Live Order Tracking" },
  { end: 100, suffix: "%", label: "Paperless Workflow" },
  { end: 1, suffix: "", label: "Connected System" },
];

const values = [
  {
    icon: "zap",
    title: "Speed",
    text: "Orders move from table to kitchen in seconds, so customers wait less.",
  },
  {
    icon: "target",
    title: "Accuracy",
    text: "Digital orders remove handwriting mistakes and missed items.",
  },
  {
    icon: "link",
    title: "Connected",
    text: "Customer, waiter, chef, manager and admin all work in one system.",
  },
  {
    icon: "growth",
    title: "Growth",
    text: "Reports and analytics help owners make smarter business decisions.",
  },
];

const roles = [
  { icon: "user", title: "Customer", text: "Browse the menu, order and track food." },
  { icon: "waiter", title: "Waiter", text: "Take orders and manage tables." },
  { icon: "chef", title: "Chef", text: "Handle the kitchen order queue." },
  { icon: "manager", title: "Manager", text: "Manage staff, inventory and reports." },
  { icon: "shield", title: "Admin", text: "Control branches, users and settings." },
];

/* ---------- HOOKS ---------- */

/* Element screen par aate hi visible = true (sirf ek baar) */
function useInView(threshold = 0.25) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, visible];
}

/* Number ko 0 se end tak ginti mein badhata hai */
function useCountUp(end, start, duration = 1800) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!start) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) {
      setValue(end);
      return;
    }

    let frame;
    const t0 = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - t0) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
      setValue(Math.round(eased * end));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [end, start, duration]);

  return value;
}

/* ---------- COMPONENTS ---------- */

/* Ek stat card: fade-in + count-up */
function AnimatedStat({ end, suffix, label, index, visible }) {
  const count = useCountUp(end, visible);

  return (
    <div
      className="about-stat"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(30px)",
        transition: "opacity 0.7s ease, transform 0.7s ease",
        transitionDelay: `${index * 150}ms`,
      }}
    >
      <h3 style={{ fontVariantNumeric: "tabular-nums" }}>
        {count}
        {suffix}
      </h3>
      <p>{label}</p>
    </div>
  );
}

function About() {
  const [statsRef, statsVisible] = useInView(0.3);

  return (
    <>
      <section className="page-hero">
        <h1>
          About <span>Annsathi</span>
        </h1>
        <p>
          Annsathi is a smart restaurant management system that connects every
          person in a restaurant, from the customer to the owner, on one simple
          platform.
        </p>
      </section>

      <section className="page-section">
        {/* OUR STORY label: poora page ni barabar vachche (center). Hover ma kai nahi thay. */}
        <div className="page-container" style={{ textAlign: "center", marginBottom: "24px" }}>
          <span className="section-label" style={labelStyle}>
            OUR STORY
          </span>
        </div>

        <div className="page-container about-story">
          <div className="about-story-text">
            <h2>Making restaurants run smoother</h2>
            <p>
              Many restaurants still depend on paper slips, phone calls and
              manual billing. This causes delays, wrong orders and lost
              revenue.
            </p>
            <p>
              Annsathi solves this with one connected system. Every role gets
              its own module, and all of them share live information, so the
              whole restaurant stays in sync.
            </p>
          </div>

          <div className="about-mission common-card">
            <h3 className="about-heading-with-icon">
              <span className="about-icon-svg about-icon-svg--small">
                <Icon name="target" size={22} />
              </span>
              Our Mission
            </h3>
            <p>
              To make restaurant operations easier, faster and smarter, so
              owners can focus on great food and happy customers.
            </p>
            <h3 className="about-heading-with-icon">
              <span className="about-icon-svg about-icon-svg--small">
                <Icon name="eye" size={22} />
              </span>
              Our Vision
            </h3>
            <p>
              To become the most trusted digital partner for restaurants of
              every size.
            </p>
          </div>
        </div>
      </section>

      <section className="about-stats-section" ref={statsRef}>
        <div className="page-container about-stats">
          {stats.map((item, i) => (
            <AnimatedStat
              key={item.label}
              end={item.end}
              suffix={item.suffix}
              label={item.label}
              index={i}
              visible={statsVisible}
            />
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
                <span className="about-icon about-icon-svg">
                  <Icon name={item.icon} />
                </span>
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
                <span className="about-icon about-icon-svg">
                  <Icon name={item.icon} />
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="page-container about-cta">
          <h2>Ready to see Annsathi in action?</h2>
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
