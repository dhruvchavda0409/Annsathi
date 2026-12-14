import React, { useEffect, useState } from "react";
import "./Intro.css";
const logo = `${process.env.PUBLIC_URL}/annsathi-logo.png`;

const KEY = "annsathi-intro-seen";
const DURATION = 2200; // counter kitni der chalega (ms)
const OPEN_TIME = 1100; // curtain khulne ka time (ms), CSS se match karta hai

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

  /* 1) logo preload -> counter 0 -> 100 */
  useEffect(() => {
    if (!play) return undefined;

    const root = document.documentElement;
    root.classList.add("intro-playing");

    let raf;
    let started = false;
    let cancelled = false;

    const run = () => {
      if (started || cancelled) return;
      started = true;
      const start = performance.now();

      const tick = (now) => {
        const p = Math.min((now - start) / DURATION, 1);
        // easeInOutCubic: shuru aur end dono smooth
        const eased = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
        setCount(Math.round(eased * 100));
        if (p < 1) raf = requestAnimationFrame(tick);
        else setPhase("opening");
      };

      raf = requestAnimationFrame(tick);
    };

    const img = new Image();
    img.onload = run;
    img.onerror = run;
    img.src = logo;

    // agar image bahut der le to bhi 1 sec baad shuru
    const safety = setTimeout(run, 1000);

    return () => {
      cancelled = true;
      clearTimeout(safety);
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
    }, OPEN_TIME);

    return () => clearTimeout(t);
  }, [phase]);

  if (!play || phase === "done") return null;

  return (
    <div
      className={`intro ${phase === "opening" ? "opening" : ""}`}
      onClick={() => phase === "loading" && setPhase("opening")}
      aria-hidden="true"
    >
      <div className="intro-panel intro-top"></div>
      <div className="intro-panel intro-bottom"></div>

      <div className="intro-center">
        <div className="intro-logo-wrap">
          <span className="intro-ring"></span>
          <span className="intro-glow"></span>
          <img className="intro-logo" src={logo} alt="" />
        </div>

        <p className="intro-tag">SATHI OF YOUR FOOD JOURNEY</p>

        <div className="intro-bar">
          <i style={{ transform: `scaleX(${count / 100})` }}></i>
        </div>
        <div className="intro-count">{count}%</div>
      </div>
    </div>
  );
}

export default Intro;