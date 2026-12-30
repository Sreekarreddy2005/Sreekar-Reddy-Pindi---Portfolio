"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { FiArrowLeft, FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import { Visual } from "./Visuals";

const slides = [
  { id: "social-campaigns", visual: "campaign", category: "Enterprise marketing", title: "AI marketing automation for a US training business", evidence: "CyberAscent engagement · Solution design", text: "Fragmented campaign work becomes one controlled flow: AI drafts each channel, and nothing goes out until a person approves that exact version.", tags: ["Version approval", "Background jobs", "Audit log"], href: "/solutions/social-campaigns/" },
  { id: "baagupadu", visual: "baagupadu", category: "Flagship product", title: "Baagupadu", evidence: "Co-founder and Chief AI Architect", text: "A companion for self-reflection and career exploration that plans each turn before it speaks.", tags: ["LangGraph", "FastAPI", "pgvector"], href: "/work/baagupadu/" },
  { id: "ai-workspace", visual: "workspace", category: "Engineering", title: "Sreekar AI Workspace", evidence: "My adaptation of the open-source Markus platform", text: "Specialist agents work on separate tasks, and dependent work waits until their output passes review.", tags: ["TypeScript", "React", "SQLite"], href: "/work/ai-workspace/" },
  { id: "enquiry-routing", visual: "enquiry", category: "Conversational AI", title: "Lead qualification and sales handoff", evidence: "CyberAscent engagement · Solution design", text: "Each enquirer is asked only the right questions, and the sales team receives a clear summary instead of starting again.", tags: ["WhatsApp", "Consent", "Human handoff"], href: "/solutions/enquiry-routing/" },
  { id: "search-visibility", visual: "search", category: "Search intelligence", title: "SEO, AEO and GEO intelligence", evidence: "CyberAscent engagement · Solution design", text: "Shows which pages search engines and AI answer tools struggle with, guides the repair and compares it with the old version.", tags: ["SEO", "AEO", "GEO"], href: "/solutions/search-visibility/" },
];

export function Showcase() {
  const [index, setIndex] = useState(0);
  const touch = useRef<number | null>(null);
  const section = useRef<HTMLElement>(null);
  const pinned = useRef(false);
  const target = useRef<number | null>(null);
  const slide = slides[index];

  // Desktop: the stage stays put and scroll position decides the project. Everything reads `index`.
  useEffect(() => {
    const el = section.current!;
    const query = window.matchMedia("(min-width: 901px) and (min-height: 660px) and (prefers-reduced-motion: no-preference)");
    const onScroll = () => {
      if (!pinned.current) return;
      const travel = el.offsetHeight - window.innerHeight;
      const p = Math.min(1, Math.max(0, -el.getBoundingClientRect().top / travel));
      el.style.setProperty("--fill", (p * slides.length).toFixed(3));
      const at = Math.min(slides.length - 1, Math.floor(p * slides.length));
      if (target.current !== null) {
        if (at !== target.current) return;
        target.current = null;
      }
      setIndex(at);
    };
    const apply = () => {
      pinned.current = query.matches;
      el.classList.toggle("is-pinned", query.matches);
      if (!query.matches) el.style.removeProperty("--fill");
      onScroll();
    };
    const release = () => (target.current = null);
    apply();
    query.addEventListener("change", apply);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("wheel", release, { passive: true });
    window.addEventListener("touchstart", release, { passive: true });
    return () => {
      query.removeEventListener("change", apply);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("wheel", release);
      window.removeEventListener("touchstart", release);
    };
  }, []);

  const scrollToSlide = (i: number, behavior: ScrollBehavior) => {
    const el = section.current!;
    const top = el.getBoundingClientRect().top + window.scrollY;
    if (!pinned.current) return;
    target.current = i;
    window.scrollTo({ top: top + ((i + 0.5) / slides.length) * (el.offsetHeight - window.innerHeight), behavior });
  };

  useEffect(() => {
    const fromHash = () => {
      const i = slides.findIndex((s) => `#featured-${s.id}` === window.location.hash);
      if (i < 0) return;
      setIndex(i);
      if (pinned.current) scrollToSlide(i, "instant");
      else section.current?.scrollIntoView();
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  const go = (i: number) => {
    const next = (i + slides.length) % slides.length;
    setIndex(next);
    scrollToSlide(next, "smooth");
    history.replaceState(null, "", `#featured-${slides[next].id}`);
  };

  return (
    <section ref={section} className="showcase" id="featured" aria-roledescription="carousel" aria-label="Featured work"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(index + 1);
        if (e.key === "ArrowLeft") go(index - 1);
      }}
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touch.current === null) return;
        const dx = e.changedTouches[0].clientX - touch.current;
        touch.current = null;
        if (Math.abs(dx) > 60) go(index + (dx < 0 ? 1 : -1));
      }}>
      <div className="showcase-stage">
      <div className="showcase-grid wrap">
        <div className="showcase-copy">
          <div className="showcase-count"><h2>Selected work</h2><span>{index + 1} of {slides.length}</span></div>
          <div className="segments" aria-hidden>
            {slides.map((s, i) => (
              <i key={s.id} data-on={i <= index} style={{ "--i": i, "--on": i <= index ? 1 : 0 } as React.CSSProperties} />
            ))}
          </div>
          <div className="showcase-text">
            {slides.map((s, i) => (
              <div key={s.id} className="showcase-slide" data-pos={i === index ? "current" : i < index ? "past" : "next"}>
                <span className="chip chip-dark">{s.category}</span>
                <h3>{s.title}</h3>
                <p className="evidence">{s.evidence}</p>
                <p>{s.text}</p>
                <ul className="tags">{s.tags.map((tag, n) => <li key={tag} style={{ "--n": n } as React.CSSProperties}>{tag}</li>)}</ul>
              </div>
            ))}
          </div>
          <p className="sr-only" aria-live="polite">{slide.title}, {index + 1} of {slides.length}</p>
          <div className="actions">
            <Link className="button" href={slide.href}>Read case study <FiArrowUpRight aria-hidden /></Link>
            <Link className="button button-light" href="/solutions/">View all solutions</Link>
          </div>
          <div className="showcase-nav">
            <button type="button" onClick={() => go(index - 1)}><FiArrowLeft aria-hidden /> Previous</button>
            <button type="button" onClick={() => go(index + 1)}>Next <FiArrowRight aria-hidden /></button>
            <div className="dots">
              {slides.map((s, i) => (
                <button key={s.id} type="button" aria-label={`Show ${s.title}`} aria-current={i === index} onClick={() => go(i)} />
              ))}
            </div>
          </div>
        </div>
        <div className="showcase-visual">
          <div className="showcase-cards">
            {slides.map((s, i) => (
              <div key={s.id} className="showcase-card" data-pos={i === index ? "current" : i < index ? "past" : "next"} inert={i !== index}>
                <Visual name={s.visual} />
              </div>
            ))}
          </div>
          <Link className="round open" href={slide.href} aria-label={`Open ${slide.title}`}><FiArrowUpRight aria-hidden /></Link>
        </div>
      </div>
      {index === 0 && <p className="showcase-hint" aria-hidden>Scroll or use the controls</p>}
      </div>
    </section>
  );
}
