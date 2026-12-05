import "../globals.css";

import type { Viewport } from "next";

export const viewport: Viewport = { themeColor: "#0b2a7a", colorScheme: "light" };

/** Root layout for the English pages ("/" and the archived Sajilo clone). */
export default function EnglishLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
