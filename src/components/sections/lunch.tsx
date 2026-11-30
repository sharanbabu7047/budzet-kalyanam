"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Check,
  ChevronDown,
  Coffee,
  Droplets,
  Flame,
  Leaf,
  Phone,
  Plus,
  Sparkles,
  Sun,
  UtensilsCrossed,
} from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  addOns,
  breakfastMenu,
  breakfastVarieties,
  dinnerMenu,
  lunchMenu,
  northIndianMenu,
  site,
} from "@/lib/site-data";
import { containerClass, goldButtonClass } from "@/lib/ui";

type MenuTab = "breakfast" | "lunch" | "dinner" | "north-indian" | "addons";

export function Lunch() {
  const [activeTab, setActiveTab] = useState<MenuTab>("breakfast");
  const [expandedVariety, setExpandedVariety] = useState<string | null>("all");

  return (
    <section id="lunch" className="bg-cream relative overflow-hidden py-24 sm:py-32">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 90% 10%, rgba(195,154,62,0.18), transparent 35%)",
        }}
        aria-hidden="true"
      />
      <div className={`${containerClass} relative`}>
        <Reveal>
          <SectionHeading
            eyebrow="Traditional Catering &amp; Menus"
            title={
              <>
                Authentic South Indian
                <span className="text-gold-deep"> Traditional Feast</span>
              </>
            }
            description="Prepared fresh with traditional devotion. The ₹1,00,000 package includes your choice of Breakfast OR Lunch for 300 Members served traditionally on fresh banana leaves."
          />
        </Reveal>

        {/* RO Water & Hygiene Assurance Banner */}
        <Reveal delay={60}>
          <div className="mt-8 mx-auto max-w-4xl rounded-2xl border-2 border-gold/40 bg-forest p-4 sm:p-5 text-ivory shadow-lux flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gold/20 text-gold-soft border border-gold/40">
                <Droplets className="size-6 text-gold-soft" />
              </span>
              <div>
                <p className="font-display text-lg font-bold text-gold-soft">
                  {site.cookingWater}
                </p>
                <p className="text-xs text-ivory/80">
                  Hygienic traditional preparation with purified RO water · Packaged Water Bottle served for every guest.
                </p>
              </div>
            </div>
            <div className="shrink-0 flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-black/20 px-3.5 py-1.5 text-xs font-semibold text-gold-soft">
                <Leaf className="size-3.5 text-gold-soft" />
                300 Banana Leaves Included
              </span>
            </div>
          </div>
        </Reveal>

        {/* Menu Navigation Tabs */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={() => setActiveTab("breakfast")}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition ${
              activeTab === "breakfast"
                ? "bg-forest text-gold-soft shadow-md border border-gold/40"
                : "bg-ivory text-forest hover:bg-white border border-gold/20"
            }`}
          >
            <Coffee className="size-3.5" />
            Breakfast Menu &amp; Varieties (10 Items)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("lunch")}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition ${
              activeTab === "lunch"
                ? "bg-forest text-gold-soft shadow-md border border-gold/40"
                : "bg-ivory text-forest hover:bg-white border border-gold/20"
            }`}
          >
            <Sun className="size-3.5" />
            Lunch Menu (14 Items)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("dinner")}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition ${
              activeTab === "dinner"
                ? "bg-forest text-gold-soft shadow-md border border-gold/40"
                : "bg-ivory text-forest hover:bg-white border border-gold/20"
            }`}
          >
            <UtensilsCrossed className="size-3.5" />
            Dinner Menu (13 Items)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("north-indian")}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition ${
              activeTab === "north-indian"
                ? "bg-forest text-gold-soft shadow-md border border-gold/40"
                : "bg-ivory text-forest hover:bg-white border border-gold/20"
            }`}
          >
            <Sparkles className="size-3.5" />
            North Indian Menu (13 Items)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("addons")}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition ${
              activeTab === "addons"
                ? "bg-maroon-deep text-gold-soft shadow-md border border-gold/50"
                : "bg-ivory text-maroon hover:bg-white border border-gold/20"
            }`}
          >
            <Plus className="size-3.5" />
            ADD-ONS
          </button>
        </div>

        {/* 1. BREAKFAST MENU TAB */}
        {activeTab === "breakfast" && (
          <div className="mt-10">
            <Reveal delay={80}>
              <div className="overflow-hidden rounded-[2rem] border border-gold/30 bg-ivory shadow-lux p-6 sm:p-10">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-gold/20 pb-6">
                  <div>
                    <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-cream px-3.5 py-1 text-[11px] font-semibold tracking-wider text-gold-deep uppercase">
                      <Coffee className="size-3.5" />
                      Morning Auspicious Tiffin
                    </span>
                    <h3 className="font-display mt-2 text-3xl font-semibold text-forest sm:text-4xl">
                      Breakfast Menu
                    </h3>
                    <p className="mt-1 text-xs text-muted">
                      Complete 10-item breakfast menu for 300 members (Package choice) · Contact: {site.phoneDisplay}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-gold/30 bg-forest p-4 text-ivory text-right">
                    <p className="text-[10px] uppercase tracking-wider text-gold-soft">Inquiry Contact</p>
                    <a href={site.phoneHref} className="font-display text-xl font-bold text-ivory hover:text-gold-soft">
                      {site.phoneDisplay}
                    </a>
                  </div>
                </div>

                {/* 10 Breakfast Menu Items in Exact Order */}
                <div className="mt-8">
                  <h4 className="text-xs font-bold tracking-wider text-gold-deep uppercase mb-4">
                    Breakfast Menu Items (Exact Order):
                  </h4>
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {breakfastMenu.map((item, index) => (
                      <div
                        key={item.name}
                        className="group flex items-center gap-3.5 rounded-xl border border-gold/25 bg-cream/40 p-4 transition duration-300 hover:border-gold hover:bg-white hover:shadow-md"
                      >
                        <span className="grid size-9 shrink-0 place-items-center rounded-full border border-gold/30 bg-white font-display text-xs font-bold text-gold-deep">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-forest">{item.name}</p>
                          <p className="mt-0.5 truncate text-[11px] text-muted">{item.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Breakfast Menu – Food Varieties (Structured as requested) */}
                <div className="mt-12 rounded-2xl border-2 border-gold/35 bg-white p-6 sm:p-8 shadow-sm">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gold/20 pb-4">
                    <div>
                      <h4 className="font-display text-2xl font-bold text-forest">
                        Breakfast Menu – Food Varieties
                      </h4>
                      <p className="mt-1 text-xs text-muted">
                        Select your preferred style from these organized options (Poori, Dosa, Uthappam)
                      </p>
                    </div>
                    <span className="rounded-full bg-gold/15 px-3 py-1 text-[11px] font-semibold text-gold-deep">
                      Choice of Varieties (or)
                    </span>
                  </div>

                  <div className="mt-6 space-y-6">
                    {/* Poori Card */}
                    <div className="rounded-xl border border-gold/30 bg-cream/60 p-5">
                      <div className="flex items-center justify-between">
                        <span className="font-display text-xl font-bold text-forest flex items-center gap-2">
                          <Flame className="size-4 text-gold-deep" />
                          Poori:
                        </span>
                        <span className="text-[11px] font-semibold text-gold-deep uppercase tracking-wider">
                          3 Varieties Available
                        </span>
                      </div>
                      <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
                        {breakfastVarieties.poori.options.map((option) => (
                          <div
                            key={option}
                            className="flex items-center gap-2 rounded-lg bg-white border border-gold/20 p-3"
                          >
                            <span className="size-2 rounded-full bg-gold-deep" />
                            <span className="text-xs font-bold text-forest">{option}</span>
                          </div>
                        ))}
                      </div>
                      <p className="mt-2.5 text-[11px] text-muted">
                        Varieties: Poori + Masala / Poori + Channa / Poori + Kurma
                      </p>
                    </div>

                    <div className="text-center">
                      <span className="inline-block rounded-full bg-forest text-gold-soft px-3 py-1 font-mono text-xs font-bold">
                        (or)
                      </span>
                    </div>

                    {/* Dosa Card */}
                    <div className="rounded-xl border border-gold/30 bg-cream/60 p-5">
                      <div className="flex items-center justify-between">
                        <span className="font-display text-xl font-bold text-forest flex items-center gap-2">
                          <Flame className="size-4 text-gold-deep" />
                          Dosa:
                        </span>
                        <span className="text-[11px] font-semibold text-gold-deep uppercase tracking-wider">
                          4 Varieties Available
                        </span>
                      </div>
                      <div className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                        {breakfastVarieties.dosa.options.map((option) => (
                          <div
                            key={option}
                            className="flex items-center gap-2 rounded-lg bg-white border border-gold/20 p-3"
                          >
                            <span className="size-2 rounded-full bg-gold-deep" />
                            <span className="text-xs font-bold text-forest">{option}</span>
                          </div>
                        ))}
                      </div>
                      <p className="mt-2.5 text-[11px] text-muted">
                        Varieties: Plain Dosa / Masala Dosa / Podi Dosa / Onion Dosa
                      </p>
                    </div>

                    <div className="text-center">
                      <span className="inline-block rounded-full bg-forest text-gold-soft px-3 py-1 font-mono text-xs font-bold">
                        (or)
                      </span>
                    </div>

                    {/* Uthappam Card */}
                    <div className="rounded-xl border border-gold/30 bg-cream/60 p-5">
                      <div className="flex items-center justify-between">
                        <span className="font-display text-xl font-bold text-forest flex items-center gap-2">
                          <Flame className="size-4 text-gold-deep" />
                          Uthappam:
                        </span>
                        <span className="text-[11px] font-semibold text-gold-deep uppercase tracking-wider">
                          3 Varieties Available
                        </span>
                      </div>
                      <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
                        {breakfastVarieties.uthappam.options.map((option) => (
                          <div
                            key={option}
                            className="flex items-center gap-2 rounded-lg bg-white border border-gold/20 p-3"
                          >
                            <span className="size-2 rounded-full bg-gold-deep" />
                            <span className="text-xs font-bold text-forest">{option}</span>
                          </div>
                        ))}
                      </div>
                      <p className="mt-2.5 text-[11px] text-muted">
                        Varieties: Onion Uthappam / Tomato Uthappam / Peas Uthappam
                      </p>
                    </div>

                    {/* Accompaniments */}
                    <div className="rounded-xl border border-gold/40 bg-forest p-5 text-ivory">
                      <h5 className="font-display text-lg font-bold text-gold-soft">
                        Accompaniments Included:
                      </h5>
                      <div className="mt-3 grid gap-3 sm:grid-cols-3">
                        {breakfastVarieties.accompaniments.map((acc) => (
                          <div
                            key={acc}
                            className="flex items-center gap-2 rounded-lg bg-forest-deep/80 border border-gold/30 px-3.5 py-2.5"
                          >
                            <Check className="size-4 text-gold-soft shrink-0" />
                            <span className="text-xs font-semibold text-ivory">{acc}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        )}

        {/* 2. LUNCH MENU TAB */}
        {activeTab === "lunch" && (
          <div className="mt-10">
            <Reveal delay={80}>
              <div className="overflow-hidden rounded-[2rem] border border-gold/30 bg-ivory shadow-lux">
                <div className="relative aspect-[16/9] w-full bg-forest-deep sm:aspect-[21/9]">
                  <Image
                    src="/images/traditional-lunch-spread.jpg"
                    alt="Traditional South Indian Meals on Banana Leaf with Vadai and Payasam"
                    fill
                    priority
                    sizes="(max-width: 1280px) 100vw, 1200px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />

                  {/* Top floating pill */}
                  <div className="absolute top-4 left-4 sm:top-6 sm:left-6 flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-forest-deep/85 px-4 py-1.5 text-[11px] font-semibold tracking-wider text-gold-soft uppercase backdrop-blur-md">
                      <Leaf className="size-3.5 text-gold" aria-hidden="true" />
                      Authentic Banana Leaf Lunch Feast
                    </span>
                    <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-forest-deep/85 px-3.5 py-1.5 text-[11px] font-semibold text-ivory backdrop-blur-md">
                      <Droplets className="size-3.5 text-gold-soft" />
                      {site.cookingWater}
                    </span>
                  </div>

                  {/* Bottom bar inside image */}
                  <div className="absolute right-4 bottom-4 left-4 flex flex-wrap items-center justify-between gap-3 sm:right-6 sm:bottom-6 sm:left-6">
                    <div className="inline-flex items-center gap-2.5 rounded-full border border-gold/50 bg-forest-deep/90 px-4 py-2 text-xs font-semibold text-ivory shadow-lg backdrop-blur-md">
                      <Check className="size-4 text-gold-soft" aria-hidden="true" />
                      Package Option: Lunch for {site.guestCount} Members Included
                    </div>
                    <a
                      href={site.phoneHref}
                      className="inline-flex items-center gap-2 rounded-full bg-gold px-4 py-1.5 text-xs font-bold text-forest-deep shadow-md hover:bg-gold-soft"
                    >
                      <Phone className="size-3.5" />
                      Contact: {site.phoneDisplay}
                    </a>
                  </div>
                </div>

                {/* Sub-banner caption */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-gold/20 bg-forest-deep px-6 py-4 text-ivory sm:px-8">
                  <p className="text-xs leading-relaxed text-ivory/85 text-justify sm:text-sm">
                    Traditional lunch served on fresh banana leaves — complete with vadai, payasam, steamed rice, kuthu, poriyal, sambar, rasam, vatha kolambu, buttermilk, pickle, salt, appadam, packaged Water Bottle, and 300 banana leaves.
                  </p>
                  <span className="shrink-0 text-xs font-semibold text-gold-soft">
                    ₹1,00,000 Package Inclusive Choice
                  </span>
                </div>
              </div>
            </Reveal>

            {/* Lunch Items Grid */}
            <div className="mt-10">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-forest sm:text-3xl">
                    Lunch Menu — In Exact Serving Order
                  </h3>
                  <p className="mt-1 text-xs text-muted">
                    Authentic banana-leaf service · Contact: {site.phoneDisplay}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="rounded-full border border-gold/30 bg-ivory px-3.5 py-1 text-[11px] font-semibold tracking-[0.2em] text-gold-deep uppercase">
                    {lunchMenu.length} items
                  </span>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {lunchMenu.map((item, index) => (
                  <div
                    key={item.name}
                    className="group flex items-center gap-3.5 rounded-xl border border-gold/25 bg-ivory p-4 transition duration-300 hover:border-gold hover:bg-white hover:shadow-md"
                  >
                    <span className="grid size-9 shrink-0 place-items-center rounded-full border border-gold/30 bg-cream font-display text-xs font-bold text-gold-deep">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-forest">{item.name}</p>
                      <p className="mt-0.5 truncate text-[11px] text-muted">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 3. DINNER MENU TAB */}
        {activeTab === "dinner" && (
          <div className="mt-10">
            <Reveal delay={80}>
              <div className="overflow-hidden rounded-[2rem] border border-gold/30 bg-ivory shadow-lux p-6 sm:p-10">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-gold/20 pb-6">
                  <div>
                    <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-cream px-3.5 py-1 text-[11px] font-semibold tracking-wider text-gold-deep uppercase">
                      <UtensilsCrossed className="size-3.5" />
                      Evening Reception &amp; Dinner
                    </span>
                    <h3 className="font-display mt-2 text-3xl font-semibold text-forest sm:text-4xl">
                      Dinner Menu
                    </h3>
                    <p className="mt-1 text-xs text-muted">
                      Complete 13-item dinner feast · Contact: {site.phoneDisplay}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-gold/30 bg-forest p-4 text-ivory text-right">
                    <p className="text-[10px] uppercase tracking-wider text-gold-soft">Inquiry Contact</p>
                    <a href={site.phoneHref} className="font-display text-xl font-bold text-ivory hover:text-gold-soft">
                      {site.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="mt-8">
                  <h4 className="text-xs font-bold tracking-wider text-gold-deep uppercase mb-4">
                    Dinner Menu Items (Exact Order):
                  </h4>
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {dinnerMenu.map((item, index) => (
                      <div
                        key={item.name}
                        className="group flex items-center gap-3.5 rounded-xl border border-gold/25 bg-white p-4 transition duration-300 hover:border-gold hover:shadow-md"
                      >
                        <span className="grid size-9 shrink-0 place-items-center rounded-full border border-gold/30 bg-cream font-display text-xs font-bold text-gold-deep">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-forest">{item.name}</p>
                          <p className="mt-0.5 truncate text-[11px] text-muted">{item.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        )}

        {/* 4. NORTH INDIAN MENU TAB */}
        {activeTab === "north-indian" && (
          <div className="mt-10">
            <Reveal delay={80}>
              <div className="overflow-hidden rounded-[2rem] border border-gold/30 bg-ivory shadow-lux p-6 sm:p-10">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-gold/20 pb-6">
                  <div>
                    <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-cream px-3.5 py-1 text-[11px] font-semibold tracking-wider text-gold-deep uppercase">
                      <Sparkles className="size-3.5" />
                      Special North Indian Feast
                    </span>
                    <h3 className="font-display mt-2 text-3xl font-semibold text-forest sm:text-4xl">
                      North Indian Menu
                    </h3>
                    <p className="mt-1 text-xs text-muted">
                      Complete 13-item authentic North Indian feast for 300 persons · Contact: {site.phoneDisplay}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-gold/30 bg-forest p-4 text-ivory text-right">
                    <p className="text-[10px] uppercase tracking-wider text-gold-soft">Inquiry Contact</p>
                    <a href={site.phoneHref} className="font-display text-xl font-bold text-ivory hover:text-gold-soft">
                      {site.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="mt-8">
                  <h4 className="text-xs font-bold tracking-wider text-gold-deep uppercase mb-4">
                    North Indian Menu Items:
                  </h4>
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {northIndianMenu.map((item, index) => (
                      <div
                        key={item.name}
                        className="group flex items-center gap-3.5 rounded-xl border border-gold/25 bg-white p-4 transition duration-300 hover:border-gold hover:shadow-md"
                      >
                        <span className="grid size-9 shrink-0 place-items-center rounded-full border border-gold/30 bg-cream font-display text-xs font-bold text-gold-deep">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-forest">{item.name}</p>
                          <p className="mt-0.5 truncate text-[11px] text-muted">{item.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        )}

        {/* 5. ADD-ONS TAB (Renamed from Toppings) */}
        {activeTab === "addons" && (
          <div className="mt-10">
            <Reveal delay={80}>
              <div className="overflow-hidden rounded-[2rem] border-2 border-gold/40 bg-ivory shadow-lux p-6 sm:p-10">
                <div className="border-b border-gold/20 pb-6">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/15 px-3.5 py-1 text-[11px] font-bold tracking-wider text-gold-deep uppercase">
                      <Plus className="size-3.5" />
                      Menu Enhancements
                    </span>
                    <span className="inline-flex items-center rounded-full border border-forest/30 bg-forest/10 px-3 py-1 text-[11px] font-bold text-forest uppercase tracking-wider">
                      GST Applicable for all ADD-ON Services
                    </span>
                  </div>
                  <h3 className="font-display mt-2 text-3xl font-bold text-forest sm:text-4xl">
                    ADD-ONS
                  </h3>
                  <p className="mt-1 text-xs text-muted max-w-xl">
                    Upgrade and complement your event menu with these delicious add-on options. Simple, transparent per-person pricing. GST (18%) is applicable for all ADD-ON services.
                  </p>
                </div>

                <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {addOns.map((item) => (
                    <div
                      key={item.title}
                      className="group flex flex-col justify-between rounded-2xl border-2 border-gold/30 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-lux"
                    >
                      <div>
                        <div className="flex items-start justify-between border-b border-gold/15 pb-4 gap-2">
                          {item.intimatedLater ? (
                            <div>
                              <span className="inline-block rounded-lg bg-gold/20 px-3 py-1.5 text-xs font-bold text-forest border border-gold/40">
                                {item.price}
                              </span>
                              <p className="mt-1 text-[11px] font-medium text-muted">
                                Pricing to be confirmed
                              </p>
                            </div>
                          ) : (
                            <div>
                              <span className="font-display text-3xl font-bold text-gold-deep">
                                {item.price}
                              </span>
                              <span className="ml-2 text-[11px] font-bold text-muted uppercase">
                                + 18% GST
                              </span>
                            </div>
                          )}
                          {item.unit && (
                            <span className="rounded-full bg-cream px-3 py-1 text-[11px] font-bold text-forest uppercase tracking-wider shrink-0">
                              {item.unit}
                            </span>
                          )}
                        </div>
                        <h4 className="font-display mt-5 text-xl font-bold text-forest">
                          {item.title}
                        </h4>
                        <p className="mt-2 text-xs leading-5 text-muted text-justify">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 rounded-xl border border-gold/30 bg-cream/70 p-4 text-xs text-muted flex items-center justify-between flex-wrap gap-3">
                  <p className="font-medium text-forest">
                    <strong>Note:</strong> GST (18%) is applicable for all ADD-ON services. Diesel and Generator prices will be intimated later based on specific event requirements. Add-ons can be selected and combined with any Breakfast, Lunch or Dinner catering.
                  </p>
                  <a href={site.phoneHref} className="font-semibold text-gold-deep hover:underline">
                    Inquire at {site.phoneDisplay}
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        )}

        {/* Bottom Menu Information Box */}
        <div className="mt-12 rounded-3xl border border-gold/30 bg-forest p-7 sm:p-9 text-ivory shadow-lux">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-gold-soft">
                <Sparkles className="size-4" aria-hidden="true" />
                <span className="text-[11px] font-semibold tracking-wider uppercase">
                  Transparent Inclusions
                </span>
              </div>
              <h4 className="font-display mt-2 text-2xl font-bold sm:text-3xl text-ivory">
                Breakfast OR Lunch for 300 Members Included
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-ivory/80 max-w-2xl text-justify">
                Our ₹1,00,000 package includes your choice of full Breakfast OR Lunch for 300 Members. {site.cookingWater} Packaged Water Bottles are provided, and meals are served on 300 fresh banana leaves.
              </p>
            </div>
            <div className="shrink-0 flex flex-wrap items-center gap-3">
              <a href={site.phoneHref} className={goldButtonClass}>
                <Phone className="size-4" />
                Call {site.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
