"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CalendarCheck,
  Check,
  Clock3,
  Flame,
  Music,
  PartyPopper,
  Phone,
  ShieldAlert,
  Sparkles,
  Users,
  Zap,
} from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { eventPackages, site } from "@/lib/site-data";
import { containerClass, goldButtonClass } from "@/lib/ui";

export function WeddingPackage() {
  const [selectedPkg, setSelectedPkg] = useState<string>("package-a");

  const currentPkg =
    eventPackages.find((p) => p.id === selectedPkg) || eventPackages[0];

  return (
    <section id="package" className="bg-forest-texture relative overflow-hidden py-24 sm:py-32">
      <div
        className="pointer-events-none absolute -top-32 right-0 size-[420px] rounded-full border border-gold/10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-20 right-16 size-[280px] rounded-full border border-gold/10"
        aria-hidden="true"
      />

      <div className={`${containerClass} relative`}>
        <Reveal>
          <SectionHeading
            eyebrow="Event Packages &amp; Pricing"
            light
            title={
              <>
                Transparent Packages,
                <span className="text-gold-soft"> tailored to your celebration.</span>
              </>
            }
            description="Choose Package A for traditional morning rituals, Package B for lively evening DJ celebrations, Package A & B for a full-day grand event, or Package C for hall rent only."
          />
        </Reveal>

        {/* Package Selector Tabs */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
          {eventPackages.map((pkg) => {
            const isSelected = selectedPkg === pkg.id;
            return (
              <button
                key={pkg.id}
                type="button"
                onClick={() => setSelectedPkg(pkg.id)}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition ${
                  isSelected
                    ? "bg-gold text-forest-deep shadow-md font-extrabold"
                    : "bg-forest-deep/80 text-ivory/80 hover:bg-forest-deep hover:text-white border border-gold/25"
                }`}
              >
                {pkg.id === "package-a" && <Flame className="size-3.5" />}
                {pkg.id === "package-b" && <Music className="size-3.5" />}
                {pkg.id === "package-ab" && <PartyPopper className="size-3.5" />}
                {pkg.id === "package-c" && <Sparkles className="size-3.5" />}
                <span>{pkg.name}</span>
                <span className="opacity-75">({pkg.price})</span>
              </button>
            );
          })}
        </div>

        {/* Selected Package Detailed Banner */}
        <Reveal delay={100}>
          <div className="mt-10 overflow-hidden rounded-[2.5rem] border border-gold/30 bg-forest-deep/70 shadow-lux backdrop-blur-md">
            {/* Price banner */}
            <div className="grid gap-8 border-b border-gold/20 bg-gradient-to-r from-maroon-deep/80 via-forest-deep/60 to-forest-deep/80 p-8 sm:p-12 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-2 rounded-full border border-gold-soft/40 bg-gold/15 px-4 py-1.5 text-[10px] font-bold tracking-[0.25em] text-gold-soft uppercase">
                    <Sparkles className="size-3" aria-hidden="true" />
                    {currentPkg.badge || currentPkg.name}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-ivory/20 bg-black/20 px-3.5 py-1 text-xs font-semibold text-ivory/80">
                    <Clock3 className="size-3.5 text-gold-soft" />
                    {currentPkg.timing}
                  </span>
                </div>

                <h3 className="font-display mt-4 text-3xl font-bold text-ivory sm:text-5xl">
                  {currentPkg.name}: {currentPkg.title}
                </h3>

                <p className="mt-3 max-w-xl text-sm leading-7 text-ivory/80 text-justify">
                  {currentPkg.description}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-3 text-xs font-semibold text-gold-soft">
                  <a
                    href={site.phoneHref}
                    className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-black/20 px-4 py-2 transition hover:bg-gold/20 hover:text-ivory"
                  >
                    <Phone className="size-3.5" />
                    Contact: {site.phoneDisplay}
                  </a>
                </div>
              </div>

              {/* Price Box */}
              <div className="rounded-2xl border border-gold/40 bg-ivory/[0.05] p-7 text-center lg:min-w-[300px]">
                <p className="text-[10px] font-semibold tracking-[0.28em] text-gold-soft uppercase">
                  Package Cost
                </p>
                <p className="font-display text-gold-gradient mt-2 text-4xl leading-none font-bold sm:text-5xl">
                  {currentPkg.price}
                </p>
                <p className="mt-2 text-xs font-semibold text-gold-soft">
                  {currentPkg.priceSub}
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

            {/* Inclusions Area */}
            <div className="p-8 sm:p-12">
              <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h4 className="font-display text-2xl font-bold text-ivory sm:text-3xl">
                    What is Included in {currentPkg.name}
                  </h4>
                  <p className="mt-1 text-xs text-ivory/60">
                    Transparent inclusions without hidden costs.
                  </p>
                </div>
                <span className="rounded-full bg-gold/15 px-4 py-1.5 text-[11px] font-semibold tracking-wide text-gold-soft">
                  {currentPkg.inclusions.length} Core Inclusions
                </span>
              </div>

              {/* Main Inclusions Grid */}
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {currentPkg.inclusions.map((item, index) => (
                  <div
                    key={item}
                    className="group relative flex items-start gap-3.5 rounded-xl border border-gold/20 bg-ivory/[0.04] p-5 transition duration-300 hover:border-gold/50 hover:bg-ivory/[0.08]"
                  >
                    <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-gold/40 bg-gold/15 text-gold-soft font-bold text-xs">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h5 className="text-sm font-bold text-ivory">{item}</h5>
                      <p className="mt-1 text-xs text-ivory/60">
                        {item.includes("Food") && "Delicious full feast for 300 persons"}
                        {item.includes("Purohit") && "Experienced priest & sacred samagri"}
                        {item.includes("Melam") && "Live auspicious South Indian music"}
                        {item.includes("DJ") && "Professional sound & dance music setup"}
                        {item.includes("Hall Rent") && "Fully air-conditioned luxury event hall"}
                        {item.includes("100 Units") && "100 electricity units included free"}
                        {item.includes("200 Units") && "200 electricity units included free for full day"}
                        {item.includes("Channel Music") && "Curated ambient event background music"}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Package C Options & Usage Charges */}
              {currentPkg.options && (
                <div className="mt-8 rounded-2xl border border-gold/30 bg-black/20 p-6">
                  <h5 className="font-display text-lg font-bold text-gold-soft">
                    Package C — Duration Options:
                  </h5>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    {currentPkg.options.map((opt) => (
                      <div
                        key={opt.label}
                        className="rounded-xl border border-gold/20 bg-forest-deep/80 p-4"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-bold text-ivory">
                            {opt.label}
                          </span>
                          <span className="font-display text-2xl font-bold text-gold-soft">
                            {opt.price}
                          </span>
                        </div>
                        {opt.note && (
                          <p className="mt-2 text-xs text-ivory/70">{opt.note}</p>
                        )}
                      </div>
                    ))}
                  </div>

                  {currentPkg.additionalCharges && (
                    <div className="mt-6 border-t border-gold/20 pt-4">
                      <p className="text-xs font-bold uppercase tracking-wider text-gold-soft">
                        Package C Mandatory Usage Charges:
                      </p>
                      <ul className="mt-2 grid gap-2 sm:grid-cols-2 text-xs text-ivory/80">
                        {currentPkg.additionalCharges.map((chg) => (
                          <li key={chg} className="flex items-center gap-2">
                            <Check className="size-3.5 text-gold-soft" />
                            <span>{chg}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              {/* Bottom Inclusions Footer */}
              <div className="mt-10 flex flex-col items-center justify-between gap-5 rounded-2xl border border-gold/20 bg-forest-deep/90 p-6 sm:flex-row">
                <div className="space-y-1">
                  <p className="flex items-center gap-2.5 text-sm text-ivory/90">
                    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-gold/15 text-gold-soft">
                      <Check className="size-4" aria-hidden="true" />
                    </span>
                    <span>
                      {currentPkg.id === "package-c"
                        ? "Hall Rent only option. Bring your own caterers and decorators."
                        : "Includes Hall Rent, Current 100 Units FREE, and Food for 300 Persons."}
                    </span>
                  </p>
                  <p className="text-xs text-gold-soft pl-9">
                    Timing: {currentPkg.timing} · {site.cookingWater}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <Link href="/book" className={goldButtonClass}>
                    <CalendarCheck className="size-4" />
                    Check Availability &amp; Book
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* 4 Packages Comparison Cards */}
        <div className="mt-16">
          <div className="mb-6 text-center">
            <h4 className="font-display text-2xl font-bold text-ivory sm:text-3xl">
              All Packages at a Glance
            </h4>
            <p className="mt-1 text-xs text-ivory/65">
              Compare Package A, Package B, Package A &amp; B, and Package C
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {eventPackages.map((pkg) => (
              <div
                key={pkg.id}
                onClick={() => setSelectedPkg(pkg.id)}
                className={`cursor-pointer rounded-2xl border-2 p-6 transition duration-300 flex flex-col justify-between ${
                  selectedPkg === pkg.id
                    ? "border-gold bg-forest-deep shadow-lux scale-[1.02]"
                    : "border-gold/25 bg-forest-deep/50 hover:border-gold/50 hover:bg-forest-deep/80"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-gold-soft uppercase tracking-wider">
                      {pkg.code}
                    </span>
                    <span className="text-[10px] font-bold text-ivory/60 bg-black/30 rounded-full px-2.5 py-0.5">
                      {pkg.scheduleCode}
                    </span>
                  </div>

                  <h5 className="font-display mt-3 text-xl font-bold text-ivory">
                    {pkg.title}
                  </h5>

                  <p className="mt-2 text-xs text-ivory/70 line-clamp-2">
                    {pkg.description}
                  </p>

                  <div className="my-4 border-t border-gold/15 pt-4">
                    <p className="font-display text-3xl font-bold text-gold-soft">
                      {pkg.price}
                    </p>
                    <p className="text-[11px] font-semibold text-ivory/60">
                      {pkg.priceSub}
                    </p>
                  </div>

                  <ul className="space-y-2 text-xs text-ivory/80">
                    {pkg.inclusions.slice(0, 4).map((inc) => (
                      <li key={inc} className="flex items-start gap-2">
                        <Check className="size-3.5 text-gold-soft shrink-0 mt-0.5" />
                        <span className="line-clamp-1">{inc}</span>
                      </li>
                    ))}
                    {pkg.inclusions.length > 4 && (
                      <li className="text-[11px] font-semibold text-gold-soft pl-5">
                        + {pkg.inclusions.length - 4} more inclusions
                      </li>
                    )}
                  </ul>
                </div>

                <div className="mt-6 border-t border-gold/15 pt-4">
                  <span className="block text-center text-xs font-bold text-gold-soft hover:underline">
                    {selectedPkg === pkg.id ? "✓ Currently Viewing" : "Click to View Details →"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
