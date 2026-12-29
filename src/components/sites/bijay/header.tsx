"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

import { CONTACT, useLang } from "./i18n";

const ids = ["repairs", "how", "prices", "about", "faq", "contact"] as const;

/** Overlay plus panel: Escape and the overlay close it, the page stops scrolling, focus goes in and comes back. */
function Layer({ open, onClose, label, children }: { open: boolean; onClose: () => void; label: string; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const before = document.activeElement as HTMLElement | null;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    box.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      before?.focus();
    };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <>
      <div className="rd-overlay" aria-hidden="true" onClick={onClose} />
      <div ref={box} className="rd-drawer" role="dialog" aria-modal="true" aria-label={label} tabIndex={-1}>
        {children}
      </div>
    </>
  );
}

const Logo = () => (
  <>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img className="logo__mascot" src="/sites/bijay/mascot.webp" alt="" width={256} height={243} />
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img className="logo__word" src="/sites/bijay/wordmark-blue.webp" alt="Bijay Electronics" width={640} height={121} />
  </>
);

export function Header() {
  const { t, lang, slug, at } = useLang();
  const [menu, setMenu] = useState(false);
  const [current, setCurrent] = useState("");
  const [bar, setBar] = useState(false);
  const closeMenu = useCallback(() => setMenu(false), []);
  const links = ids.map((id) => ({ id, label: t.nav[id] }));
  const other = lang === "en" ? "ne" : "en";

  useEffect(() => {
    // the nav marks the section in view
    const seen = new Map<string, boolean>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) seen.set(e.target.id, e.isIntersecting);
        setCurrent(ids.find((id) => seen.get(id)) ?? "");
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    // on phones a bottom bar offers the main action once the booking box is above the screen. A scroll check, not
    // an observer: a jump past the box (a fling, a nav link) never crosses it, so an observer would never fire
    const book = document.getElementById("book");
    let frame = 0;
    const check = () => {
      frame = 0;
      if (book) setBar(book.getBoundingClientRect().bottom < 0);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  // the other language is its own page, so the switch is a plain link (and a crawler can follow it)
  const langButton = (className: string) => (
    <a className={className} href={slug ? (other === "ne" ? `/ne/${slug}` : `/${slug}`) : other === "ne" ? "/ne" : "/"} hrefLang={other} lang={other} aria-label={t.langSwitchLabel}>
      {t.langSwitch}
    </a>
  );

  return (
    <>
      <a className="skip" href="#main">{t.skip}</a>
      <header className="nav">
        <div className="container">
          <div className="nav__pill">
            <a className="nav__logo" href={slug ? (lang === "ne" ? "/ne" : "/") : "#top"} aria-label="Bijay Electronics">
              <Logo />
            </a>
            <ul className="nav__links">
              {links.map((l) => (
                <li key={l.id}>
                  <a href={at(l.id)} aria-current={current === l.id ? "true" : undefined}>{l.label}</a>
                </li>
              ))}
            </ul>
            <div className="nav__actions">
              {langButton("nav__lang")}
              <a className="btn btn--primary" href="#book">{t.book}</a>
              <button className="nav__menu" type="button" aria-label={t.openMenu} aria-expanded={menu} onClick={() => setMenu(true)}>
                <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                  <path d="M3 6h14M3 10h14M3 14h14" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className={bar ? "phonebar is-on" : "phonebar"} aria-hidden={!bar}>
        <a className="btn btn--primary" href="#book" tabIndex={bar ? undefined : -1}>{t.book}</a>
        {CONTACT.phone ? (
          <a className="btn btn--secondary" href={`tel:${CONTACT.phone}`} tabIndex={bar ? undefined : -1}>{t.call}</a>
        ) : (
          <a className="btn btn--secondary" href="#contact" tabIndex={bar ? undefined : -1}>{t.contactBtn}</a>
        )}
      </div>

      <Layer open={menu} onClose={closeMenu} label={t.openMenu}>
        <div className="rd-drawer__top">
          <span className="nav__logo">
            <Logo />
          </span>
          <button className="nav__menu" style={{ display: "inline-flex" }} type="button" aria-label={t.closeMenu} onClick={closeMenu}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              <path d="M3 3l10 10M13 3L3 13" />
            </svg>
          </button>
        </div>
        <nav aria-label={t.onThisPage}>
          <h2 className="rd-drawer__h">{t.onThisPage}</h2>
          <ul>
            {links.map((l) => (
              <li key={l.id}>
                <a href={at(l.id)} onClick={closeMenu}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="rd-drawer__foot">
          {langButton("btn btn--secondary")}
          <a className="btn btn--primary" href="#book" onClick={closeMenu}>{t.book}</a>
        </div>
      </Layer>
    </>
  );
}
