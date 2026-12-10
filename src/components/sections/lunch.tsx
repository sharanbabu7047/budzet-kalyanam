"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Check,
  Coffee,
  Droplets,
  Flame,
  Leaf,
  Phone,
  Plus,
  ShoppingCart,
  Sparkles,
  Sun,
  UtensilsCrossed,
} from "lucide-react";
import { useCart, type BreakfastChoice, type MealPlanName } from "@/components/cart-provider";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  addOns,
  breakfastMenu,
  breakfastVarieties,
  dinnerMenu,
  getAllowedMealPlansForSlot,
  lunchMenu,
  northIndianMenu,
  site,
  type MenuItemEntry,
} from "@/lib/site-data";
import { containerClass } from "@/lib/ui";

type MenuTab = "breakfast" | "lunch" | "dinner" | "north-indian";

const TAB_TO_MEAL: Record<MenuTab, MealPlanName> = {
  breakfast: "Breakfast Menu",
  lunch: "Lunch Menu",
  dinner: "Dinner Menu",
  "north-indian": "North Indian Menu",
};

export function Lunch() {
  const [activeTab, setActiveTab] = useState<MenuTab>("breakfast");
  const {
    selectedSlotId,
    selectedPackageCode,
    packageAdded,
    menuSelection,
    setMenuSelection,
    breakfastChoice,
    setBreakfastChoice,
    menuOptionSelections,
    setMenuOptionSelection,
    cartAddOnIds,
    toggleAddOnInCart,
  } = useCart();

  const lockedPackage = packageAdded ? (selectedPackageCode ?? selectedSlotId) : null;
  const isHallOnlyD = lockedPackage === "D";
  const allowedMealPlans = getAllowedMealPlansForSlot(lockedPackage);
  const allowedTabs: MenuTab[] = (
    ["breakfast", "lunch", "dinner", "north-indian"] as MenuTab[]
  ).filter((t) => allowedMealPlans.includes(TAB_TO_MEAL[t]));
  const effectiveTab: MenuTab = allowedTabs.includes(activeTab)
    ? activeTab
    : (allowedTabs[0] ?? "breakfast");

  const lunchAddOnSelected = cartAddOnIds.includes("lunch-addon");

  const handleSelectMealPlan = (tab: MenuTab) => {
    const mealName = TAB_TO_MEAL[tab];
    setMenuSelection(menuSelection === mealName ? null : mealName);
  };

  const handleSelectBreakfastVariety = (
    category: BreakfastChoice["category"],
    option: string,
  ) => {
    if (
      breakfastChoice?.category === category &&
      breakfastChoice?.option === option
    ) {
      setBreakfastChoice(null);
      return;
    }
    setBreakfastChoice({ category, option });
    if (!menuSelection) {
      setMenuSelection("Breakfast Menu");
    }
  };

  const handlePickMenuOption = (
    menuName: MealPlanName,
    itemName: string,
    choice: string,
  ) => {
    const key = `${menuName} — ${itemName}`;
    const already = menuOptionSelections[key] === choice;
    setMenuOptionSelection(key, already ? null : choice);
    if (!already && !menuSelection) {
      setMenuSelection(menuName);
    }
  };

  const renderMenuItems = (items: MenuItemEntry[], menuName: MealPlanName) => (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item, index) => {
        const linkedAddOn = item.addOnId
          ? addOns.find((a) => a.id === item.addOnId)
          : undefined;
        const addOnAdded = linkedAddOn
          ? cartAddOnIds.includes(linkedAddOn.id)
          : false;
        const optionKey = `${menuName} — ${item.name}`;
        const pickedOption = menuOptionSelections[optionKey];

        return (
          <div
            key={item.name}
            className="flex flex-col justify-between gap-2.5 rounded-xl border border-gold/25 bg-white p-3.5 transition duration-300 hover:border-gold hover:shadow-md"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-3 min-w-0">
                <span className="grid size-8 shrink-0 place-items-center rounded-full border border-gold/30 bg-cream font-display text-xs font-bold text-gold-deep">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="text-[15px] font-bold text-forest leading-snug">
                  {item.name}
                </p>
              </div>
              {linkedAddOn && (
                <button
                  type="button"
                  onClick={() => toggleAddOnInCart(linkedAddOn.id)}
                  className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold uppercase transition ${
                    addOnAdded
                      ? "bg-forest text-gold-soft"
                      : "border border-gold/40 bg-cream text-forest hover:bg-gold hover:text-forest-deep"
                  }`}
                >
                  {addOnAdded
                    ? "Added ✓"
                    : linkedAddOn.id === "water-bottle"
                      ? "+ ₹10/ea"
                      : "+ Add (TBA)"}
                </button>
              )}
            </div>

            {item.selectableOptions && item.selectableOptions.length > 0 && (
              <div className="flex flex-wrap gap-1.5 border-t border-gold/15 pt-2">
                {item.selectableOptions.map((opt) => {
                  const chosen = pickedOption === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() =>
                        handlePickMenuOption(menuName, item.name, opt)
                      }
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold transition ${
                        chosen
                          ? "bg-forest text-gold-soft ring-1 ring-gold/50"
                          : "border border-gold/30 bg-cream/80 text-forest hover:bg-gold/20"
                      }`}
                    >
                      {chosen ? (
                        <Check className="size-3" />
                      ) : (
                        <Plus className="size-3 text-gold-deep" />
                      )}
                      {opt}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );

  const renderMealHeader = (
    tab: MenuTab,
    eyebrow: string,
    title: string,
    subtitle: string,
    Icon: typeof Coffee,
  ) => {
    const mealName = TAB_TO_MEAL[tab];
    const isSelected = menuSelection === mealName;
    return (
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-gold/20 pb-6">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-cream px-3.5 py-1 text-xs font-semibold tracking-wider text-gold-deep uppercase">
            <Icon className="size-3.5" />
            {eyebrow}
          </span>
          <h3 className="font-display mt-2 text-3xl font-semibold text-forest sm:text-4xl">
            {title}
          </h3>
          <p className="mt-1 text-sm text-muted">{subtitle}</p>
        </div>

        <button
          type="button"
          onClick={() => handleSelectMealPlan(tab)}
          className={`inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs sm:text-sm font-bold tracking-wider uppercase shadow-sm transition ${
            isSelected
              ? "bg-forest text-gold-soft ring-2 ring-gold/40"
              : "bg-gold text-forest-deep hover:bg-gold-soft"
          }`}
        >
          {isSelected ? (
            <>
              <Check className="size-4" />
              {mealName} in Cart
            </>
          ) : (
            <>
              <ShoppingCart className="size-4" />
              Select {mealName}
            </>
          )}
        </button>
      </div>
    );
  };

  const renderVarietyGroup = (
    category: BreakfastChoice["category"],
    title: string,
    options: string[],
  ) => (
    <div className="rounded-xl border border-gold/30 bg-cream/60 p-5">
      <div className="flex items-center justify-between gap-2">
        <span className="font-display text-xl font-bold text-forest flex items-center gap-2">
          <Flame className="size-4 text-gold-deep" />
          {title}
        </span>
        <span className="text-xs font-semibold text-gold-deep uppercase tracking-wider">
          Click to Add to Cart
        </span>
      </div>
      <div
        className={`mt-3 grid gap-2.5 sm:grid-cols-3 ${
          options.length === 4 ? "lg:grid-cols-4" : ""
        }`}
      >
        {options.map((option) => {
          const isChosen =
            breakfastChoice?.category === category &&
            breakfastChoice?.option === option;
          return (
            <button
              key={option}
              type="button"
              onClick={() => handleSelectBreakfastVariety(category, option)}
              className={`flex items-center justify-between gap-2 rounded-xl border p-3.5 text-left transition ${
                isChosen
                  ? "border-forest bg-forest text-gold-soft shadow-sm ring-2 ring-gold/40"
                  : "border-gold/25 bg-white text-forest hover:border-gold hover:bg-cream/50"
              }`}
            >
              <span className="text-sm font-bold">{option}</span>
              {isChosen ? (
                <Check className="size-4 shrink-0 text-gold-soft" />
              ) : (
                <Plus className="size-3.5 shrink-0 text-gold-deep" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <section id="menu" className="bg-cream relative overflow-hidden py-20 sm:py-24">
      <div className={`${containerClass} relative`}>
        <Reveal>
          <SectionHeading
            eyebrow="Traditional Catering &amp; Menus"
            title={
              <>
                Select Your
                <span className="text-gold-deep"> Traditional Feast</span>
              </>
            }
            description="Browse our included menus for 300 guests and select your meal & breakfast variety directly into your booking cart."
          />
        </Reveal>

        {/* Compact RO Water & Add-Ons Pointer Banner */}
        <Reveal delay={50}>
          <div className="mt-6 mx-auto max-w-4xl rounded-2xl border border-gold/35 bg-forest p-4 text-ivory shadow-md flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-gold/20 text-gold-soft border border-gold/40">
                <Droplets className="size-4 text-gold-soft" />
              </span>
              <p className="font-display text-base sm:text-lg font-bold text-gold-soft">
                {site.cookingWater}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-black/20 px-3.5 py-1 text-xs font-semibold text-gold-soft">
                <Leaf className="size-3.5 text-gold-soft" />
                300 Banana Leaves Included
              </span>
              <Link
                href="/#package"
                className="inline-flex items-center gap-1 rounded-full bg-gold px-3.5 py-1 text-xs font-bold text-forest-deep hover:bg-gold-soft"
              >
                + Food &amp; Venue Add-Ons under Package
              </Link>
            </div>
          </div>
        </Reveal>

        {/* Package-Filtered Menu Tabs (Based on selected Package A / B / C / D) */}
        {lockedPackage && (
          <div className="mt-5 mx-auto max-w-3xl rounded-full border border-gold/35 bg-white/90 px-4 py-2 text-center text-xs font-semibold text-forest shadow-sm">
            {lockedPackage === "A" && (
              <>
                Showing <strong>Breakfast Menu</strong> included in Package A (Lunch available as an Add-On below or under Package Add-Ons).
              </>
            )}
            {lockedPackage === "B" && (
              <>
                Showing <strong>Dinner Menus (South Indian &amp; North Indian)</strong> for Package B.
              </>
            )}
            {lockedPackage === "C" && (
              <>
                Showing all menus (<strong>Breakfast, Lunch &amp; Dinner</strong>) included in Package C.
              </>
            )}
            {lockedPackage === "D" && (
              <>
                <strong>Package D is Hall Rent Only</strong> — No included meal plan is bundled. Use Venue &amp; Food Add-Ons above for optional arrangements.
              </>
            )}
          </div>
        )}

        {!isHallOnlyD && (
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            {allowedTabs.includes("breakfast") && (
              <button
                type="button"
                onClick={() => setActiveTab("breakfast")}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-sm font-bold uppercase tracking-wider transition ${
                  effectiveTab === "breakfast"
                    ? "bg-forest text-gold-soft shadow-md border border-gold/40"
                    : "bg-ivory text-forest hover:bg-white border border-gold/20"
                }`}
              >
                <Coffee className="size-4" />
                Breakfast ({breakfastMenu.length})
              </button>
            )}
            {allowedTabs.includes("lunch") && (
              <button
                type="button"
                onClick={() => setActiveTab("lunch")}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-sm font-bold uppercase tracking-wider transition ${
                  effectiveTab === "lunch"
                    ? "bg-forest text-gold-soft shadow-md border border-gold/40"
                    : "bg-ivory text-forest hover:bg-white border border-gold/20"
                }`}
              >
                <Sun className="size-4" />
                Lunch ({lunchMenu.length})
              </button>
            )}
            {allowedTabs.includes("dinner") && (
              <button
                type="button"
                onClick={() => setActiveTab("dinner")}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-sm font-bold uppercase tracking-wider transition ${
                  effectiveTab === "dinner"
                    ? "bg-forest text-gold-soft shadow-md border border-gold/40"
                    : "bg-ivory text-forest hover:bg-white border border-gold/20"
                }`}
              >
                <UtensilsCrossed className="size-4" />
                Dinner ({dinnerMenu.length})
              </button>
            )}
            {allowedTabs.includes("north-indian") && (
              <button
                type="button"
                onClick={() => setActiveTab("north-indian")}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-sm font-bold uppercase tracking-wider transition ${
                  effectiveTab === "north-indian"
                    ? "bg-forest text-gold-soft shadow-md border border-gold/40"
                    : "bg-ivory text-forest hover:bg-white border border-gold/20"
                }`}
              >
                <Sparkles className="size-4" />
                {lockedPackage === "B" ? "North Indian Dinner" : "North Indian"} ({northIndianMenu.length})
              </button>
            )}
          </div>
        )}

        {/* 1. BREAKFAST MENU TAB */}
        {!isHallOnlyD && effectiveTab === "breakfast" && (
          <div className="mt-8">
            <Reveal delay={60}>
              <div className="overflow-hidden rounded-[2rem] border border-gold/30 bg-ivory shadow-lux p-6 sm:p-10 space-y-8">
                {renderMealHeader(
                  "breakfast",
                  "Morning Auspicious Tiffin",
                  "Breakfast Menu",
                  `Complete 10-item breakfast menu for 300 members · Contact: ${site.phoneDisplay}`,
                  Coffee,
                )}

                <div>
                  <h4 className="text-sm font-bold tracking-wider text-gold-deep uppercase mb-4">
                    Breakfast Menu Items (Click Any OR Choice to Add to Cart):
                  </h4>
                  {renderMenuItems(breakfastMenu, "Breakfast Menu")}
                </div>

                {/* Package A: Optional Lunch Menu Add-On Card */}
                {(!lockedPackage || lockedPackage === "A") && (
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-2xl border border-gold/35 bg-white p-5 shadow-sm">
                    <div>
                      <span className="inline-block rounded-full bg-gold/20 px-3 py-0.5 text-[11px] font-bold uppercase text-gold-deep">
                        Package A Add-On · Price TBA
                      </span>
                      <h5 className="font-display mt-1.5 text-xl font-bold text-forest">
                        Add Lunch Menu to Morning Package A
                      </h5>
                      <p className="mt-0.5 text-xs text-muted">
                        Need traditional South Indian Banana Leaf Lunch after Breakfast? Add the Lunch Add-On (Price TBA) to your cart.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleAddOnInCart("lunch-addon")}
                      className={`shrink-0 inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition ${
                        lunchAddOnSelected
                          ? "bg-forest text-gold-soft"
                          : "border border-gold/40 bg-cream text-forest hover:bg-gold hover:text-forest-deep"
                      }`}
                    >
                      {lunchAddOnSelected ? (
                        <>
                          <Check className="size-3.5" />
                          Lunch Add-On in Cart
                        </>
                      ) : (
                        <>
                          <Plus className="size-3.5" />
                          Add Lunch Menu (TBA)
                        </>
                      )}
                    </button>
                  </div>
                )}

                {/* Selectable Breakfast Food Varieties */}
                <div className="rounded-2xl border-2 border-gold/35 bg-white p-6 sm:p-8 shadow-sm space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gold/20 pb-4">
                    <div>
                      <h4 className="font-display text-2xl font-bold text-forest">
                        Breakfast Menu – Selectable Food Varieties
                      </h4>
                      <p className="mt-1 text-sm text-muted">
                        Click any variety below (Poori, Dosa, or Uthappam) to add it directly to your booking cart.
                      </p>
                    </div>
                    {breakfastChoice && (
                      <span className="rounded-full bg-green-100 border border-green-500/40 px-4 py-1.5 text-xs font-bold text-green-900">
                        In Cart: {breakfastChoice.option} ✓
                      </span>
                    )}
                  </div>

                  {renderVarietyGroup(
                    "Poori",
                    breakfastVarieties.poori.title,
                    breakfastVarieties.poori.options,
                  )}

                  <div className="text-center">
                    <span className="inline-block rounded-full bg-forest px-4 py-1 font-mono text-xs font-bold tracking-wider text-gold-soft uppercase">
                      (or)
                    </span>
                  </div>

                  {renderVarietyGroup(
                    "Dosa",
                    breakfastVarieties.dosa.title,
                    breakfastVarieties.dosa.options,
                  )}

                  <div className="text-center">
                    <span className="inline-block rounded-full bg-forest px-4 py-1 font-mono text-xs font-bold tracking-wider text-gold-soft uppercase">
                      (or)
                    </span>
                  </div>

                  {renderVarietyGroup(
                    "Uthappam",
                    breakfastVarieties.uthappam.title,
                    breakfastVarieties.uthappam.options,
                  )}

                  <div className="rounded-xl border border-gold/40 bg-forest p-4 text-ivory">
                    <p className="font-display text-base font-bold text-gold-soft mb-2.5">
                      Accompaniments Included:
                    </p>
                    <div className="grid gap-2.5 sm:grid-cols-3">
                      {breakfastVarieties.accompaniments.map((acc) => (
                        <div
                          key={acc}
                          className="flex items-center gap-2 rounded-lg bg-forest-deep/80 border border-gold/30 px-3 py-2 text-sm font-semibold"
                        >
                          <Check className="size-4 text-gold-soft shrink-0" />
                          {acc}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        )}

        {/* 2. LUNCH MENU TAB */}
        {!isHallOnlyD && effectiveTab === "lunch" && (
          <div className="mt-8">
            <Reveal delay={60}>
              <div className="overflow-hidden rounded-[2rem] border border-gold/30 bg-ivory shadow-lux p-6 sm:p-10 space-y-8">
                {renderMealHeader(
                  "lunch",
                  "Authentic Banana Leaf Lunch Feast",
                  "Lunch Menu",
                  `${lunchMenu.length}-item traditional feast for ${site.guestCount} members · Contact: ${site.phoneDisplay}`,
                  Sun,
                )}

                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-forest-deep sm:aspect-[21/9]">
                  <Image
                    src="/images/traditional-lunch-spread-v2.jpg"
                    alt="Traditional South Indian Meals on Banana Leaf with Vadai and Payasam"
                    fill
                    sizes="(max-width: 1280px) 100vw, 1200px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                  <div className="absolute right-4 bottom-4 left-4 flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-forest-deep/90 px-4 py-1.5 text-xs sm:text-sm font-semibold text-ivory">
                      <Check className="size-4 text-gold-soft" />
                      Lunch for {site.guestCount} Members Included
                    </span>
                    <a
                      href={site.phoneHref}
                      className="inline-flex items-center gap-2 rounded-full bg-gold px-4 py-1.5 text-xs font-bold text-forest-deep"
                    >
                      <Phone className="size-3.5" />
                      {site.phoneDisplay}
                    </a>
                  </div>
                </div>

                {renderMenuItems(lunchMenu, "Lunch Menu")}
              </div>
            </Reveal>
          </div>
        )}

        {/* 3. DINNER MENU TAB */}
        {!isHallOnlyD && effectiveTab === "dinner" && (
          <div className="mt-8">
            <Reveal delay={60}>
              <div className="overflow-hidden rounded-[2rem] border border-gold/30 bg-ivory shadow-lux p-6 sm:p-10 space-y-8">
                {renderMealHeader(
                  "dinner",
                  "Evening Reception & Dinner",
                  "Dinner Menu",
                  `Complete ${dinnerMenu.length}-item dinner feast (click OR choices to add to cart) · Contact: ${site.phoneDisplay}`,
                  UtensilsCrossed,
                )}
                {renderMenuItems(dinnerMenu, "Dinner Menu")}
              </div>
            </Reveal>
          </div>
        )}

        {/* 4. NORTH INDIAN MENU TAB */}
        {!isHallOnlyD && effectiveTab === "north-indian" && (
          <div className="mt-8">
            <Reveal delay={60}>
              <div className="overflow-hidden rounded-[2rem] border border-gold/30 bg-ivory shadow-lux p-6 sm:p-10 space-y-8">
                {renderMealHeader(
                  "north-indian",
                  "Special North Indian Feast",
                  "North Indian Menu",
                  `Complete ${northIndianMenu.length}-item North Indian feast for 300 persons (click OR choices to add to cart) · Contact: ${site.phoneDisplay}`,
                  Sparkles,
                )}
                {renderMenuItems(northIndianMenu, "North Indian Menu")}
              </div>
            </Reveal>
          </div>
        )}
      </div>
    </section>
  );
}
