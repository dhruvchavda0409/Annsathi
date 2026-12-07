import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";

/* Jin cheezon par scroll-animation lagani hai */
const SELECTOR = [
  ".section-heading",
  ".common-card",
  ".strip-item",
  ".hiw-card",
  ".module-card",
  ".all-module-card",
  ".about-illustration",
  ".about-content",
  ".about-story-text",
  ".about-stat",
  ".about-role",
  ".about-value",
  ".about-cta",
  ".contact-card",
  ".contact-promise",
  ".contact-form-card",
  ".faq-item",
  ".faq-cta",
  ".fp-head",
  ".fp-card",
  ".fp-cta",
  ".rp-row",
  ".rp-table-wrap",
  ".rp-cta",
  ".hw-step",
  ".hw-box",
  ".hw-cta",
  ".cm-heading",
  ".cm-card",
  ".cm-phone-wrap",
  ".cm-journey li",
  ".cm-cta-box",
  ".cm-back",
  ".gl-tabs",
  ".gl-cta",
  ".legal-body > div",
  ".modules-action",
  ".hiw-action",
].join(",");

const SKIP = ".hero-section, .intro, .site-header, .site-footer, .top-strip";

function clean(el) {
  el.classList.remove("rv", "in-view");
  el.style.removeProperty("--rv-delay");
}

function SiteAnimations() {
  const { pathname } = useLocation();

  /* useLayoutEffect: class paint se pehle lag jaati hai, to flash nahi aata */
  useLayoutEffect(() => {
    if (
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return undefined;
    }
    if (!("IntersectionObserver" in window)) return undefined;

    const items = Array.from(document.querySelectorAll(SELECTOR)).filter(
      (el) => !el.closest(SKIP) && !el.parentElement.closest(SELECTOR)
    );

    /* ek parent ke andar cards ek ke baad ek (stagger) */
    const counts = new Map();
    items.forEach((el) => {
      const parent = el.parentElement;
      const n = counts.get(parent) || 0;
      counts.set(parent, n + 1);
      el.style.setProperty("--rv-delay", `${(n % 4) * 110}ms`);
      el.classList.add("rv");
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const el = entry.target;
          io.unobserve(el);
          el.classList.add("in-view");

          /* animation ke baad classes hata do, taaki hover effects waise hi chalen */
          const done = (e) => {
            if (e.target !== el) return;
            el.removeEventListener("animationend", done);
            clean(el);
          };
          el.addEventListener("animationend", done);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    items.forEach((el) => io.observe(el));

    return () => {
      io.disconnect();
      items.forEach(clean);
    };
  }, [pathname]);

  return null;
}

export default SiteAnimations;