"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Scroll motion for the whole site. Content is visible by default; only elements that start
 * below the screen are held back, so nothing depends on this script to be readable.
 */
const targets: [string, string][] = [
  [".section-head h2, .split > h2.display, .split > div > h2.display, .contact .display, .cta h2, .case h2", "mask"],
  [".section-head p, .contact .display + p, .identity, .statement h2 + p, .statement-actions, .proof li", "rise"],
  [".statement h2", "mask"],
  [".index li", "row"],
  [".rows li", "slide"],
  [".orgs li", "row"],
  [".split .orgs + p, .split > div > .big, .split > div > .big + p", "rise"],
  [".offers li", "rule"],
  [".steps li, .decisions > div, .sub", "rise"],
  [".product .split > div > *", "rise"],
  [".product-flow", "chain"],
  [".papers > li", "rule"],
  [".articles li", "image"],
  [".about > :first-child, .about-me-photo", "image"],
  [".about > div > *, .facts > div, .demo, .turn, .engagement", "rise"],
  [".archive > li", "row"],
  [".contact form", "aside"],
  [".footer-name", "mask"],
  [".footer nav, .footer .icon-row", "rise"],
];

export function Motion() {
  const path = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const marked: HTMLElement[] = [];

    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting, boundingClientRect } of entries) {
          if (isIntersecting) target.classList.add("rv-in");
          // Scrolling back up past an element re-arms it, so the motion plays in reverse order too.
          else if (boundingClientRect.top > window.innerHeight * 0.9) target.classList.remove("rv-in");
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    for (const [selector, kind] of targets) {
      document.querySelectorAll<HTMLElement>(selector).forEach((el) => {
        if (el.dataset.rv) return;
        el.dataset.rv = kind;
        const siblings = el.parentElement ? Array.from(el.parentElement.children) : [];
        el.style.setProperty("--i", String(Math.min(siblings.indexOf(el), 6)));
        if (el.getBoundingClientRect().top < window.innerHeight * 0.92) el.classList.add("rv-in");
        marked.push(el);
      });
    }
    document.documentElement.classList.add("motion");
    marked.forEach((el) => observer.observe(el));

    // The last elements on a page can never cross the observer's bottom margin.
    const atEnd = () => {
      if (window.innerHeight + window.scrollY < document.documentElement.scrollHeight - 4) return;
      marked.forEach((el) => el.getBoundingClientRect().top < window.innerHeight && el.classList.add("rv-in"));
    };
    window.addEventListener("scroll", atEnd, { passive: true });

    // Keyboard users must never land on something still hidden.
    const onFocus = (e: FocusEvent) => (e.target as HTMLElement).closest?.("[data-rv]")?.classList.add("rv-in");
    document.addEventListener("focusin", onFocus);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", atEnd);
      document.removeEventListener("focusin", onFocus);
      marked.forEach((el) => {
        delete el.dataset.rv;
        el.classList.remove("rv-in");
      });
    };
  }, [path]);

  return null;
}
