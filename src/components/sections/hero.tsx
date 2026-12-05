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
              Adjacent to Sacred Ramar Temple · Agraharam, Korattur
            </span>
          </div>

          <h1 className="font-display text-4xl leading-[1.05] font-semibold tracking-tight text-ivory text-balance sm:text-6xl lg:text-[4.75rem]">
            {site.heroTitle}
          </h1>
          <p className="font-display mt-5 max-w-2xl text-2xl leading-tight text-gold-soft sm:text-3xl">
            Adjacent to the sacred Sri Kodhanda Ramalayam (Ramar Temple), sanctifying your auspicious celebrations with divine grace, sacred rituals, Melam + Nada Swaram and spiritual serenity.
          </p>
          <div className="mt-6 max-w-2xl space-y-3 rounded-xl border border-gold/25 bg-forest-deep/60 p-5 backdrop-blur-sm">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold-soft">
              <Sparkles className="size-3.5 text-gold" />
              Concept Sales: Completion of Marriage / Function / Event within Specific Budget
            </div>
            <p className="text-sm leading-7 text-ivory/80 text-justify">
              Celebrate your milestone event with total budget certainty. We eliminate financial anxiety through all-inclusive, guaranteed pricing — bundling air-conditioned hall rent, 100 units electricity free, Purohit with pooja samagri or DJ music, Melam + Nada Swaram, private rooms, and an authentic South Indian feast for 300 guests on banana leaves without hidden escalations.
            </p>
          </div>

          {/* Pricing Highlight Options */}
          <div className="mt-8 grid max-w-3xl gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-gold/40 bg-forest-deep/70 p-4 shadow-lux backdrop-blur-md">
              <span className="text-[10px] font-bold tracking-wider text-gold-soft uppercase">
                PACKAGE A (or) B
              </span>
              <p className="mt-1 text-2xl font-bold text-ivory sm:text-3xl">
                Rs. 1.00 Lakh
              </p>
              <span className="text-[10px] font-medium text-gold-soft">+ 18% GST</span>
              <p className="mt-1.5 text-[11px] leading-4 text-ivory/70">
                Morning Muhurtham (6 AM – 1 PM) OR Evening Reception (2 PM – 10 PM) with Food for 300
              </p>
            </div>

            <div className="rounded-xl border border-gold bg-gradient-to-br from-gold/20 via-forest-deep/80 to-forest-deep/90 p-4 shadow-lux backdrop-blur-md">
              <span className="text-[10px] font-bold tracking-wider text-gold uppercase">
                PACKAGE A &amp; B
              </span>
              <p className="mt-1 text-2xl font-bold text-gold-soft sm:text-3xl">
                Rs. 2.00 Lakhs
              </p>
              <span className="text-[10px] font-medium text-gold-soft">+ 18% GST</span>
              <p className="mt-1.5 text-[11px] leading-4 text-ivory/80">
                Full Day Grand Wedding: Morning Muhurtham + Evening Reception with both feasts
              </p>
            </div>

            <div className="rounded-xl border border-gold/40 bg-forest-deep/70 p-4 shadow-lux backdrop-blur-md">
              <span className="text-[10px] font-bold tracking-wider text-gold-soft uppercase">
                PACKAGE C: HALL RENT ONLY
              </span>
              <p className="mt-1 text-2xl font-bold text-ivory sm:text-3xl">
                From ₹20,000
              </p>
              <span className="text-[10px] font-medium text-gold-soft">+ Current &amp; Cleaning</span>
              <p className="mt-1.5 text-[11px] leading-4 text-ivory/70">
                8 Hours (₹20,000) or 24 Hours (₹40,000). External catering &amp; custom setups welcome
              </p>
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
