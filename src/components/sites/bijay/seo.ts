import type { Metadata } from "next";

import { CONTACT, dict, repairs, type Lang } from "./content";

/**
 * The site's public address: canonical links, the sitemap, share previews, llms.txt and the structured data all
 * build on it. NEXT_PUBLIC_SITE_URL overrides it (for a staging copy, say).
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://bijayghaju.com.np").replace(/\/+$/, "");
export const path = (lang: Lang) => (lang === "ne" ? "/ne" : "/");
export const abs = (p: string) => `${SITE_URL}${p === "/" ? "" : p}` || SITE_URL;

export const seo = {
  en: {
    title: "Bijay Electronics: TV, Fridge, AC & Electrical Repair in Kathmandu, Lalitpur, Bhaktapur",
    description:
      "20+ years repairing TVs, fridges, ACs, washing machines, phones, laptops and home wiring. Home visits across Kathmandu, Lalitpur and Bhaktapur. Price before work. Call 9840051000.",
    locale: "en_US",
  },
  ne: {
    title: "बिजय इलेक्ट्रोनिक्स: काठमाडौं, ललितपुर, भक्तपुरमा टिभी, फ्रिज, एसी र बिजुली मर्मत",
    description:
      "२० वर्षभन्दा बढीदेखि टिभी, फ्रिज, एसी, वासिङ मेसिन, मोबाइल, ल्यापटप र घरको वायरिङ मर्मत। काठमाडौं, ललितपुर र भक्तपुरभरि घरमै सेवा। काम अघि मूल्य। फोन: 9840051000।",
    locale: "ne_NP",
  },
} as const;

export function bijayMetadata(lang: Lang): Metadata {
  const s = seo[lang];
  return {
    metadataBase: new URL(SITE_URL),
    title: s.title,
    description: s.description,
    applicationName: "Bijay Electronics",
    alternates: {
      canonical: path(lang),
      languages: { en: "/", ne: "/ne", "x-default": "/" },
    },
    icons: { icon: "/sites/bijay/favicon.png", apple: "/sites/bijay/apple-icon.png" },
    openGraph: {
      type: "website",
      url: path(lang),
      siteName: "Bijay Electronics",
      title: s.title,
      description: s.description,
      locale: s.locale,
      alternateLocale: [lang === "ne" ? seo.en.locale : seo.ne.locale],
      images: [{ url: "/sites/bijay/og.jpg", width: 1200, height: 630, alt: "Bijay Electronics" }],
    },
    twitter: { card: "summary_large_image", title: s.title, description: s.description, images: ["/sites/bijay/og.jpg"] },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
    formatDetection: { telephone: true },
    category: "Electronics repair",
  };
}

/**
 * Structured data (schema.org JSON-LD) for search engines and AI answer engines: the business, its services, the
 * areas it covers, the page and its FAQ, in the page's own language. Only facts given by Bijay go in here.
 */
export function bijayJsonLd(lang: Lang) {
  const t = dict[lang];
  const url = abs(path(lang));
  const org = `${SITE_URL}/#business`;
  const cities = ["Kathmandu", "Lalitpur", "Bhaktapur"].map((name) => ({ "@type": "City", name, containedInPlace: { "@type": "Country", name: "Nepal" } }));
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["ElectronicsStore", "Electrician"],
        "@id": org,
        name: "Bijay Electronics",
        alternateName: ["बिजय इलेक्ट्रोनिक्स", "Bijay Electrical Services"],
        description: seo[lang].description,
        url: SITE_URL,
        logo: `${SITE_URL}/sites/bijay/mascot.png`,
        image: `${SITE_URL}/sites/bijay/og.jpg`,
        telephone: `+977-${CONTACT.phone}`,
        address: { "@type": "PostalAddress", streetAddress: "Himchuli Academy", addressLocality: "Madhyapur Thimi", addressRegion: "Bhaktapur", addressCountry: "NP" },
        geo: { "@type": "GeoCoordinates", ...CONTACT.geo },
        hasMap: CONTACT.officeMap,
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          opens: CONTACT.opens,
          closes: CONTACT.closes,
        },
        areaServed: cities,
        knowsLanguage: ["en", "ne"],
        slogan: lang === "ne" ? `${t.hero.h1a} ${t.hero.h1b}` : "Broken TV, fridge or AC? We fix it.",
        contactPoint: {
          "@type": "ContactPoint",
          telephone: `+977-${CONTACT.phone}`,
          contactType: "customer service",
          areaServed: "NP",
          availableLanguage: ["English", "Nepali"],
        },
        potentialAction: { "@type": "ReserveAction", target: `${url}#book`, name: t.book },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: t.repairs.h2,
          itemListElement: repairs.map((r) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: r[lang][0],
              description: r[lang][1],
              serviceType: r.en[0],
              provider: { "@id": org },
              areaServed: cities,
            },
          })),
        },
        makesOffer: {
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: t.repairs.emergencyTitle, description: t.repairs.emergencyText, provider: { "@id": org } },
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "Bijay Electronics",
        inLanguage: ["en", "ne"],
        publisher: { "@id": org },
      },
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: seo[lang].title,
        description: seo[lang].description,
        inLanguage: lang,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": org },
        primaryImageOfPage: `${SITE_URL}/sites/bijay/og.jpg`,
        speakable: { "@type": "SpeakableSpecification", cssSelector: ["#hero-h", ".hero .lead", "#faq"] },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        inLanguage: lang,
        mainEntity: t.faq.items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
      },
      {
        "@type": "HowTo",
        "@id": `${url}#how`,
        name: t.how.h2,
        inLanguage: lang,
        step: t.how.steps.map(([name, text], i) => ({ "@type": "HowToStep", position: i + 1, name, text })),
      },
    ],
  };
}
