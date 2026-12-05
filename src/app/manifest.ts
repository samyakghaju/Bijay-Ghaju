import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Bijay Electronics",
    short_name: "Bijay",
    description: "Electronics and electrical repair in Kathmandu, Lalitpur and Bhaktapur. Call 9840051000.",
    start_url: "/",
    display: "standalone",
    background_color: "#f8f9fc",
    theme_color: "#0b2a7a",
    lang: "en",
    icons: [
      { src: "/sites/bijay/favicon.png", sizes: "64x64", type: "image/png" },
      { src: "/sites/bijay/apple-icon.png", sizes: "180x180", type: "image/png" },
      { src: "/sites/bijay/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
    ],
  };
}
