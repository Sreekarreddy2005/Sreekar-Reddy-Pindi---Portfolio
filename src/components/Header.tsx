"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FiArrowUpRight, FiMenu, FiMoon, FiSun, FiX } from "react-icons/fi";
import { nav, person } from "@/content/site";
import { IconLink, profiles } from "./Icons";

function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try {
    localStorage.setItem("theme", next);
  } catch {
    /* Private windows may refuse storage; the choice then lasts for this page. */
  }
}

function ThemeButton() {
  return (
    <button type="button" className="round tip" data-tip="Light or dark" onClick={toggleTheme} aria-label="Switch between light and dark theme">
      <FiMoon className="when-light" aria-hidden />
      <FiSun className="when-dark" aria-hidden />
    </button>
  );
}

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [overDeep, setOverDeep] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const pill = useRef<HTMLElement>(null);
  const capsule = useRef<HTMLSpanElement>(null);
  const active = (href: string) => (href === "/" ? path === "/" : path.startsWith(href.replace(/\/$/, "")));

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 280);
      // Adaptive contrast: switch the glass to its dark form while a dark band is behind it.
      setOverDeep(Array.from(document.querySelectorAll(".product")).some((el) => {
        const box = el.getBoundingClientRect();
        return box.top < 40 && box.bottom > 40;
      }));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [path]);

  // The capsule rests on the current page and travels to whichever item is hovered or focused.
  const moveTo = (link: Element | null | undefined) => {
    const mark = capsule.current;
    if (!mark) return;
    if (!(link instanceof HTMLElement) || link.classList.contains("pill-contact")) {
      mark.style.opacity = "0";
      return;
    }
    mark.style.opacity = "1";
    mark.style.width = `${link.offsetWidth}px`;
    mark.style.translate = `${link.offsetLeft}px 0`;
  };
  const rest = () => moveTo(pill.current?.querySelector('a[aria-current="page"]'));

  useEffect(() => {
    rest();
    document.fonts?.ready.then(rest);
    window.addEventListener("resize", rest);
    return () => window.removeEventListener("resize", rest);
  });

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`} data-over={overDeep ? "deep" : undefined}>
      <Link href="/" className="mark" aria-label={`${person.name}, home`}>
        <img src="/portraits/avatar-96.webp" srcSet="/portraits/avatar-96.webp 2x, /portraits/avatar-192.webp 4x" alt="" width={44} height={44} />
      </Link>

      <nav ref={pill} className="pill" aria-label="Main" onPointerLeave={rest} onBlur={rest}
        onPointerOver={(e) => moveTo((e.target as Element).closest("a"))}
        onFocus={(e) => moveTo(e.target)}>
        <span ref={capsule} className="pill-capsule" aria-hidden />
        {nav.map((item) => (
          <Link key={item.href} href={item.href} aria-current={active(item.href) ? "page" : undefined}>
            {item.label}
          </Link>
        ))}
        <Link href="/contact/" className="pill-contact" aria-current={active("/contact/") ? "page" : undefined}>
          Contact <FiArrowUpRight aria-hidden />
        </Link>
      </nav>

      <div className="cluster">
        {profiles.map((s) => <IconLink key={s.href} href={s.href} label={s.label}>{s.icon}</IconLink>)}
        <ThemeButton />
      </div>

      <div className="compact">
        <Link href="/contact/" className="pill-contact">Contact</Link>
        <button ref={button} type="button" className="round" aria-expanded={open} aria-controls="menu"
          aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((v) => !v)}>
          {open ? <FiX aria-hidden /> : <FiMenu aria-hidden />}
        </button>
      </div>

      {open && (
        <div className="menu" id="menu">
          <nav aria-label="Menu">
            {[...nav, { href: "/about/", label: "About" }, { href: "/contact/", label: "Contact" }].map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)}
                aria-current={active(item.href) ? "page" : undefined}>
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="menu-social">
            {profiles.map((s) => <IconLink key={s.href} href={s.href} label={s.label}>{s.icon}</IconLink>)}
            <ThemeButton />
          </div>
        </div>
      )}
    </header>
  );
}
