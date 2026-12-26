import "./globals.css";

import type { Metadata } from "next";

export const metadata: Metadata = { title: "Page not found · Bijay Electronics", icons: { icon: "/sites/bijay/favicon.png" }, robots: { index: false } };

/** The 404 for the whole site (it has two root layouts, English and Nepali, so no single layout can hold it). */
export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body style={{ margin: 0, minHeight: "100svh", display: "grid", placeItems: "center", background: "#0b2a7a", color: "#f4f6fb", fontFamily: "system-ui, sans-serif", textAlign: "center", padding: 24 }}>
        <main>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/sites/bijay/mascot.webp" alt="" width={120} height={114} />
          <h1 style={{ margin: "16px 0 8px", fontSize: 32 }}>This page isn&apos;t here</h1>
          <p style={{ margin: "0 0 24px", opacity: 0.85 }}>यो पेज भेटिएन।</p>
          <p style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- a full load: this page sits outside both root layouts */}
            <a href="/" style={{ background: "#ffd21f", color: "#14161c", padding: "14px 22px", borderRadius: 10, fontWeight: 700, textDecoration: "none" }}>Bijay Electronics home</a>
            <a href="tel:9840051000" style={{ color: "#f4f6fb", padding: "14px 22px", borderRadius: 10, fontWeight: 700, border: "1.5px solid currentColor", textDecoration: "none" }}>Call 9840051000</a>
          </p>
        </main>
      </body>
    </html>
  );
}
