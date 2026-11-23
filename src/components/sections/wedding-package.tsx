"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Clock3, Moon, Phone, ShieldAlert, Sparkles, Sun } from "lucide-react";
import { Icon } from "@/components/ui/icon";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { packagesList, site } from "@/lib/site-data";
import { containerClass, goldButtonClass } from "@/lib/ui";

export function WeddingPackage() {
  const [selectedPkgIndex, setSelectedPkgIndex] = useState(0);
  const currentPkg = packagesList[selectedPkgIndex];

  return (
    <section id="package" className="bg-forest-texture relative overflow-hidden py-24 sm:py-32">
      <div className="pointer-events-none absolute -top-32 right-0 size-[420px] rounded-full border border-gold/10" aria-hidden="true" />
      <div className="pointer-events-none absolute -top-20 right-16 size-[280px] rounded-full border border-gold/10" aria-hidden="true" />

      <div className={`${containerClass} relative`}>
        <Reveal>
          <SectionHeading
            eyebrow="All-Inclusive Event Packages"
            light
            title={
              <>
                Two Distinct Packages,
                <span className="text-gold-soft"> One Clear Price.</span>
              </>
            }
            description="Whether you are planning a traditional sacred morning Muhurtham or an energetic evening Reception, Conference, or Party with DJ music — choose your preferred slot at ₹1,00,000."
          />
        </Reveal>

        {/* Package Selector Tabs */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setSelectedPkgIndex(0)}
            className={`inline-flex items-center gap-2.5 rounded-full px-6 py-3 text-xs font-bold uppercase tracking-wider transition ${
              selectedPkgIndex === 0
                ? "bg-gold text-forest-deep shadow-lg ring-2 ring-gold-soft"
                : "bg-forest-deep/80 text-ivory/80 border border-gold/30 hover:bg-forest-deep hover:text-ivory"
            }`}
          >
            <Sun className="size-4" />
            Package 1: Morning (6:00 AM – 2:00 PM)
          </button>
          <button
            type="button"
            onClick={() => setSelectedPkgIndex(1)}
            className={`inline-flex items-center gap-2.5 rounded-full px-6 py-3 text-xs font-bold uppercase tracking-wider transition ${
              selectedPkgIndex === 1
                ? "bg-gold text-forest-deep shadow-lg ring-2 ring-gold-soft"
                : "bg-forest-deep/80 text-ivory/80 border border-gold/30 hover:bg-forest-deep hover:text-ivory"
            }`}
          >
            <Moon className="size-4" />
            Package 2: Evening (2:00 PM – 10:00 PM with DJ)
          </button>
        </div>

        <Reveal delay={100}>
          <div className="mt-8 overflow-hidden rounded-[2rem] border border-gold/25 bg-forest-deep/60 shadow-lux backdrop-blur-sm">
            {/* Price banner */}
            <div className="grid gap-8 border-b border-gold/20 bg-gradient-to-r from-maroon-deep/70 via-forest-deep/50 to-forest-deep/70 p-8 sm:p-12 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-gold-soft/30 px-4 py-1.5 text-[10px] font-semibold tracking-[0.25em] text-gold-soft uppercase">
                  <Sparkles className="size-3" aria-hidden="true" />
                  {currentPkg.badge}
                </span>
                <h3 className="font-display mt-5 text-4xl leading-tight font-semibold text-ivory sm:text-5xl">
                  {currentPkg.name}
                </h3>
                <p className="mt-4 max-w-xl text-sm leading-7 text-ivory/70 text-justify">
                  Ideal for {currentPkg.idealFor}. Includes Hall Rent (A/C), Electricity – 100 Units FREE, One Room Each for Bride &amp; Groom, and delicious feast for 300 Members.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-4 text-xs font-semibold text-gold-soft">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-black/20 px-3.5 py-1.5">
                    <Clock3 className="size-3.5" />
                    Timing: {currentPkg.timing}
                  </span>
                  <a
                    href={site.phoneHref}
                    className="inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-black/20 px-3.5 py-1.5 transition hover:bg-gold/20 hover:text-ivory"
                  >
                    <Phone className="size-3.5" />
                    Contact: {site.phoneDisplay}
                  </a>
                </div>
              </div>
              <div className="rounded-2xl border border-gold/40 bg-ivory/[0.04] p-7 text-center lg:min-w-[290px]">
                <p className="text-[10px] font-semibold tracking-[0.28em] text-gold-soft uppercase">
                  Package Price
                </p>
                <p className="font-display text-gold-gradient mt-3 text-5xl leading-none font-bold sm:text-6xl">
                  {currentPkg.price}
                </p>
                <p className="mt-2 text-xs font-semibold text-gold-soft">
                  + {site.gst}
                </p>
                <p className="mt-1 text-[11px] text-ivory/65">
                  Security Deposit separately · No GST on Security Deposit
                </p>
                <div className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-[10px] font-bold text-gold-soft uppercase">
                  <ShieldAlert className="size-3" />
                  {site.cancellationPolicy}
                </div>
              </div>
            </div>

            {/* Inclusions */}
            <div className="p-8 sm:p-12">
              <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h4 className="font-display text-2xl font-semibold text-ivory sm:text-3xl">
                    Package Inclusions
                  </h4>
                  <p className="mt-1 text-xs text-ivory/60">
                    {selectedPkgIndex === 0
                      ? "Traditional Vedic priest, sacred pooja samagri & live Melam + Nadhaswaram included"
                      : "Professional DJ sound & music system included (Purohit & Pooja items not required)"}
                  </p>
                </div>
                <span className="rounded-full bg-gold/15 px-4 py-1.5 text-[11px] font-semibold tracking-wide text-gold-soft">
                  {currentPkg.inclusions.length} services included
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {currentPkg.inclusions.map((item, index) => (
                  <div
                    key={item.title}
                    className="group relative flex flex-col justify-between overflow-hidden rounded-xl border border-gold/15 bg-ivory/[0.035] p-5 transition duration-300 hover:border-gold/40 hover:bg-ivory/[0.07]"
                  >
                    <div>
                      <span className="grid size-11 place-items-center rounded-lg border border-gold/30 bg-gold/10 text-gold-soft transition group-hover:bg-gold/20">
                        <Icon name={item.icon} className="size-5" />
                      </span>
                      <h5 className="mt-4 text-sm leading-6 font-semibold text-ivory">
                        {item.title}
                      </h5>
                      <p className="mt-1 text-xs leading-5 text-ivory/60">
                        {item.detail}
                      </p>
                    </div>
                    <span className="mt-4 text-right text-[10px] font-medium text-gold-soft/50">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-10 flex flex-col items-center justify-between gap-5 rounded-xl border border-gold/20 bg-forest-deep/60 p-6 sm:flex-row">
                <div className="space-y-1">
                  <p className="flex items-center gap-2.5 text-sm text-ivory/85">
                    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-gold/15 text-gold-soft">
                      <Check className="size-4" aria-hidden="true" />
                    </span>
                    <span>
                      Includes <strong className="text-ivory">{currentPkg.foodNote}</strong> and <strong className="text-ivory">Bride &amp; Groom Rooms</strong>.
                    </span>
                  </p>
                  <p className="text-xs text-gold-soft pl-9">
                    Timing: {currentPkg.timing} · {site.cookingWater}
                  </p>
                </div>
                <Link href="/book" className={goldButtonClass}>
                  Check Availability &amp; Book
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
