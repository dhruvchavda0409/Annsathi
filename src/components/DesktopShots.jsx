import React, { useEffect, useState } from "react";
import "./DesktopShots.css";

/* shots = [{ src, full, alt, label }]  (src = card crop, full = bada screenshot) */
function DesktopShots({ shots, interval = 4000 }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const reduce =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (paused || open || reduce || shots.length < 2) return undefined;

    const t = setInterval(() => setI((n) => (n + 1) % shots.length), interval);
    return () => clearInterval(t);
  }, [paused, open, shots.length, interval]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = old;
    };
  }, [open]);

  const cur = shots[i];

  return (
    <>
      <div
        className="ds"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="ds-bar">
          <i /><i /><i />
          <span>{cur.label}</span>
        </div>

        <button
          type="button"
          className="ds-view"
          onClick={() => setOpen(true)}
          aria-label={`View ${cur.label} in full`}
        >
          {shots.map((s, n) => (
            <img key={s.src} src={s.src} alt={s.alt} className={n === i ? "on" : ""} loading="lazy" />
          ))}
          <span className="ds-hint">👁 View full image</span>
        </button>

        {shots.length > 1 && (
          <div className="ds-dots">
            {shots.map((s, n) => (
              <button
                key={s.src}
                type="button"
                className={n === i ? "on" : ""}
                onClick={() => setI(n)}
                aria-label={`Show ${s.label}`}
              />
            ))}
          </div>
        )}
      </div>

      {open && (
        <div className="ds-lb" onClick={() => setOpen(false)} role="dialog" aria-modal="true" aria-label={cur.label}>
          <button type="button" className="ds-lb-close" onClick={() => setOpen(false)} aria-label="Close">
            ✕
          </button>
          <div className="ds-lb-view" onClick={(e) => e.stopPropagation()}>
            <img src={cur.full || cur.src} alt={cur.alt} />
            <b>{cur.label}</b>
          </div>
        </div>
      )}
    </>
  );
}

export default DesktopShots;