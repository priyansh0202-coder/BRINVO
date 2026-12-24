"use client";

import { useEffect } from "react";

export function ScrollRevealObserver() {
  useEffect(() => {
    const root = document.documentElement;
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const revealElements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]")
    );

    if (motionQuery.matches) {
      root.removeAttribute("data-reveal-ready");
      revealElements.forEach((el) => {
        el.setAttribute("data-reveal-visible", "true");
      });
      return;
    }

    root.setAttribute("data-reveal-ready", "true");

    const observer = new IntersectionObserver(
      (entries) => {
        const viewportHeight = window.innerHeight || 800;

        for (const entry of entries) {
          const target = entry.target as HTMLElement;
          const isTallElement =
            entry.boundingClientRect.height > viewportHeight * 0.85;

          if (
            entry.isIntersecting &&
            (entry.intersectionRatio >= 0.15 || isTallElement)
          ) {
            target.setAttribute("data-reveal-visible", "true");
          } else if (!entry.isIntersecting) {
            target.removeAttribute("data-reveal-visible");
          }
        }
      },
      {
        threshold: [0, 0.05, 0.15],
      }
    );

    revealElements.forEach((el) => observer.observe(el));

    const handleMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        root.removeAttribute("data-reveal-ready");
        revealElements.forEach((el) => {
          el.setAttribute("data-reveal-visible", "true");
        });
      } else {
        root.setAttribute("data-reveal-ready", "true");
      }
    };

    motionQuery.addEventListener("change", handleMotionChange);

    return () => {
      observer.disconnect();
      motionQuery.removeEventListener("change", handleMotionChange);
    };
  }, []);

  return null;
}
