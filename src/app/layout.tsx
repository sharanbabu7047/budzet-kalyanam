import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import { CartDrawer } from "@/components/cart-drawer";
import { CartProvider } from "@/components/cart-provider";
import { ProfileDrawer } from "@/components/profile-drawer";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SITE_URL } from "@/lib/seo";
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
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "./",
  },
  title: {
    default: `${site.heroTitle} | Budzet Kalyanam — Korattur, Chennai`,
    template: `%s | ${site.name}`,
  },
  description: `${site.heroTitle} (Budzet Kalyanam) adjacent to Sri Kodhanda Ramar Temple in Agraharam, Korattur, Chennai. With A/C Packages A & B (8 hrs) ₹1,20,000 + GST and Package C (24 hrs) ₹2,40,000 + GST. Contact ${site.phoneDisplay}.`,
  keywords: [
    site.name,
    site.heroTitle,
    site.shortName,
    "Budzet Kalyanam",
    "Kalyana Mandapam Korattur",
    "Thirumana Mandapam Korattur Chennai",
    "AC Kalyana Mandapam Chennai",
    "Sri Kodhanda Ramar Temple Mandapam",
    "Marriage Hall Korattur",
    "Budget Kalyana Mandapam Chennai",
    "Thadan Kuppam Bus Stop Mandapam",
    "Event Hall Padi Madhavaram Highway",
    "Conference and Celebration Hall Korattur",
  ],
  category: "Event Venue",
  openGraph: {
    title: `${site.heroTitle} | Budzet Kalyanam`,
    description: `${site.description} With A/C Packages A, B & C (+ GST) with catering for 300 members.`,
    url: SITE_URL,
    siteName: site.name,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/hero-mandap.jpg",
        width: 1200,
        height: 800,
        alt: `${site.heroTitle} — Korattur, Chennai`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.heroTitle} | Budzet Kalyanam`,
    description:
      "With A/C Kalyana Mandapam adjacent to Sri Ramar Temple, Korattur. Packages A & B (8 hrs), Package C (24 hrs) & Package D (Hall Rent) + GST.",
    images: ["/images/hero-mandap.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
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
        <CartProvider>
          <SiteHeader />
          <CartDrawer />
          <ProfileDrawer />
          <main id="main" className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </CartProvider>
      </body>
    </html>
  );
}
