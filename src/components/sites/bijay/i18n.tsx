"use client";

import { createContext, useContext, type ReactNode } from "react";

import { dict, type Dict, type Lang } from "./content";

export { CONTACT, dict, prices, repairPages, repairs, reviews, type Dict, type Lang, type Repair, type Review } from "./content";
type Ctx = { lang: Lang; t: Dict; slug?: string; at: (id: string) => string };

/** Sections only the home page has: from a repair page, links to them go through the home page. */
const homeOnly = ["repairs", "about"];

const LangContext = createContext<Ctx | null>(null);

/** The page language comes from the address: "/" is English, "/ne" is Nepali, each its own indexable page. */
export function LangProvider({ lang, slug, className, children }: { lang: Lang; slug?: string; className: string; children: ReactNode }) {
  const at = (id: string) => (slug && homeOnly.includes(id) ? `${lang === "ne" ? "/ne" : "/"}#${id}` : `#${id}`);
  return (
    <LangContext.Provider value={{ lang, t: dict[lang], slug, at }}>
      <div className={className} id="top" lang={lang} data-lang={lang}>
        {children}
      </div>
    </LangContext.Provider>
  );
}

export function useLang() {
  const c = useContext(LangContext);
  if (!c) throw new Error("useLang must be used inside LangProvider");
  return c;
}

/** Ask the booking form to pick a device (a repair id) and scroll into view. */
export function requestBooking(id: string) {
  window.dispatchEvent(new CustomEvent("bijay:book", { detail: id }));
}
