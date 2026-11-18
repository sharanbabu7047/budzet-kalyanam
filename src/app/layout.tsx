import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { site } from "@/lib/site-data";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  ),
  title: {
    default: `${site.name} | ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: `${site.name} — a traditional South Indian wedding venue in Korattur, Chennai. Complete wedding package for ₹1,00,000 including hall rent, rituals, music, and traditional meals for 300 guests. Bookings: 6:00 AM to 2:00 PM.`,
  keywords: [
    site.name,
    site.shortName,
    "Kalyana Mandapam",
    "Korattur Kalyana Mandapam",
    "Chennai Marriage Hall",
    "South Indian wedding venue",
    "Wedding Package 1 Lakh",
    "Traditional wedding hall",
  ],
  openGraph: {
    title: `${site.name} | ${site.tagline}`,
    description:
      "Complete wedding package at ₹1,00,000 with hall, purohit, pooja items, music and traditional meals for 300 guests.",
    type: "website",
    images: ["/images/hero-mandap.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | ${site.tagline}`,
    description:
      "Complete wedding package at ₹1,00,000. Traditional wedding meals for 300 guests included.",
    images: ["/images/hero-mandap.jpg"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${dmSans.variable} h-full scroll-smooth antialiased`}
    >
      <body className="flex min-h-full flex-col bg-ivory text-ink">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:rounded-full focus:bg-gold focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-forest-deep"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
