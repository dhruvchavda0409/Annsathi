import React from "react";
import { Link } from "react-router-dom";
import "../styles/pages/CustomerModule.css";
import "../styles/pages/ModuleExtras.css";

function ModulePage({
  label = "",
  title = "",
  intro = "",
  actionsTitle = "",
  actionsSub = "",
  actions = [],
  screen = null,
  journeyTitle = "",
  journeySub = "",
  journey = [],
  whyTitle = "",
  benefits = [],
  ctaTitle = "",
  ctaText = "",
  backText = "",
}) {
  return (
    <>
      {/* HERO */}
      <section className="page-hero">
        <span className="section-label">{label}</span>
        <h1>{title}</h1>
        <p>{intro}</p>
      </section>

      {/* ACTIONS + PHONE */}
      <section className="page-section">
        <div className="page-container cm-layout">
          <div className="cm-actions">
            <div className="cm-heading">
              <h2>{actionsTitle}</h2>
              <p>{actionsSub}</p>
            </div>

            <div className="cm-grid">
              {actions.map((a) => (
                <div className="cm-card" key={a.title}>
                  <span className="cm-icon">{a.icon}</span>
                  <h3>
                    {a.title}
                    {a.soon && <em className="cm-soon">Coming soon</em>}
                  </h3>
                  <p>{a.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* PHONE MOCKUP */}
          <div className="cm-phone-wrap">
            <div className="cm-phone">
              <div className="cm-notch"></div>
              <div className="cm-screen">{screen}</div>
            </div>
          </div>
        </div>
      </section>

      {/* JOURNEY */}
      <section className="page-section cm-journey-section">
        <div className="page-container">
          <div className="section-heading">
            <h2>{journeyTitle}</h2>
            <p>{journeySub}</p>
          </div>

          <ol className="cm-journey">
            {journey.map((s, i) => (
              <li key={s.title}>
                <span className="cm-step">{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="page-section">
        <div className="page-container cm-benefits">
          <div>
            <span className="section-label">WHY IT HELPS</span>
            <h2>{whyTitle}</h2>
            <ul>
              {benefits.map((b) => (
                <li key={b}>✓ {b}</li>
              ))}
            </ul>
          </div>

          <div className="cm-cta-box">
            <h3>{ctaTitle}</h3>
            <p>{ctaText}</p>
            <Link to="/contact" className="btn btn-primary">
              Book Free Demo →
            </Link>
          </div>
        </div>
      </section>

      {/* BACK LINKS */}
      <section className="page-section cm-back-section">
        <div className="page-container cm-back">
          <h2>Explore other modules</h2>
          <p>{backText}</p>
          <div className="cm-back-buttons">
            <Link to="/modules" className="btn btn-primary">
              ← Back to All Modules
            </Link>
            <Link to="/roles" className="btn btn-outline">
              View All Roles
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default ModulePage;