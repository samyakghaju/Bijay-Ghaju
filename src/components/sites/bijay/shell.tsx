import "./styles/tokens.css";
import "./styles/base.css";
import "./styles/bijay.css";

import type { ReactNode } from "react";

import { Noto_Sans_Devanagari, Plus_Jakarta_Sans } from "next/font/google";

import { Analytics } from "@vercel/analytics/next";

import type { Lang } from "./content";
import { Header } from "./header";
import { LangProvider } from "./i18n";
import { Footer, WhatsApp } from "./sections";

const sans = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["400", "600", "700"], variable: "--ss2-sans", display: "swap" });
// Nepali text: Plus Jakarta Sans has no Devanagari, so the browser falls through to this face glyph by glyph
const deva = Noto_Sans_Devanagari({ subsets: ["devanagari"], weight: ["400", "600", "700"], variable: "--deva", display: "swap" });

/** What every page shares: fonts, styles, header, footer, WhatsApp button and its structured data. */
export function Shell({ lang, slug, jsonLd, children }: { lang: Lang; slug?: string; jsonLd: object; children: ReactNode }) {
  // "<" escaped so text inside the data can never close the script tag
  const ld = JSON.stringify(jsonLd).replace(/</g, "\\u003c");
  return (
    <LangProvider lang={lang} slug={slug} className={`rd ${sans.variable} ${deva.variable}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld }} />
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <WhatsApp />
      <Analytics />
    </LangProvider>
  );
}
