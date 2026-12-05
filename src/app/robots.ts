import type { MetadataRoute } from "next";

import { SITE_URL } from "@/components/sites/bijay/seo";

/** Search engines and AI answer engines are all welcome; the booking endpoint and the archived clone are not pages. */
export default function robots(): MetadataRoute.Robots {
  const off = ["/api/", "/sajilo-clone"];
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: off },
      // named so the welcome is explicit: these crawlers feed ChatGPT, Claude, Perplexity, Gemini and others
      { userAgent: ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "PerplexityBot", "Google-Extended", "Applebot-Extended", "Bingbot"], allow: "/", disallow: off },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
