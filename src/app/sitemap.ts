import type { MetadataRoute } from "next";

import { abs } from "@/components/sites/bijay/seo";

/** Both language versions, each pointing at the other. */
export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { en: abs("/"), ne: abs("/ne") };
  const lastModified = new Date();
  return [
    { url: abs("/"), lastModified, changeFrequency: "monthly", priority: 1, alternates: { languages } },
    { url: abs("/ne"), lastModified, changeFrequency: "monthly", priority: 0.9, alternates: { languages } },
  ];
}
