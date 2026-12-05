import "../globals.css";

import type { Viewport } from "next";

export const viewport: Viewport = { themeColor: "#0b2a7a", colorScheme: "light" };

/** Root layout for the Nepali page ("/ne"): the document itself is marked Nepali for browsers and search engines. */
export default function NepaliLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ne">
      <body>{children}</body>
    </html>
  );
}
