import type { Metadata } from "next";
import "./globals.css";
import { SITE } from "@/lib/data";

export const metadata: Metadata = {
  title: {
    default: `${SITE.name} — Online Coaching for JEE, NEET & More`,
    template: `%s · ${SITE.name}`,
  },
  description:
    "NEXUS Learning — India's leading online learning platform. Explore batches for JEE, NEET, GATE, UPSC and more with live classes, doubt solving and top faculty.",
  metadataBase: new URL("https://nexuslearnings.ai.studio"),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
