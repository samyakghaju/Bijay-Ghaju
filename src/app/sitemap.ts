import type { MetadataRoute } from "next";

import { abs, path } from "@/components/sites/bijay/seo";
import { servicePath, services } from "@/components/sites/bijay/services";

/** Every page in both languages, each pointing at its other-language version. */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const pages = [
    { en: abs(path("en")), ne: abs(path("ne")), priority: 1 },
    ...services.map((s) => ({ en: abs(servicePath(s.slug, "en")), ne: abs(servicePath(s.slug, "ne")), priority: 0.9 })),
  ];
  return pages.flatMap(({ en, ne, priority }) =>
    [en, ne].map((url) => ({ url, lastModified, changeFrequency: "monthly" as const, priority, alternates: { languages: { en, ne, "x-default": en } } })),
  );
}
