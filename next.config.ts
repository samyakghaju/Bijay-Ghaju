import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  output: "standalone",
  // the site has two root layouts (English and Nepali), so the 404 page is app/global-not-found.tsx
  experimental: { globalNotFound: true },
};

export default nextConfig;
