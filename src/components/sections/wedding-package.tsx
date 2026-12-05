"use client";

import { useState } from "react";
import Link from "next/link";
import { Building, Check, Clock3, Moon, Phone, ShieldAlert, Sparkles, Sun } from "lucide-react";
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
            eyebrow="Mandapam Event Packages &amp; Pricing"
            light
            title={
              <>
                Transparent Packages,
                <span className="text-gold-soft"> Clear Fixed Pricing.</span>
              </>
            }
            description="Choose PACKAGE A or B at ₹1,00,000 + GST, combined PACKAGE A & B at ₹2,00,000 + GST for full day grand celebrations, or PACKAGE C for Hall Rent Only starting from ₹20,000."
          />
        </Reveal>

        {/* Package Selector Tabs */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={() => setSelectedPkgIndex(0)}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition ${
              selectedPkgIndex === 0
                ? "bg-gold text-forest-deep shadow-lg ring-2 ring-gold-soft"
                : "bg-forest-deep/80 text-ivory/80 border border-gold/30 hover:bg-forest-deep hover:text-ivory"
            }`}
          >
            <Sun className="size-3.5" />
            Package A (6 AM – 1 PM)
          </button>
          <button
            type="button"
            onClick={() => setSelectedPkgIndex(1)}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition ${
              selectedPkgIndex === 1
                ? "bg-gold text-forest-deep shadow-lg ring-2 ring-gold-soft"
                : "bg-forest-deep/80 text-ivory/80 border border-gold/30 hover:bg-forest-deep hover:text-ivory"
            }`}
          >
            <Moon className="size-3.5" />
            Package B (2 PM – 10 PM)
          </button>
          <button
            type="button"
            onClick={() => setSelectedPkgIndex(2)}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition ${
              selectedPkgIndex === 2
                ? "bg-gold text-forest-deep shadow-lg ring-2 ring-gold-soft"
                : "bg-forest-deep/80 text-ivory/80 border border-gold/30 hover:bg-forest-deep hover:text-ivory"
            }`}
          >
            <Sparkles className="size-3.5" />
            Package A &amp; B (Full Day)
          </button>
          <button
            type="button"
            onClick={() => setSelectedPkgIndex(3)}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition ${
              selectedPkgIndex === 3
                ? "bg-gold text-forest-deep shadow-lg ring-2 ring-gold-soft"
                : "bg-forest-deep/80 text-ivory/80 border border-gold/30 hover:bg-forest-deep hover:text-ivory"
            }`}
          >
            <Building className="size-3.5" />
            Package C (Hall Rent Only)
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
                <h3 className="font-display mt-5 text-3xl leading-tight font-semibold text-ivory sm:text-5xl">
                  {currentPkg.name}
                </h3>
                <p className="mt-4 max-w-xl text-sm leading-7 text-ivory/70 text-justify">
                  Ideal for {currentPkg.idealFor}. {currentPkg.id === "package-c" ? "Air-conditioned hall rent only for 8 hours (₹20,000) or 24 hours (₹40,000). Electricity at ₹20/unit + Cleaning & Maintenance: ₹5,000." : `Includes Hall Rent (A/C), Current 100 Units FREE, ${currentPkg.musicNote}, Bride & Groom Rooms, and ${currentPkg.foodNote}.`}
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
                    Inquiries: {site.phoneDisplay}
                  </a>
                </div>
              </div>
              <div className="rounded-2xl border border-gold/40 bg-ivory/[0.04] p-7 text-center lg:min-w-[290px]">
                <p className="text-[10px] font-semibold tracking-[0.28em] text-gold-soft uppercase">
                  Package Cost
                </p>
                <p className="font-display text-gold-gradient mt-3 text-4xl leading-none font-bold sm:text-5xl">
                  {currentPkg.price}
                </p>
                <p className="mt-2 text-xs font-semibold text-gold-soft">
                  + {site.gst}
                </p>
                <p className="mt-1 text-[11px] text-ivory/65">
                  {currentPkg.id === "package-c"
                    ? "+ Current ₹20/Unit + Cleaning ₹5,000"
                    : "Security Deposit separately · No GST on Security Deposit"}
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
                    {currentPkg.id === "package-a" && "Hall Rent, Current 100 Units, Purohit + Pooja items, Melam + Nada Swaram, Channel music, Food for 300 Persons & 2 Rooms"}
                    {currentPkg.id === "package-b" && "Hall Rent, Current 100 Units, DJ, Channel music, Food for 300 Persons & 2 Rooms"}
                    {currentPkg.id === "package-ab" && "Full Day (Schedule A & B): Hall Rent, Current 200 Units, Purohit + Pooja, Melam + Nada Swaram, DJ, Channel music, Food for 300 (Both Meals) & 2 Rooms"}
                    {currentPkg.id === "package-c" && "Hall Rent Only: 8 Hours (₹20,000) or 24 Hours (₹40,000) + Current ₹20/unit + Cleaning & Maintenance: ₹5,000"}
                  </p>
                </div>
                <span className="rounded-full bg-gold/15 px-4 py-1.5 text-[11px] font-semibold tracking-wide text-gold-soft">
                  {currentPkg.inclusions.length} items specified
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
                      {currentPkg.id === "package-c"
                        ? "Hall Rent Only — External catering allowed. Electricity @ ₹20/unit + Cleaning: ₹5,000."
                        : `Includes ${currentPkg.foodNote} and dedicated rooms.`}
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

        {/* 4 Packages Comparison Cards ("All Packages at a Glance") */}
        <Reveal delay={140}>
          <div className="mt-16">
            <div className="mb-8 text-center">
              <h4 className="font-display text-2xl font-bold text-ivory sm:text-3xl">
                All Packages at a Glance
              </h4>
              <p className="mt-1.5 text-xs text-ivory/65">
                Compare Package A, Package B, Package A &amp; B, and Package C
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {packagesList.map((pkg, idx) => (
                <div
                  key={pkg.id}
                  onClick={() => setSelectedPkgIndex(idx)}
                  className={`cursor-pointer rounded-2xl border-2 p-6 transition duration-300 flex flex-col justify-between ${
                    selectedPkgIndex === idx
                      ? "border-gold bg-forest-deep shadow-lux scale-[1.02]"
                      : "border-gold/25 bg-forest-deep/50 hover:border-gold/50 hover:bg-forest-deep/80"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-bold tracking-wider text-gold-soft uppercase">
                        {pkg.shortName}
                      </span>
                      <span className="rounded-full bg-black/30 border border-gold/25 px-2.5 py-0.5 text-[10px] font-medium text-ivory/80">
                        {pkg.scheduleKey}
                      </span>
                    </div>

                    <h5 className="font-display mt-3 text-xl font-bold text-ivory leading-snug">
                      {pkg.name.replace(/^PACKAGE [A-C&\s]+:\s*/i, "")}
                    </h5>
                    <p className="mt-2 text-xs leading-5 text-ivory/65 line-clamp-2">
                      {pkg.badge}
                    </p>

                    <div className="mt-5 border-t border-gold/15 pt-4">
                      <p className="font-display text-2xl font-bold text-gold-soft sm:text-3xl">
                        {pkg.id === "package-c" ? "₹20,000 / ₹40,000" : pkg.price}
                      </p>
                      <p className="mt-0.5 text-[11px] font-medium text-ivory/70">
                        + {pkg.gst}
                      </p>
                    </div>

                    <ul className="mt-4 space-y-2 text-xs text-ivory/80">
                      {pkg.inclusions.slice(0, 4).map((inc) => (
                        <li key={inc.title} className="flex items-start gap-2">
                          <Check className="mt-0.5 size-3.5 shrink-0 text-gold-soft" />
                          <span className="line-clamp-1">{inc.title}</span>
                        </li>
                      ))}
                      {pkg.inclusions.length > 4 && (
                        <li className="text-[11px] font-semibold text-gold-soft pl-5">
                          + {pkg.inclusions.length - 4} more inclusions
                        </li>
                      )}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
