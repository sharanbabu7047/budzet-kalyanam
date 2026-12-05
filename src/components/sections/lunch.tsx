 "use client";

import { useState } from "react";
import Image from "next/image";
import {
  Check,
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

type MenuTab = "breakfast" | "lunch" | "dinner" | "northindian" | "addons";

export function Lunch() {
  const [activeTab, setActiveTab] = useState<MenuTab>("breakfast");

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
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition ${activeTab === "breakfast"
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
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition ${activeTab === "lunch"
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
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition ${activeTab === "dinner"
              ? "bg-forest text-gold-soft shadow-md border border-gold/40"
              : "bg-ivory text-forest hover:bg-white border border-gold/20"
              }`}
          >
            <UtensilsCrossed className="size-3.5" />
            Dinner Menu (13 Items)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("northindian")}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition ${activeTab === "northindian"
              ? "bg-forest text-gold-soft shadow-md border border-gold/40"
              : "bg-ivory text-forest hover:bg-white border border-gold/20"
              }`}
          >
            <Flame className="size-3.5" />
            North Indian Menu (13 Items)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("addons")}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition ${activeTab === "addons"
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

                {/* Compact Featured Photo & Overview Spotlight Card */}
                <div className="mt-8 rounded-2xl border border-gold/25 bg-white p-5 sm:p-6 shadow-sm">
                  <div className="grid gap-6 lg:grid-cols-[440px_1fr] lg:items-center">
                    {/* Compact Image Card showing the full, uncropped 1024x576 banana leaf breakfast spread */}
                    <div className="relative mx-auto w-full max-w-lg lg:max-w-none overflow-hidden rounded-xl border border-gold/30 bg-forest-deep shadow-md">
                      <div className="relative aspect-[16/9] w-full bg-forest-deep">
                        <Image
                          src="/images/traditional-breakfast-spread-v2.jpg"
                          alt="Traditional South Indian Breakfast Feast on Banana Leaf with Idli, Vada, Pongal, Poori, Dosa and Filter Coffee"
                          fill
                          priority
                          sizes="(max-width: 1024px) 100vw, 440px"
                          className="object-contain"
                        />
                      </div>
                      <div className="border-t border-gold/20 bg-forest-deep px-3.5 py-2 flex items-center justify-between text-ivory">
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-gold-soft">
                          <Coffee className="size-3.5 text-gold" />
                          Full Banana Leaf Breakfast Spread
                        </span>
                        <span className="text-[10px] text-ivory/70 font-medium">
                          10 Items &amp; Varieties
                        </span>
                      </div>
                    </div>

                    {/* Overview & Key Highlights */}
                    <div className="space-y-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-full bg-gold/15 px-3 py-0.5 text-[10px] font-bold tracking-wide text-forest uppercase">
                            ₹1,00,000 Package Option
                          </span>
                          <span className="rounded-full bg-cream px-3 py-0.5 text-[10px] font-medium text-muted">
                            {site.cookingWater}
                          </span>
                        </div>
                        <h4 className="font-display mt-2 text-xl font-bold text-forest sm:text-2xl">
                          Traditional Morning Auspicious Tiffin
                        </h4>
                        <p className="mt-2 text-xs leading-6 text-muted text-justify">
                          Served hot and fresh on 300 clean banana leaves. Featuring rich Kesari sweet, crisp golden Medu Vada, soft steamed Idlis, aromatic Ghee Ven Pongal, fluffy Pooris with potato masala, crispy Dosas, hot Uthappams, traditional Sambar, three varieties of Chutneys, authentic South Indian Filter Coffee, and packaged drinking water bottles.
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-xs sm:grid-cols-4">
                        <div className="rounded-lg border border-gold/20 bg-cream/50 p-2.5">
                          <span className="text-[10px] font-semibold text-gold-deep uppercase">Catered For</span>
                          <p className="font-sans font-bold text-forest">300 Members</p>
                        </div>
                        <div className="rounded-lg border border-gold/20 bg-cream/50 p-2.5">
                          <span className="text-[10px] font-semibold text-gold-deep uppercase">Menu Items</span>
                          <p className="font-sans font-bold text-forest">10 Items</p>
                        </div>
                        <div className="rounded-lg border border-gold/20 bg-cream/50 p-2.5">
                          <span className="text-[10px] font-semibold text-gold-deep uppercase">Varieties</span>
                          <p className="font-sans font-bold text-forest">Poori/Dosa/Uthappam</p>
                        </div>
                        <div className="rounded-lg border border-gold/20 bg-cream/50 p-2.5">
                          <span className="text-[10px] font-semibold text-gold-deep uppercase">Beverage</span>
                          <p className="font-sans font-bold text-forest">Filter Coffee &amp; Tea</p>
                        </div>
                      </div>
                    </div>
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
              <div className="overflow-hidden rounded-[2rem] border border-gold/30 bg-ivory shadow-lux p-6 sm:p-10">
                {/* Header matching Breakfast & Dinner */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-gold/20 pb-6">
                  <div>
                    <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-cream px-3.5 py-1 text-[11px] font-semibold tracking-wider text-gold-deep uppercase">
                      <Leaf className="size-3.5" />
                      Authentic Banana Leaf Lunch Feast
                    </span>
                    <h3 className="font-display mt-2 text-3xl font-semibold text-forest sm:text-4xl">
                      Lunch Menu
                    </h3>
                    <p className="mt-1 text-xs text-muted">
                      Complete 14-item traditional feast for 300 members (Package choice) · Contact: {site.phoneDisplay}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-gold/30 bg-forest p-4 text-ivory text-right">
                    <p className="text-[10px] uppercase tracking-wider text-gold-soft">Inquiry Contact</p>
                    <a href={site.phoneHref} className="font-display text-xl font-bold text-ivory hover:text-gold-soft">
                      {site.phoneDisplay}
                    </a>
                  </div>
                </div>

                {/* Compact Featured Photo & Overview Spotlight Card */}
                <div className="mt-8 rounded-2xl border border-gold/25 bg-white p-5 sm:p-6 shadow-sm">
                  <div className="grid gap-6 lg:grid-cols-[440px_1fr] lg:items-center">
                    {/* Compact Image Card showing the full, uncropped 1024x571 banana leaf spread */}
                    <div className="relative mx-auto w-full max-w-lg lg:max-w-none overflow-hidden rounded-xl border border-gold/30 bg-forest-deep shadow-md">
                      <div className="relative aspect-[1024/571] w-full bg-forest-deep">
                        <Image
                          src="/images/traditional-lunch-spread-v2.jpg"
                          alt="Traditional South Indian Meals on Banana Leaf with Vadai and Payasam"
                          fill
                          priority
                          sizes="(max-width: 1024px) 100vw, 440px"
                          className="object-contain"
                        />
                      </div>
                      <div className="border-t border-gold/20 bg-forest-deep px-3.5 py-2 flex items-center justify-between text-ivory">
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-gold-soft">
                          <Leaf className="size-3.5 text-gold" />
                          Full Banana Leaf Spread
                        </span>
                        <span className="text-[10px] text-ivory/70 font-medium">
                          14 Items Included
                        </span>
                      </div>
                    </div>

                    {/* Overview & Key Highlights */}
                    <div className="space-y-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-full bg-gold/15 px-3 py-0.5 text-[10px] font-bold tracking-wide text-forest uppercase">
                            ₹1,00,000 Package Option
                          </span>
                          <span className="rounded-full bg-cream px-3 py-0.5 text-[10px] font-medium text-muted">
                            {site.cookingWater}
                          </span>
                        </div>
                        <h4 className="font-display mt-2 text-xl font-bold text-forest sm:text-2xl">
                          Traditional South Indian Banana Leaf Meals
                        </h4>
                        <p className="mt-2 text-xs leading-6 text-muted text-justify">
                          Served hot and fresh on 300 clean banana leaves in authentic South Indian wedding tradition. Complete with Vada, Payasam, Steamed Rice, Kuthu, Poriyal, Sambar, Rasam, Vatha Kolambu, Butter Milk, Pickle, Salt, Appadam, packaged Water Bottles, and 300 Banana Leaves.
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-xs sm:grid-cols-4">
                        <div className="rounded-lg border border-gold/20 bg-cream/50 p-2.5">
                          <span className="text-[10px] font-semibold text-gold-deep uppercase">Catered For</span>
                          <p className="font-sans font-bold text-forest">300 Members</p>
                        </div>
                        <div className="rounded-lg border border-gold/20 bg-cream/50 p-2.5">
                          <span className="text-[10px] font-semibold text-gold-deep uppercase">Menu Items</span>
                          <p className="font-sans font-bold text-forest">14 Items</p>
                        </div>
                        <div className="rounded-lg border border-gold/20 bg-cream/50 p-2.5">
                          <span className="text-[10px] font-semibold text-gold-deep uppercase">Cooking</span>
                          <p className="font-sans font-bold text-forest">RO Water</p>
                        </div>
                        <div className="rounded-lg border border-gold/20 bg-cream/50 p-2.5">
                          <span className="text-[10px] font-semibold text-gold-deep uppercase">Dining</span>
                          <p className="font-sans font-bold text-forest">Banana Leaves</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 14 Lunch Items Grid */}
                <div className="mt-8">
                  <div className="mb-4 flex items-center justify-between">
                    <h4 className="text-xs font-bold tracking-wider text-gold-deep uppercase">
                      Lunch Menu Items (Exact Serving Order):
                    </h4>
                    <span className="rounded-full border border-gold/30 bg-cream px-3 py-0.5 text-[10px] font-semibold text-gold-deep uppercase">
                      {lunchMenu.length} items
                    </span>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {lunchMenu.map((item, index) => (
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

                {/* Compact Featured Photo & Overview Spotlight Card */}
                <div className="mt-8 rounded-2xl border border-gold/25 bg-white p-5 sm:p-6 shadow-sm">
                  <div className="grid gap-6 lg:grid-cols-[440px_1fr] lg:items-center">
                    {/* Compact Image Card showing the full, uncropped 1024x576 banana leaf dinner spread */}
                    <div className="relative mx-auto w-full max-w-lg lg:max-w-none overflow-hidden rounded-xl border border-gold/30 bg-forest-deep shadow-md">
                      <div className="relative aspect-[16/9] w-full bg-forest-deep">
                        <Image
                          src="/images/traditional-dinner-spread-v2.jpg"
                          alt="Traditional South Indian Dinner Feast on Banana Leaf with Gulab Jamun, Cutlet, Sambar Sadam, Curd Rice and Accompaniments"
                          fill
                          priority
                          sizes="(max-width: 1024px) 100vw, 440px"
                          className="object-contain"
                        />
                      </div>
                      <div className="border-t border-gold/20 bg-forest-deep px-3.5 py-2 flex items-center justify-between text-ivory">
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-gold-soft">
                          <UtensilsCrossed className="size-3.5 text-gold" />
                          Full Banana Leaf Dinner Spread
                        </span>
                        <span className="text-[10px] text-ivory/70 font-medium">
                          13 Items Included
                        </span>
                      </div>
                    </div>

                    {/* Overview & Key Highlights */}
                    <div className="space-y-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-full bg-gold/15 px-3 py-0.5 text-[10px] font-bold tracking-wide text-forest uppercase">
                            Package 2 Included (2 PM – 10 PM)
                          </span>
                          <span className="rounded-full bg-cream px-3 py-0.5 text-[10px] font-medium text-muted">
                            {site.cookingWater}
                          </span>
                        </div>
                        <h4 className="font-display mt-2 text-xl font-bold text-forest sm:text-2xl">
                          Grand Evening Reception Dinner Feast
                        </h4>
                        <p className="mt-2 text-xs leading-6 text-muted text-justify">
                          A grand celebratory dinner feast prepared with pure RO water for 300 guests. Complete with melt-in-the-mouth Gulab Jamun, hot Cutlet/Vada/Pakoda snacks, wholesome Kootu, fresh Poriyal, flavorful Sambar Sadam / Kadamba Sadam, steamed White Rice, aromatic Rasam, Vatha Kuzhambu, soothing tempered Curd Rice, crisp Chips/Appadam, spicy Pickle, and packaged water bottles.
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-xs sm:grid-cols-4">
                        <div className="rounded-lg border border-gold/20 bg-cream/50 p-2.5">
                          <span className="text-[10px] font-semibold text-gold-deep uppercase">Catered For</span>
                          <p className="font-sans font-bold text-forest">300 Members</p>
                        </div>
                        <div className="rounded-lg border border-gold/20 bg-cream/50 p-2.5">
                          <span className="text-[10px] font-semibold text-gold-deep uppercase">Menu Items</span>
                          <p className="font-sans font-bold text-forest">13 Items</p>
                        </div>
                        <div className="rounded-lg border border-gold/20 bg-cream/50 p-2.5">
                          <span className="text-[10px] font-semibold text-gold-deep uppercase">Timing Slot</span>
                          <p className="font-sans font-bold text-forest">2:00 PM – 10:00 PM</p>
                        </div>
                        <div className="rounded-lg border border-gold/20 bg-cream/50 p-2.5">
                          <span className="text-[10px] font-semibold text-gold-deep uppercase">Package</span>
                          <p className="font-sans font-bold text-forest">Package 2 Included</p>
                        </div>
                      </div>
                    </div>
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
        {activeTab === "northindian" && (
          <div className="mt-10">
            <Reveal delay={80}>
              <div className="overflow-hidden rounded-[2rem] border border-gold/30 bg-ivory shadow-lux p-6 sm:p-10">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-gold/20 pb-6">
                  <div>
                    <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-cream px-3.5 py-1 text-[11px] font-semibold tracking-wider text-gold-deep uppercase">
                      <Flame className="size-3.5" />
                      Authentic North Indian Celebrations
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

                {/* Overview Spotlight Card */}
                <div className="mt-8 rounded-2xl border border-gold/25 bg-white p-5 sm:p-6 shadow-sm">
                  <div className="space-y-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-gold/15 px-3 py-0.5 text-[10px] font-bold tracking-wide text-forest uppercase">
                          Authentic Specialty Menu
                        </span>
                        <span className="rounded-full bg-cream px-3 py-0.5 text-[10px] font-medium text-muted">
                          {site.cookingWater}
                        </span>
                      </div>
                      <h4 className="font-display mt-2 text-xl font-bold text-forest sm:text-2xl">
                        Lavish North Indian Celebratory Feast
                      </h4>
                      <p className="mt-2 text-xs leading-6 text-muted text-justify">
                        Delight your guests with a rich, authentic North Indian spread prepared fresh using purified RO water. Featuring comforting Cream of Tomato Soup or Badam Milk, tandoori Paneer Tikka or crispy Hara Bhara Kabab, warm Gulab Jamun or sweet Rasgulla, freshly baked Butter Naan, Tandoori Roti, Kulcha &amp; fluffy Pooris, royal Paneer Butter Masala, slow-simmered Dal Makhani or Dal Tadka, fragrant Jeera Rice / Veg Dum Pulao, seasonal Veg Subzi, chilled Boondi / Veg Raita, fresh Green Salad, Roasted Papad, North Indian Pickle, packaged drinking water bottles, and complete hygienic dining setup for 300 guests.
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-xs sm:grid-cols-4">
                      <div className="rounded-lg border border-gold/20 bg-cream/50 p-2.5">
                        <span className="text-[10px] font-semibold text-gold-deep uppercase">Catered For</span>
                        <p className="font-sans font-bold text-forest">300 Members</p>
                      </div>
                      <div className="rounded-lg border border-gold/20 bg-cream/50 p-2.5">
                        <span className="text-[10px] font-semibold text-gold-deep uppercase">Menu Items</span>
                        <p className="font-sans font-bold text-forest">13 Items</p>
                      </div>
                      <div className="rounded-lg border border-gold/20 bg-cream/50 p-2.5">
                        <span className="text-[10px] font-semibold text-gold-deep uppercase">Cooking</span>
                        <p className="font-sans font-bold text-forest">RO Water</p>
                      </div>
                      <div className="rounded-lg border border-gold/20 bg-cream/50 p-2.5">
                        <span className="text-[10px] font-semibold text-gold-deep uppercase">Dining Service</span>
                        <p className="font-sans font-bold text-forest">Plates / Leaves</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 12 North Indian Menu Items in Exact Order */}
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
                  <p className="mt-1 text-xs text-muted max-w-xl text-justify">
                    Upgrade and complement your event menu with these delicious add-on options. Simple, transparent pricing across all selections.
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
                              <span className="font-sans text-3xl font-bold text-gold-deep">
                                {item.price}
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
                  <p className="font-medium text-forest text-justify">
                    <strong>Note:</strong> GST ({site.gst}) is extra and applicable on all packages and services. Strictly No GST on Security Deposit. Diesel and Generator prices will be intimated later based on specific event requirements. Add-ons can be selected and combined with any Breakfast, Lunch or Dinner catering.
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
