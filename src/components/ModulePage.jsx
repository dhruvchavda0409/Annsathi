import React from "react";
import { Link } from "react-router-dom";
import "./ModulePage.css";

/* screenType:
   "phone"   = actions on the left, one phone frame on the right
   "phones"  = wide panel with a row of phones on top, actions below (Customer, Waiter)
   "browser" = details on the left, photo on the right (Chef, Manager, Admin)
   flip      = (browser only) put the photo on the left instead */
function ModulePage({
  label,
  title,
  intro,
  actionsTitle,
  actionsSub,
  actions = [],
  screen,
  screenType = "phone",
  flip = false,
  journeyTitle,
  journeySub,
  journey = [],
  whyTitle,
  benefits = [],
  ctaTitle,
  ctaText,
  backText,
}) {
  const isPhone = screenType === "phone";
  const isSide = screenType === "browser";

  const gridClass = isPhone || isSide ? "mp-actions-2" : "mp-actions-4";

  const actionGrid = (
    <div className={`mp-actions ${gridClass}`}>
      {actions.map((a) => (
        <div className="mp-action" key={a.title}>
          <span className="mp-icon">{a.icon}</span>
          <h3>{a.title}</h3>
          <p>{a.text}</p>
        </div>
      ))}
    </div>
  );

  const heading = (
    <div className="mp-heading">
      <h2>{actionsTitle}</h2>
      <p>{actionsSub}</p>
    </div>
  );

  return (
    <>
      {/* HERO */}
      <section className="page-hero">
        <span className="section-label">{label}</span>
        <h1>{title}</h1>
        <p>{intro}</p>
      </section>

      {/* ACTIONS + SCREEN */}
      <section className="page-section">
        <div className="page-container">
          {isPhone && (
            <div className="mp-split">
              <div className="mp-left">
                {heading}
                {actionGrid}
              </div>

              <div className="mp-right">
                <div className="mp-phone">
                  <span className="mp-notch" />
                  <div className="mp-phone-screen">{screen}</div>
                </div>
              </div>
            </div>
          )}

          {isSide && (
            <div className={`mp-side ${flip ? "mp-flip" : ""}`}>
              <div className="mp-side-info">
                {heading}
                {actionGrid}
              </div>

              <div className="mp-side-shot">{screen}</div>
            </div>
          )}

          {/* "phones" layout: Customer, Waiter (full-width row of phones) */}
          {!isPhone && !isSide && (
            <>
              {heading}
              <div className="mp-phones">{screen}</div>
              {actionGrid}
            </>
          )}
        </div>
      </section>

      {/* JOURNEY */}
      {journey.length > 0 && (
        <section className="page-section mp-soft">
          <div className="page-container">
            <div className="mp-heading mp-center">
              <h2>{journeyTitle}</h2>
              <p>{journeySub}</p>
            </div>

            <ol className="mp-journey">
              {journey.map((j, i) => (
                <li key={j.title}>
                  <span className="mp-step">{i + 1}</span>
                  <b>{j.title}</b>
                  <small>{j.text}</small>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* WHY */}
      {benefits.length > 0 && (
        <section className="page-section">
          <div className="page-container">
            <div className="mp-why">
              <div className="mp-why-head">
                <h2>{whyTitle}</h2>
                {backText && <p>{backText}</p>}
                <Link to="/modules" className="btn btn-outline">
                  All Modules →
                </Link>
              </div>

              <ul className="mp-benefits">
                {benefits.map((b) => (
                  <li key={b}>
                    <span>✓</span>
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="page-section mp-cta-section">
        <div className="page-container mp-cta">
          <h2>{ctaTitle}</h2>
          <p>{ctaText}</p>
          <div className="mp-cta-buttons">
            <Link to="/contact" className="btn btn-primary">
              Book Free Demo →
            </Link>
            <Link to="/gallery" className="btn btn-outline">
              View Gallery
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default ModulePage;