"use client";
import { useEffect } from "react";

export default function Effects() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const wrappers = [...document.querySelectorAll(".flowers")];
    const nameEl = document.querySelector(".name");
    const hero = document.querySelector(".hero");
    let ticking = false;

    // Flowers open near the middle of the screen and close when scrolled away.
    const flowers = () => {
      if (reduce) return;
      const vh = window.innerHeight;
      wrappers.forEach((w) => {
        const r = w.getBoundingClientRect();
        const c = r.top + r.height / 2;
        let o = Math.max(0, Math.min(1, 1 - Math.abs(c - vh * 0.6) / (vh * 0.5)));
        o = o * o * (3 - 2 * o);
        w.querySelectorAll(".flower").forEach((f) => {
          f.style.setProperty("--open", o.toFixed(3));
          f.style.setProperty("--py", ((c - vh / 2) * -0.06).toFixed(1) + "px");
        });
      });
    };

    // The part of the restaurant name that sits on the red circle turns white.
    const place = () => {
      if (!nameEl || !hero) return;
      const hr = hero.getBoundingClientRect();
      const nr = nameEl.getBoundingClientRect();
      nameEl.style.setProperty("--cx", hr.right - 70 - nr.left + "px");
      nameEl.style.setProperty("--cy", hr.top + 70 - nr.top + "px");
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        flowers();
      });
    };
    const onResize = () => {
      onScroll();
      place();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    window.addEventListener("load", place);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(place);
    flowers();
    place();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("load", place);
    };
  }, []);
  return null;
}
