import type { Metadata } from "next";

import { CONTACT, dict, repairs, type Lang } from "./content";
import { getService, servicePath, services, type Service } from "./services";

/**
 * The site's public address: canonical links, the sitemap, share previews, llms.txt and the structured data all
 * build on it. NEXT_PUBLIC_SITE_URL overrides it (for a staging copy, say).
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://bijayghaju.com.np").replace(/\/+$/, "");
export const path = (lang: Lang) => (lang === "ne" ? "/ne" : "/");
export const abs = (p: string) => `${SITE_URL}${p === "/" ? "" : p}` || SITE_URL;

export const seo = {
  en: {
    title: "TV, Fridge & Washing Machine Repair in Kathmandu | Bijay Electronics",
    description:
      "Bijay Ghaju repairs TVs, fridges, washing machines and home wiring, with 20+ years of experience. Home visits in Kathmandu, Lalitpur and Bhaktapur. Call 9840051000.",
    locale: "en_US",
  },
  ne: {
    title: "काठमाडौंमा टिभी, फ्रिज र वासिङ मेसिन मर्मत | बिजय इलेक्ट्रोनिक्स",
    description:
      "बिजय घजु: २० वर्षभन्दा बढीदेखि टिभी, फ्रिज, वासिङ मेसिन र घरको वायरिङ मर्मत। काठमाडौं, ललितपुर र भक्तपुरभरि घरमै सेवा। काम अघि मूल्य। फोन: 9840051000।",
    locale: "ne_NP",
  },
} as const;

export function bijayMetadata(lang: Lang): Metadata {
  return pageMetadata(lang, seo[lang], { en: path("en"), ne: path("ne") });
}

/** The same for a repair page, e.g. /fridge-repair. */
export function bijayServiceMetadata(slug: string, lang: Lang): Metadata {
  return pageMetadata(lang, getService(slug)[lang], { en: servicePath(slug, "en"), ne: servicePath(slug, "ne") });
}

function pageMetadata(lang: Lang, s: { title: string; description: string }, urls: Record<Lang, string>): Metadata {
  return {
    metadataBase: new URL(SITE_URL),
    title: s.title,
    description: s.description,
    applicationName: "Bijay Electronics",
    alternates: {
      canonical: urls[lang],
      languages: { ...urls, "x-default": urls.en },
    },
    icons: { icon: "/sites/bijay/favicon.png", apple: "/sites/bijay/apple-icon.png" },
    openGraph: {
      type: "website",
      url: urls[lang],
      siteName: "Bijay Electronics",
      title: s.title,
      description: s.description,
      locale: seo[lang].locale,
      alternateLocale: [lang === "ne" ? seo.en.locale : seo.ne.locale],
      images: [{ url: "/sites/bijay/og.jpg", width: 1200, height: 630, alt: "Bijay Electronics" }],
    },
    twitter: { card: "summary_large_image", title: s.title, description: s.description, images: ["/sites/bijay/og.jpg"] },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
    formatDetection: { telephone: true },
    category: "Electronics repair",
  };
}

/** A repair's own page, if it has one (left out of the structured data if not). */
const servicePage = (id: string, lang: Lang) => {
  const s = services.find((x) => x.id === id);
  return s && abs(servicePath(s.slug, lang));
};

/** Structured data for a repair page: the business, this one service, the page and its place in the site. */
export function bijayServiceJsonLd(service: Service, lang: Lang) {
  const s = service[lang];
  const url = abs(servicePath(service.slug, lang));
  const [business, website] = bijayJsonLd(lang)["@graph"];
  const photo = repairs.find((r) => r.id === service.id)?.photo;
  return {
    "@context": "https://schema.org",
    "@graph": [
      business,
      website,
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: s.name,
        description: s.description,
        serviceType: service.en.name,
        url,
        image: photo && `${SITE_URL}${photo}`,
        provider: { "@id": `${SITE_URL}/#business` },
        areaServed: ["Kathmandu", "Lalitpur", "Bhaktapur"].map((name) => ({ "@type": "City", name })),
      },
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: s.title,
        description: s.description,
        inLanguage: lang,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: { "@id": `${url}#service` },
        breadcrumb: {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: dict[lang].service.home, item: abs(path(lang)) },
            { "@type": "ListItem", position: 2, name: s.name, item: url },
          ],
        },
      },
    ],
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
        address: { "@type": "PostalAddress", streetAddress: "Near Himchuli Academy", addressLocality: "Madhyapur Thimi", addressRegion: "Bhaktapur", addressCountry: "NP" },
        hasMap: CONTACT.officeMap,
        sameAs: [CONTACT.facebook],
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          opens: CONTACT.opens,
          closes: CONTACT.closes,
        },
        areaServed: cities,
        employee: { "@type": "Person", "@id": `${SITE_URL}/#bijay`, name: "Bijay Ghaju", alternateName: "बिजय घजु", worksFor: { "@id": org } },
        knowsLanguage: ["en", "ne"],
        slogan: lang === "ne" ? `${t.hero.h1a} ${t.hero.h1b}` : "Broken TV or fridge? We fix it.",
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
              url: servicePage(r.id, lang),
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
