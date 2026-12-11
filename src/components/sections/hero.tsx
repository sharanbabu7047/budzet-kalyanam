import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck,
  Navigation,
  Sparkles,
  UtensilsCrossed,
} from "lucide-react";
import { containerClass, darkOutlineButtonClass, goldButtonClass } from "@/lib/ui";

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
          <div className="inline-flex items-center gap-3 rounded-full border border-gold-soft/30 bg-forest-deep/75 px-4 py-2">
            <Sparkles className="size-4 text-gold-soft" aria-hidden="true" />
            <span className="text-xs font-semibold tracking-[0.22em] text-gold-soft uppercase sm:text-sm">
              Concept · Budzet Kalyanam
            </span>
          </div>
          <h1 className="font-display mt-3 max-w-2xl text-xl leading-snug font-medium text-gold-soft sm:text-2xl">
            - Bridges the gap between dream weddings and affordability, making memorable celebrations accessible for every budget.
          </h1>

          <div className="mt-5 max-w-2xl rounded-2xl border border-gold/35 bg-forest-deep/90 p-5 shadow-lux sm:p-6">
            <p className="text-sm leading-7 text-ivory/90 sm:text-base text-justify">
              Modern weddings have increasingly become an expensive affair, often placing heavy financial stress on families. At Budzet Kalyanam, we believe a joyful, dignified celebration should always come with peace of mind. That’s why we created flexible, budget-friendly wedding packages tailored around your exact needs and financial comfort—handling the essentials with care so memorable celebrations become truly accessible to everyone.
            </p>
          </div>

          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#package" className={goldButtonClass}>
              Explore Packages &amp; Pricing
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </a>
            <a href="#menu" className={darkOutlineButtonClass}>
              <UtensilsCrossed className="size-4" aria-hidden="true" />
              View Food Menus
            </a>
            <a href="#book" className={darkOutlineButtonClass}>
              <CalendarCheck className="size-4" aria-hidden="true" />
              Book &amp; Timings
            </a>
            <a href="#location" className={darkOutlineButtonClass}>
              <Navigation className="size-4" aria-hidden="true" />
              Location
            </a>
          </div>

          {/* 5-Step Easy Booking Flow in One Line */}
          <div className="mt-8 rounded-2xl border border-gold/25 bg-forest-deep/90 p-3">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
              {[
                { step: "Step 1", label: "Find Availability", href: "#availability" },
                { step: "Step 2", label: "Select Package", href: "#package" },
                { step: "Step 3", label: "Select Add-Ons", href: "#package" },
                { step: "Step 4", label: "Review Cart", href: "/book" },
                { step: "Step 5", label: "Payment Checkout & Info", href: "/book" },
              ].map((item) =>
                item.href.startsWith("#") ? (
                  <a
                    key={item.step}
                    href={item.href}
                    className="flex items-center gap-2 rounded-xl border border-gold/20 bg-black/25 px-3 py-2 text-left transition hover:border-gold hover:bg-gold/15"
                  >
                    <span className="shrink-0 rounded-md bg-gold/20 px-2 py-0.5 font-mono text-[11px] font-bold text-gold-soft">
                      {item.step}
                    </span>
                    <span className="text-xs font-semibold text-ivory leading-tight">
                      {item.label}
                    </span>
                  </a>
                ) : (
                  <Link
                    key={item.step}
                    href={item.href}
                    className="flex items-center gap-2 rounded-xl border border-gold/20 bg-black/25 px-3 py-2 text-left transition hover:border-gold hover:bg-gold/15"
                  >
                    <span className="shrink-0 rounded-md bg-gold/20 px-2 py-0.5 font-mono text-[11px] font-bold text-gold-soft">
                      {item.step}
                    </span>
                    <span className="text-xs font-semibold text-ivory leading-tight">
                      {item.label}
                    </span>
                  </Link>
                ),
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
