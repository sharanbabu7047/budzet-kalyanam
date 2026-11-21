import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck,
  Navigation,
  Sparkles,
  UtensilsCrossed,
} from "lucide-react";
import { site } from "@/lib/site-data";
import {
  containerClass,
  darkOutlineButtonClass,
  goldButtonClass,
} from "@/lib/ui";

export function Hero() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-[700px] items-center overflow-hidden bg-forest-deep pt-28 pb-24 sm:min-h-[760px]"
    >
      <Image
        src="/images/hero-mandap.jpg"
        alt="Elegant traditional South Indian mandap decorated with flowers and chandeliers"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-forest-deep/85 via-forest-deep/65 to-forest-deep/95"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(195,154,62,0.18),transparent_45%)]"
        aria-hidden="true"
      />

      {/* Decorative frame */}
      <div
        className="pointer-events-none absolute inset-5 hidden border border-gold-soft/20 sm:block"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-5 hidden sm:block"
        aria-hidden="true"
      >
        <span className="absolute -top-px -left-px size-12 border-t border-l border-gold/70" />
        <span className="absolute -top-px -right-px size-12 border-t border-r border-gold/70" />
        <span className="absolute -bottom-px -left-px size-12 border-b border-l border-gold/70" />
        <span className="absolute -right-px -bottom-px size-12 border-r border-b border-gold/70" />
      </div>

      <div className={`${containerClass} relative z-10`}>
        <div className="max-w-4xl">
          <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-gold-soft/30 bg-forest-deep/40 px-4 py-2 backdrop-blur-sm">
            <Sparkles className="size-3.5 text-gold-soft" aria-hidden="true" />
            <span className="text-[10px] font-semibold tracking-[0.3em] text-gold-soft uppercase sm:text-[11px]">
              Traditional South Indian Event Venue
            </span>
          </div>

          <h1 className="font-display text-4xl leading-[1.05] font-semibold tracking-tight text-ivory text-balance sm:text-6xl lg:text-[4.75rem]">
            {site.heroTitle}
          </h1>
          <p className="font-display mt-5 max-w-2xl text-2xl leading-tight text-gold-soft sm:text-3xl">
            Where sacred traditions and auspicious celebrations are hosted with grace, Melam + Nadhaswaram and divine blessings.
          </p>
          <p className="mt-6 max-w-xl text-sm leading-7 text-ivory/75 sm:text-base text-justify">
            A complete Kalyana Mandapam package — hall rent, 100 units electricity free, purohit, pooja items, Melam + Nadhaswaram, channel music, bride &amp; groom rooms, and Breakfast OR Lunch for 300 members — all in one clear, transparent price.
          </p>

          {/* Premium package highlight */}
          <div className="mt-9 flex max-w-2xl flex-col gap-5 rounded-2xl border border-gold/45 bg-forest-deep/60 p-5 shadow-lux backdrop-blur-md sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div>
              <span className="text-[10px] font-semibold tracking-[0.28em] text-gold-soft uppercase">
                Complete Event Package
              </span>
              <p className="mt-1.5 text-xs leading-5 text-ivory/65">
                Hall rent · Electricity 100 units free · Purohit · Pooja · Melam + Nadhaswaram · Channel music · 2 Rooms · Food for 300
              </p>
            </div>
            <div className="shrink-0 border-gold/30 sm:border-l sm:pl-6">
              <span className="font-display text-gold-gradient block text-4xl font-bold leading-none sm:text-5xl">
                {site.packagePrice}
              </span>
              <span className="mt-1 block text-[10px] font-semibold text-gold-soft uppercase tracking-wider">
                + {site.gst}
              </span>
              <span className="mt-0.5 block text-[10px] tracking-[0.18em] text-ivory/55 uppercase">
                Timings: {site.bookingTiming}
              </span>
            </div>
          </div>

          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/package" className={goldButtonClass}>
              Explore Our Package
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
            <Link href="/menu" className={darkOutlineButtonClass}>
              <UtensilsCrossed className="size-4" aria-hidden="true" />
              View Food Menu
            </Link>
            <Link href="/book" className={darkOutlineButtonClass}>
              <CalendarCheck className="size-4" aria-hidden="true" />
              Book Your Event
            </Link>
            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={darkOutlineButtonClass}
            >
              <Navigation className="size-4" aria-hidden="true" />
              Get Directions
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
