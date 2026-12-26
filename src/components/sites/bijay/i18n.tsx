"use client";

import { createContext, useContext, type ReactNode } from "react";

import { dict, type Dict, type Lang } from "./content";

export { CONTACT, dict, repairs, reviews, type Dict, type Lang, type Repair, type Review } from "./content";
type Ctx = { lang: Lang; t: Dict };

const LangContext = createContext<Ctx | null>(null);

/** The page language comes from the address: "/" is English, "/ne" is Nepali, each its own indexable page. */
export function LangProvider({ lang, className, children }: { lang: Lang; className: string; children: ReactNode }) {
  return (
    <LangContext.Provider value={{ lang, t: dict[lang] }}>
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
