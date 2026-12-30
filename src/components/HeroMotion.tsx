"use client";

import { useEffect } from "react";

/**
 * Drives two CSS variable sets on the hero: scroll progress (--p) and pointer position
 * (--x, --y from -1 to 1, --lx and --ly for the light). Values are eased in one animation
 * frame loop that stops when everything has settled. No React state, so no re-renders.
 */
export function HeroMotion() {
  useEffect(() => {
    const hero = document.querySelector<HTMLElement>(".hero");
    if (!hero || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    const target = { x: 0, y: 0, lx: 50, ly: 34, on: 0 };
    const now = { ...target };
    let frame = 0;

    const tick = () => {
      let moving = false;
      for (const key of Object.keys(now) as (keyof typeof now)[]) {
        const delta = target[key] - now[key];
        if (Math.abs(delta) > 0.001) {
          now[key] += delta * (key === "on" ? 0.06 : 0.085);
          moving = true;
        } else now[key] = target[key];
      }
      hero.style.setProperty("--x", now.x.toFixed(4));
      hero.style.setProperty("--y", now.y.toFixed(4));
      hero.style.setProperty("--lx", `${now.lx.toFixed(2)}%`);
      hero.style.setProperty("--ly", `${now.ly.toFixed(2)}%`);
      hero.style.setProperty("--on", now.on.toFixed(3));
      frame = moving ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const box = hero.getBoundingClientRect();
      const px = (e.clientX - box.left) / box.width;
      const py = (e.clientY - box.top) / box.height;
      Object.assign(target, { x: px * 2 - 1, y: py * 2 - 1, lx: px * 100, ly: py * 100, on: 1 });
      wake();
    };
    const onLeave = () => {
      Object.assign(target, { x: 0, y: 0, on: 0 });
      wake();
    };
    const onScroll = () => {
      const p = Math.min(1, Math.max(0, window.scrollY / hero.offsetHeight));
      hero.style.setProperty("--p", p.toFixed(4));
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    if (fine) {
      hero.addEventListener("pointermove", onMove);
      hero.addEventListener("pointerleave", onLeave);
    }
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return null;
}
