import React, { useEffect, useState } from "react";
import "./PhoneRow.css";

/* shots = [{ src, alt, label }]
   ratio = width / height of one screenshot, e.g. "630 / 1220" */
function PhoneRow({ shots, ratio = "630 / 1220" }) {
  const [open, setOpen] = useState(null);

  const close = () => setOpen(null);
  const next = () => setOpen((i) => (i + 1) % shots.length);
  const prev = () => setOpen((i) => (i - 1 + shots.length) % shots.length);

  useEffect(() => {
    if (open === null) return undefined;

    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);

    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = old;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const cur = open !== null ? shots[open] : null;

  return (
    <>
      <div className="phr">
        <div className={`phr-track ${shots.length > 5 ? "phr-wrap" : ""}`}>
          {shots.map((s, n) => (
            <figure className="phr-item" key={s.src}>
              <button
                type="button"
                className="phr-phone"
                onClick={() => setOpen(n)}
                aria-label={`View ${s.label} in full`}
              >
                <span className="phr-notch" />
                <span className="phr-screen" style={{ aspectRatio: ratio }}>
                  <img src={s.src} alt={s.alt} loading="lazy" />
                </span>
                <span className="phr-hint">👁 View</span>
              </button>
              <figcaption>{s.label}</figcaption>
            </figure>
          ))}
        </div>
      </div>

      {cur && (
        <div className="phr-lb" onClick={close} role="dialog" aria-modal="true" aria-label={cur.label}>
          <button type="button" className="phr-lb-close" onClick={close} aria-label="Close">
            ✕
          </button>

          {shots.length > 1 && (
            <button
              type="button"
              className="phr-lb-nav phr-lb-prev"
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              aria-label="Previous"
            >
              ‹
            </button>
          )}

          <div className="phr-lb-view" onClick={(e) => e.stopPropagation()}>
            <img src={cur.src} alt={cur.alt} />
            <b>{cur.label}</b>
          </div>

          {shots.length > 1 && (
            <button
              type="button"
              className="phr-lb-nav phr-lb-next"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              aria-label="Next"
            >
              ›
            </button>
          )}
        </div>
      )}
    </>
  );
}

export default PhoneRow;