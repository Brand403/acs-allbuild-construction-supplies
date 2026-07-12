import { useEffect } from "react";
import {
  EXCLUDED_REVEAL_ANCESTORS,
  REVEAL_SELECTOR,
  REVEAL_TEXT_LEAF_SELECTOR,
  revealDelay,
} from "@/lib/scroll-reveal";

export function ScrollReveal({ pathname }: { pathname: string }) {
  useEffect(() => {
    let observer: IntersectionObserver | null = null;
    let visibleFallback: number | null = null;
    let frame: number | null = null;
    const setup = window.setTimeout(() => {
      frame = requestAnimationFrame(() => {
        const semanticElements = Array.from(
          document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR),
        ).filter((element) => !element.closest("[data-hero-reveal]"));
        const leafTextElements = Array.from(
          document.querySelectorAll<HTMLElement>(REVEAL_TEXT_LEAF_SELECTOR),
        ).filter((element) => {
          if (element.childElementCount > 0 || !element.textContent?.trim()) return false;
          if (element.closest(EXCLUDED_REVEAL_ANCESTORS)) return false;
          return !semanticElements.some(
            (semanticElement) => semanticElement !== element && semanticElement.contains(element),
          );
        });
        const elements = [...new Set([...semanticElements, ...leafTextElements])].sort((a, b) =>
          a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1,
        );
        const sectionCounts = new Map<Element, number>();

        for (const element of elements) {
          const section = element.closest("section") ?? document.body;
          const index = sectionCounts.get(section) ?? 0;
          sectionCounts.set(section, index + 1);
          element.classList.add("scroll-reveal");
          element.style.setProperty("--reveal-delay", `${revealDelay(index)}ms`);
        }

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          elements.forEach((element) => element.classList.add("is-revealed"));
          return;
        }

        observer = new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              if (!entry.isIntersecting) continue;
              entry.target.classList.add("is-revealed");
              observer?.unobserve(entry.target);
            }
          },
          { threshold: 0.08, rootMargin: "0px 0px -8% 0px" },
        );

        elements.forEach((element) => observer.observe(element));
        visibleFallback = window.setTimeout(() => {
          elements
            .filter((element) => element.getBoundingClientRect().top < window.innerHeight)
            .forEach((element) => element.classList.add("is-revealed"));
        }, 80);
      });
    }, 500);

    return () => {
      window.clearTimeout(setup);
      if (frame !== null) cancelAnimationFrame(frame);
      observer?.disconnect();
      if (visibleFallback !== null) window.clearTimeout(visibleFallback);
    };
  }, [pathname]);

  return null;
}
