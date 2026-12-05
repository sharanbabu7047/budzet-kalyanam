import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck,
  Camera,
  MapPin,
  Phone,
  Sparkles,
  UtensilsCrossed,
} from "lucide-react";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { WeddingPackage } from "@/components/sections/wedding-package";
import { PromoPopup } from "@/components/promo-popup";
import { site } from "@/lib/site-data";
import { containerClass, goldButtonClass } from "@/lib/ui";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "EventVenue",
  name: site.name,
  description: site.description,
  telephone: site.phoneDisplay,
  url: site.mapsUrl,
  priceRange: site.packagePrice,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address,
    addressLocality: "Korattur",
    addressRegion: "Chennai, Tamil Nadu",
    postalCode: "600076",
    addressCountry: "IN",
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* Promotional Pop-up Modal on Home Page Load */}
      <PromoPopup />

      {/* 2. Hero Section */}
      <Hero />

      {/* 3. About the Mandapam */}
      <About />

      {/* 4. Event Package Section */}
      <WeddingPackage />

      {/* Landing Page Quick Discovery & Booking Action */}
      <section className="bg-forest-texture border-t border-gold/25 py-24">
        <div className={containerClass}>
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold-soft/30 bg-forest-deep/60 px-4 py-1.5 text-[10px] font-semibold tracking-[0.25em] text-gold-soft uppercase">
              <Sparkles className="size-3" aria-hidden="true" />
              Explore More &amp; Plan Your Event
            </span>
            <h2 className="font-display mt-5 text-3xl font-semibold text-ivory sm:text-5xl">
              Everything you need for an unforgettable celebration.
            </h2>
            <p className="mt-4 text-sm leading-7 text-ivory/70 sm:text-base">
              Discover our traditional banana-leaf menus, transparent pricing details, hall photos, conference facilities, and convenient Korattur location.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <Link
              href="/package"
              className="group rounded-2xl border border-gold/20 bg-forest-deep/60 p-6 transition duration-300 hover:border-gold/50 hover:bg-forest-deep/90"
            >
              <div className="grid size-11 place-items-center rounded-xl bg-gold/15 text-gold-soft transition group-hover:bg-gold group-hover:text-forest-deep">
                <Sparkles className="size-5" />
              </div>
              <h3 className="font-display mt-5 text-xl font-semibold text-ivory">
                Package &amp; Pricing
              </h3>
              <p className="mt-2 text-xs leading-5 text-ivory/60">
                Transparent packages with all core inclusions and flexible event options.
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-gold-soft transition group-hover:translate-x-1">
                View Package Details <ArrowRight className="size-3" />
              </span>
            </Link>

            <Link
              href="/menu"
              className="group rounded-2xl border border-gold/20 bg-forest-deep/60 p-6 transition duration-300 hover:border-gold/50 hover:bg-forest-deep/90"
            >
              <div className="grid size-11 place-items-center rounded-xl bg-gold/15 text-gold-soft transition group-hover:bg-gold group-hover:text-forest-deep">
                <UtensilsCrossed className="size-5" />
              </div>
              <h3 className="font-display mt-5 text-xl font-semibold text-ivory">
                Catering &amp; Menus
              </h3>
              <p className="mt-2 text-xs leading-5 text-ivory/60">
                Traditional banana-leaf meals, varieties, and custom event ADD-ONS.
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-gold-soft transition group-hover:translate-x-1">
                View Food Menus <ArrowRight className="size-3" />
              </span>
            </Link>

            <Link
              href="/gallery"
              className="group rounded-2xl border border-gold/20 bg-forest-deep/60 p-6 transition duration-300 hover:border-gold/50 hover:bg-forest-deep/90"
            >
              <div className="grid size-11 place-items-center rounded-xl bg-gold/15 text-gold-soft transition group-hover:bg-gold group-hover:text-forest-deep">
                <Camera className="size-5" />
              </div>
              <h3 className="font-display mt-5 text-xl font-semibold text-ivory">
                Mandapam Gallery
              </h3>
              <p className="mt-2 text-xs leading-5 text-ivory/60">
                Stage setups, building exterior, chair seating and traditional spaces.
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-gold-soft transition group-hover:translate-x-1">
                Explore Photos <ArrowRight className="size-3" />
              </span>
            </Link>

            <Link
              href="/location"
              className="group rounded-2xl border border-gold/20 bg-forest-deep/60 p-6 transition duration-300 hover:border-gold/50 hover:bg-forest-deep/90"
            >
              <div className="grid size-11 place-items-center rounded-xl bg-gold/15 text-gold-soft transition group-hover:bg-gold group-hover:text-forest-deep">
                <MapPin className="size-5" />
              </div>
              <h3 className="font-display mt-5 text-xl font-semibold text-ivory">
                Location &amp; Timings
              </h3>
              <p className="mt-2 text-xs leading-5 text-ivory/60">
                Korattur Agraharam landmark near Thadan Kuppam Bus Stop and Sri Ramar Temple.
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-gold-soft transition group-hover:translate-x-1">
                Get Directions <ArrowRight className="size-3" />
              </span>
            </Link>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-5 rounded-2xl border border-gold/30 bg-maroon-deep/60 p-7 sm:flex-row sm:p-9">
            <div>
              <p className="font-display text-2xl font-semibold text-ivory sm:text-3xl">
                Check Availability for Your Event Date
              </p>
              <p className="mt-1 text-xs text-ivory/70 sm:text-sm">
                Call {site.phoneDisplay} or submit an online booking inquiry.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link href="/book" className={goldButtonClass}>
                <CalendarCheck className="size-4" />
                Check Availability &amp; Book
              </Link>
              <a
                href={site.phoneHref}
                className="inline-flex items-center gap-2 rounded-full border border-gold/40 px-5 py-3 text-xs font-semibold text-ivory transition hover:bg-white/10"
              >
                <Phone className="size-3.5 text-gold-soft" />
                Call Directly
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
