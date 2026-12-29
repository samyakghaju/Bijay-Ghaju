import type { Lang } from "./content";
import { BookRepair, Hero } from "./hero";
import { About, Areas, Contact, Faq, HowItWorks, Prices, Proof, Repairs, Testimonials } from "./sections";
import { bijayJsonLd } from "./seo";
import { Shell } from "./shell";

/** The Bijay Electronics home page, server-rendered in one language: "/" is English, "/ne" is Nepali. */
export function BijayPage({ lang }: { lang: Lang }) {
  return (
    <Shell lang={lang} jsonLd={bijayJsonLd(lang)}>
      <Hero />
      <Proof />
      <BookRepair />
      <Repairs />
      <HowItWorks />
      <Prices />
      <About />
      <Testimonials />
      <Faq />
      <Areas />
      <Contact />
    </Shell>
  );
}
