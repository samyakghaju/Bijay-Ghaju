import "./styles/tokens.css";
import "./styles/base.css";
import "./styles/bijay.css";

import { Noto_Sans_Devanagari, Plus_Jakarta_Sans } from "next/font/google";

import { Analytics } from "@vercel/analytics/next";

import { Header } from "./header";
import { BookRepair, Hero } from "./hero";
import type { Lang } from "./content";
import { LangProvider } from "./i18n";
import { About, Areas, Contact, Faq, Footer, HowItWorks, Proof, Repairs, Testimonials, WhatsApp } from "./sections";
import { bijayJsonLd } from "./seo";

const sans = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["400", "600", "700"], variable: "--ss2-sans", display: "swap" });
// Nepali text: Plus Jakarta Sans has no Devanagari, so the browser falls through to this face glyph by glyph
const deva = Noto_Sans_Devanagari({ subsets: ["devanagari"], weight: ["400", "600", "700"], variable: "--deva", display: "swap" });

/** The Bijay Electronics page, server-rendered in one language: "/" is English, "/ne" is Nepali. */
export function BijayPage({ lang }: { lang: Lang }) {
  // "<" escaped so text inside the data can never close the script tag
  const ld = JSON.stringify(bijayJsonLd(lang)).replace(/</g, "\\u003c");
  return (
    <LangProvider lang={lang} className={`rd ${sans.variable} ${deva.variable}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld }} />
      <Header />
      <main id="main">
        <Hero />
        <Proof />
        <BookRepair />
        <Repairs />
        <HowItWorks />
        <About />
        <Testimonials />
        <Faq />
        <Areas />
        <Contact />
      </main>
      <Footer />
      <WhatsApp />
      <Analytics />
    </LangProvider>
  );
}
