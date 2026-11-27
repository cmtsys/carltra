"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";

export default function RevealGrid({ children }: { children: ReactNode }) {
  const grid = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = grid.current;
    if (!section || !("IntersectionObserver" in window)) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;

    const gridDelay = parseFloat(getComputedStyle(section).getPropertyValue("--blur-in-grid-delay"));
    const cardsStartAt = performance.now() + gridDelay;

    const observer = new IntersectionObserver((entries) => {
      // Only a scroll during the opening sequence needs to wait for the hero.
      const remainingDelay = Math.max(0, cardsStartAt - performance.now());
      for (const { isIntersecting, target } of entries) {
        if (isIntersecting && target instanceof HTMLElement) {
          target.style.setProperty("--blur-in-grid-delay", `${remainingDelay}ms`);
          reveal(target);
        }
      }
    }, { rootMargin: "0px 0px -10% 0px" });

    function reveal(card: Element) {
      card.removeAttribute("data-reveal-pending");
      observer.unobserve(card);
    }

    // Cards already on screen keep the entrance that started in the server HTML.
    // Only defer offscreen cards once a working observer can reveal them.
    const cards = section.querySelectorAll<HTMLElement>(".card");
    for (const card of cards) {
      const { top, bottom } = card.getBoundingClientRect();
      if (top >= window.innerHeight || bottom <= 0) {
        card.setAttribute("data-reveal-pending", "");
        observer.observe(card);
      }
    }

    function finishPending() {
      cards.forEach(reveal);
    }
    function onFocus(event: FocusEvent) {
      const card = event.target instanceof Element && event.target.closest(".card");
      if (card) reveal(card);
    }

    section.addEventListener("focusin", onFocus);
    motion.addEventListener("change", finishPending);
    return () => {
      finishPending();
      observer.disconnect();
      section.removeEventListener("focusin", onFocus);
      motion.removeEventListener("change", finishPending);
    };
  }, []);

  return <section className="grid" ref={grid}>{children}</section>;
}
