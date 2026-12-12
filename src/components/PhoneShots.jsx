import React, { useEffect, useState } from "react";
import "./PhoneShots.css";

/* shots = [{ src, alt, label }]
   ratio = width / height of the screenshots, e.g. "630 / 1100" (default) or "450 / 800" */
function PhoneShots({ shots, interval = 3500, ratio = "630 / 1100" }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const reduce =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (paused || reduce || shots.length < 2) return undefined;

    const t = setInterval(() => setI((n) => (n + 1) % shots.length), interval);
    return () => clearInterval(t);
  }, [paused, shots.length, interval]);

  return (
    <div
      className="ps"
      style={{ aspectRatio: ratio }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {shots.map((s, n) => (
        <img
          key={s.src}
          src={s.src}
          alt={s.alt}
          className={n === i ? "on" : ""}
          loading="lazy"
        />
      ))}

      <div className="ps-bar">
        <span className="ps-label">{shots[i].label}</span>

        {shots.length > 1 && (
          <div className="ps-dots">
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
    </div>
  );
}

export default PhoneShots;