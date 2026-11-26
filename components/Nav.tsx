"use client";

import { useEffect, useState } from "react";

const LINKS = [
  { href: "#features", label: "Features" },
  { href: "#pricing", label: "Pricing" },
  { href: "#how", label: "For halls" },
  { href: "#demo", label: "Contact" },
];

type Theme = "light" | "dark";

function currentTheme(): Theme {
  const set = document.documentElement.getAttribute("data-theme");
  if (set === "light" || set === "dark") return set;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    setTheme(currentTheme());
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onMedia = () => setTheme(currentTheme());
    media.addEventListener("change", onMedia);

    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const onResize = () => {
      if (window.innerWidth > 1024) setMenuOpen(false);
    };
    window.addEventListener("resize", onResize);

    return () => {
      media.removeEventListener("change", onMedia);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  function toggleTheme() {
    const next: Theme = currentTheme() === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("festrax-theme", next);
    } catch {
      /* storage unavailable */
    }
    setTheme(next);
  }

  const nextTheme = theme === "dark" ? "light" : "dark";

  return (
    <>
      <header className={`nav${scrolled ? " is-scrolled" : ""}`} id="nav">
        <div className="container nav-inner">
          <a className="lockup" href="#top" aria-label="Festrax home">
            <img src="/festrax-mark.svg" alt="" width={36} height={36} />
            <span className="wordmark">
              Festra<span>x</span>
            </span>
          </a>

          <nav className="nav-links" aria-label="Main">
            {LINKS.map((l) => (
              <a key={l.href} href={l.href}>
                {l.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <button
              className="icon-btn theme-toggle"
              type="button"
              aria-label={`Switch to ${nextTheme} theme`}
              onClick={toggleTheme}
            >
              <svg className="icon icon-moon">
                <use href="#i-moon" />
              </svg>
              <svg className="icon icon-sun">
                <use href="#i-sun" />
              </svg>
            </button>
            <a className="nav-login" href="#">
              Login
            </a>
            <a className="btn btn-primary btn-sm" href="#demo">
              Book a demo
            </a>
            <button
              className="icon-btn menu-toggle"
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((o) => !o)}
            >
              <svg className="icon">
                <use href={menuOpen ? "#i-x" : "#i-menu"} />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <div
        className="mobile-menu"
        id="mobile-menu"
        hidden={!menuOpen}
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("a")) setMenuOpen(false);
        }}
      >
        <div className="container mobile-menu-inner">
          <nav aria-label="Mobile">
            {LINKS.map((l) => (
              <a key={l.href} href={l.href}>
                {l.label}
              </a>
            ))}
            <a href="#">Login</a>
          </nav>
          <a className="btn btn-primary btn-block" href="#demo">
            Book a free demo
          </a>
        </div>
      </div>
    </>
  );
}
