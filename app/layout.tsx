import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TribeHunt — Helping College Creators Get Paid",
  description:
    "TribeHunt is a creator-first agency helping college creators grow, land their first paid brand deals, and build sustainable creator careers. No upfront fees.",
  keywords: ["creator agency", "brand deals", "college creators", "influencer marketing", "TribeHunt"],
  openGraph: {
    title: "TribeHunt — Helping College Creators Get Paid",
    description: "We turn small creators into earning creators through brand deals and growth strategy.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#EBEBF5",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" style={{ scrollBehavior: "smooth" }}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  );
}
