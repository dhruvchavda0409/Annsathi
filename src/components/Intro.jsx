import React, { useEffect, useState } from "react";
import "./Intro.css";

const KEY = "annsathi-intro-seen";
const DURATION = 2000; // counter kitni der chalega (ms)

function shouldPlay() {
  try {
    if (sessionStorage.getItem(KEY)) return false;
  } catch (e) {
    /* storage band ho to bhi chalne do */
  }
  if (
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return false;
  }
  return true;
}

function Intro() {
  const [play] = useState(shouldPlay);
  const [count, setCount] = useState(0);
  const [phase, setPhase] = useState("loading"); // loading | opening | done

  /* 1) counter 0 -> 100 */
  useEffect(() => {
    if (!play) return undefined;

    const root = document.documentElement;
    root.classList.add("intro-playing");

    const start = performance.now();
    let raf;

    const tick = (now) => {
      const p = Math.min((now - start) / DURATION, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.round(eased * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setPhase("opening");
    };

    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      root.classList.remove("intro-playing");
    };
  }, [play]);

  /* 2) curtain khulna, phir intro hata do */
  useEffect(() => {
    if (phase !== "opening") return undefined;

    document.documentElement.classList.remove("intro-playing");

    const t = setTimeout(() => {
      setPhase("done");
      try {
        sessionStorage.setItem(KEY, "1");
      } catch (e) {
        /* ignore */
      }
    }, 1100);

    return () => clearTimeout(t);
  }, [phase]);

  if (!play || phase === "done") return null;

  const letters = "AnnSathi".split("");

  return (
    <div
      className={`intro ${phase === "opening" ? "opening" : ""}`}
      onClick={() => phase === "loading" && setPhase("opening")}
      aria-hidden="true"
    >
      <div className="intro-panel intro-top"></div>
      <div className="intro-panel intro-bottom"></div>

      <div className="intro-center">
        <svg className="intro-logo" viewBox="0 0 64 64" fill="none">
          <defs>
            <linearGradient id="introGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#e11d48" />
              <stop offset="1" stopColor="#f97316" />
            </linearGradient>
          </defs>
          <rect width="64" height="64" rx="17" fill="url(#introGrad)" />
          <path
            className="intro-bowl"
            d="M13 31H51C51 43 43 51 32 51C21 51 13 43 13 31Z"
            fill="#fff"
          />
          <path
            className="intro-draw"
            pathLength="1"
            d="M21 26C18 22 24 19 21 14"
            stroke="#fff"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            className="intro-draw intro-draw-2"
            pathLength="1"
            d="M43 26C40 22 46 19 43 14"
            stroke="#fff"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            className="intro-heart"
            d="M32 26C26.5 21.5 26 17.2 29.2 15.6C31 14.8 32 15.9 32 17C32 15.9 33 14.8 34.8 15.6C38 17.2 37.5 21.5 32 26Z"
            fill="#fff"
          />
        </svg>

        <div className="intro-name">
          {letters.map((ch, i) => (
            <span
              key={i}
              className={i >= 3 ? "brand" : ""}
              style={{ "--d": `${i * 60}ms` }}
            >
              {ch}
            </span>
          ))}
        </div>

        <p className="intro-tag">SMART RESTAURANT OS</p>

        <div className="intro-bar">
          <i style={{ width: `${count}%` }}></i>
        </div>
        <div className="intro-count">{count}%</div>
      </div>
    </div>
  );
}

export default Intro;