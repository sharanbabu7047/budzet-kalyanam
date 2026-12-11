"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Building2,
  Check,
  ChevronDown,
  Clock3,
  Flame,
  Info,
  Lock,
  Music,
  PartyPopper,
  Phone,
  Plus,
  RotateCcw,
  ShoppingCart,
  Snowflake,
  Sparkles,
  UtensilsCrossed,
} from "lucide-react";
import { formatInr, useCart } from "@/components/cart-provider";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  depositPolicy,
  eventPackages,
  getFoodAddOnsForSlot,
  getMenuDetailsForAddOnId,
  getVenueAddOnsForOccasion,
  isCorporateOccasion,
  MAX_GUESTS,
  occasionOptions,
  PACKAGE_D_SESSIONS,
  packageDFullMenuAddOns,
  pricingRows,
  site,
  type AddOnItem,
  type PackageCode,
  type PackageDSession,
} from "@/lib/site-data";
import { containerClass, goldButtonClass } from "@/lib/ui";

type AddOnCategoryTab = "food" | "venue";

export function WeddingPackage() {
  const {
    selectedSlotId,
    selectedPackageCode,
    packageDSession,
    setPackageDSession,
    packageAdded,
    addPackageToCart,
    removePackageFromCart,
    cartAddOnIds,
    getAddOnQty,
    setAddOnQty,
    guestCount,
    setGuestCount,
    occasion,
    setOccasion,
    isLoggedIn,
    toggleAddOnInCart,
    menuOptionSelections,
    setMenuOptionSelection,
    setCartOpen,
  } = useCart();

  const [viewingPackageCode, setViewingPackageCode] = useState<PackageCode>("A");
  const [addOnsOpen, setAddOnsOpen] = useState(false);
  const [addOnTab, setAddOnTab] = useState<AddOnCategoryTab>("venue");
  const [termsOpen, setTermsOpen] = useState(false);
  const [menuPreviewOverrides, setMenuPreviewOverrides] = useState<
    Record<string, boolean>
  >({});

  const isMenuPreviewOpen = (id: string) =>
    menuPreviewOverrides[id] ?? cartAddOnIds.includes(id);

  const toggleMenuPreview = (id: string) => {
    const nextOpen = !isMenuPreviewOpen(id);
    setMenuPreviewOverrides((prev) => ({ ...prev, [id]: nextOpen }));
    if (nextOpen && typeof document !== "undefined") {
      requestAnimationFrame(() => {
        document
          .getElementById(`menu-preview-${id}`)
          ?.scrollIntoView({ behavior: "auto", block: "nearest" });
      });
    }
  };

  const activePackageCodeForDisplay: PackageCode =
    (packageAdded ? selectedPackageCode : null) ??
    selectedPackageCode ??
    viewingPackageCode;

  const currentPkg =
    eventPackages.find((p) => p.packageCode === activePackageCodeForDisplay) ??
    eventPackages[0];

  const effectivePhysicalSlotForAddOns =
    activePackageCodeForDisplay === "D"
      ? PACKAGE_D_SESSIONS[packageDSession].physicalSlotId
      : currentPkg.slotId;

  const isCurrentPkgInCart =
    packageAdded &&
    (selectedPackageCode ?? selectedSlotId) === currentPkg.packageCode;

  const visibleVenueAddOns = getVenueAddOnsForOccasion(
    occasion,
    activePackageCodeForDisplay,
  );
  const visibleFoodAddOns = getFoodAddOnsForSlot(activePackageCodeForDisplay);
  const visiblePackageTabs = packageAdded
    ? eventPackages.filter((pkg) => pkg.packageCode === currentPkg.packageCode)
    : eventPackages;
  const effectiveAddOnTab: AddOnCategoryTab =
    currentPkg.packageCode === "D" && !addOnsOpen ? "venue" : addOnTab;

  const renderAddOnItem = (item: AddOnItem) => {
    const isAdded = cartAddOnIds.includes(item.id);
    const hasQtyControl =
      item.pricingType === "fixed-per-person" ||
      item.pricingType === "fixed-per-unit" ||
      item.pricingType === "fixed-per-driver";
    const qty = getAddOnQty(item);
    const dynamicPrice =
      item.pricingType === "package-based" && item.packagePrices
        ? `${formatInr(item.packagePrices[effectivePhysicalSlotForAddOns])} + Diesel`
        : item.price;
    const computedSubtotal =
      hasQtyControl && item.numericPrice ? qty * item.numericPrice : null;

    return (
      <div
        key={item.id}
        className={`flex flex-col justify-between rounded-2xl border p-5 transition ${isAdded
          ? "border-gold bg-white shadow-md ring-2 ring-gold/30"
          : "border-gold/25 bg-ivory/95 hover:border-gold"
          }`}
      >
        <div>
          <div className="flex items-start justify-between gap-2 border-b border-gold/15 pb-3">
            <div>
              <span className="font-display text-2xl font-bold text-gold-deep">
                {dynamicPrice}
              </span>
              {!item.intimatedLater && (
                <span className="ml-1.5 text-xs font-semibold text-muted uppercase">
                  + GST
                </span>
              )}
            </div>
            {item.unit && (
              <span className="rounded-full bg-cream px-2.5 py-0.5 text-[11px] font-bold text-forest uppercase tracking-wider shrink-0">
                {item.unit}
              </span>
            )}
          </div>
          <h5 className="font-display mt-3 text-xl font-bold text-forest">
            {item.title}
          </h5>
          <p className="mt-1 text-xs leading-5 text-muted">{item.description}</p>
        </div>

        <div className="mt-4 space-y-2.5">
          {hasQtyControl && (
            <div className="flex items-center justify-between gap-2 rounded-xl border border-gold/25 bg-cream/60 px-3 py-2 text-xs">
              <label htmlFor={`pkg-qty-${item.id}`} className="font-semibold text-forest">
                {item.pricingType === "fixed-per-driver"
                  ? "Drivers (4 hrs):"
                  : item.pricingType === "fixed-per-unit"
                    ? "Bottles:"
                    : "Persons / Qty:"}
              </label>
              <div className="flex items-center gap-2">
                <input
                  id={`pkg-qty-${item.id}`}
                  type="number"
                  min={1}
                  max={
                    item.pricingType === "fixed-per-driver"
                      ? 50
                      : item.pricingType === "fixed-per-unit"
                        ? 5000
                        : MAX_GUESTS
                  }
                  value={qty}
                  onChange={(e) =>
                    setAddOnQty(item.id, Number.parseInt(e.target.value, 10) || 1)
                  }
                  className="w-20 rounded-lg border border-gold/30 bg-white px-2 py-1 text-right font-bold text-forest focus:border-gold focus:outline-none"
                />
                {computedSubtotal !== null && (
                  <span className="font-bold text-gold-deep whitespace-nowrap">
                    = {formatInr(computedSubtotal)}
                  </span>
                )}
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={() => toggleAddOnInCart(item.id)}
            className={`flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold tracking-wider uppercase transition ${isAdded
              ? "bg-forest text-gold-soft hover:bg-forest-deep"
              : "border border-gold/40 bg-cream text-forest hover:bg-gold hover:text-forest-deep"
              }`}
          >
            {isAdded ? (
              <>
                <Check className="size-3.5" />
                Added to Cart
              </>
            ) : (
              <>
                <Plus className="size-3.5" />
                Add to Cart
              </>
            )}
          </button>

          {item.fullMenuAddon && (
            <button
              type="button"
              onClick={() => toggleMenuPreview(item.id)}
              className="flex w-full items-center justify-center gap-1 rounded-lg border border-gold/30 bg-white px-3 py-1.5 text-[11px] font-bold text-gold-deep uppercase tracking-wider hover:bg-cream"
            >
              {isMenuPreviewOpen(item.id)
                ? "Hide Menu Items ↑"
                : "View Menu Items ↓"}
            </button>
          )}
        </div>
      </div>
    );
  };

  const renderExpandedMenuDetails = (menuIds: string[]) => {
    const activeIds = menuIds.filter((id) => isMenuPreviewOpen(id));
    if (activeIds.length === 0) return null;

    return (
      <div className="space-y-4 pt-3">
        {activeIds.map((id) => {
          const details = getMenuDetailsForAddOnId(id);
          if (!details) return null;
          const isSelected = cartAddOnIds.includes(id);
          return (
            <div
              key={id}
              id={`menu-preview-${id}`}
              className="rounded-2xl border-2 border-gold/45 bg-ivory p-4 sm:p-5 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gold/20 pb-2.5">
                <div>
                  <span className="text-[11px] font-bold tracking-wider text-gold-deep uppercase">
                    {isSelected ? "Selected Menu in Cart ✓" : "Menu Preview"}
                  </span>
                  <h6 className="font-display text-lg sm:text-xl font-bold text-forest">
                    {details.menuName} — All {details.items.length} Included Items
                  </h6>
                </div>
                <span className="rounded-full bg-white border border-gold/30 px-3 py-0.5 text-[11px] font-bold text-forest">
                  {details.items.length} Items
                </span>
              </div>

              <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {details.items.map((dish, idx) => {
                  const optKey = `${details.menuName} — ${dish.name}`;
                  const chosenOpt = menuOptionSelections[optKey];
                  const linkedAddOnId = dish.addOnId;
                  const linkedAdded = linkedAddOnId
                    ? cartAddOnIds.includes(linkedAddOnId)
                    : false;

                  return (
                    <div
                      key={dish.name}
                      className="rounded-xl border border-gold/25 bg-white p-3 text-xs space-y-1.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-start gap-2 min-w-0">
                          <span className="grid size-6 shrink-0 place-items-center rounded-md bg-cream font-mono text-[11px] font-bold text-gold-deep">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <div>
                            <p className="font-bold text-forest leading-snug">
                              {dish.name}
                            </p>
                            <p className="text-[11px] text-muted leading-snug">
                              {dish.description}
                            </p>
                          </div>
                        </div>
                        {linkedAddOnId && (
                          <button
                            type="button"
                            onClick={() => toggleAddOnInCart(linkedAddOnId)}
                            className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${linkedAdded
                              ? "bg-forest text-gold-soft"
                              : "border border-gold/40 bg-cream text-forest hover:bg-gold"
                              }`}
                          >
                            {linkedAdded ? "Added ✓" : "+ Add"}
                          </button>
                        )}
                      </div>

                      {dish.selectableOptions && dish.selectableOptions.length > 0 && (
                        <div className="flex flex-wrap gap-1 border-t border-gold/15 pt-1.5">
                          {(dish.selectableOptions as string[]).map((opt) => {
                            const active = chosenOpt === opt;
                            return (
                              <button
                                key={opt}
                                type="button"
                                onClick={() =>
                                  setMenuOptionSelection(
                                    optKey,
                                    active ? null : (opt as string),
                                  )
                                }
                                className={`rounded-full px-2 py-0.5 text-[10px] font-bold transition ${active
                                  ? "bg-forest text-gold-soft"
                                  : "border border-gold/30 bg-cream/70 text-forest hover:bg-gold/20"
                                  }`}
                              >
                                {active ? `✓ ${opt}` : `+ ${opt}`}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <section id="package" className="bg-forest-texture relative overflow-hidden py-20 sm:py-24">
      <div
        className="pointer-events-none absolute -top-32 right-0 size-[420px] rounded-full border border-gold/10"
        aria-hidden="true"
      />
      <div className={`${containerClass} relative`}>
        <Reveal>
          <SectionHeading
            eyebrow="Packages &amp; Add-Ons"
            light
            title={
              <>
                Choose Your Package,
                <span className="text-gold-soft"> Add Directly to Cart.</span>
              </>
            }
            description="Pick Package A (8 Hrs), Package B (8 Hrs), Package C (24 Hrs), or Package D (Hall Rent Only: 8 Hrs ₹15,000 / 24 Hrs ₹30,000) — then customize Venue & Food Add-Ons."
          />
        </Reveal>

        {/* Event Occasion Selector Above Packages (Syncs Live with Add-Ons) */}
        <div className="mx-auto mt-8 max-w-4xl rounded-2xl border border-gold/35 bg-forest-deep/85 p-4 sm:p-5 text-ivory shadow-md backdrop-blur-md">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <label
                htmlFor="package-occasion-select"
                className="block text-xs font-bold tracking-wider text-gold-soft uppercase"
              >
                Select or Change Event Occasion
              </label>
              <p className="mt-0.5 text-xs text-ivory/75">
                {isCorporateOccasion(occasion)
                  ? "Corporate AV Add-Ons (Projector & Mic) are unlocked in Venue Services below."
                  : "Venue & catering add-ons update live based on your occasion (select Corporate / Conference for Projector & Mic)."}
              </p>
            </div>
            <select
              id="package-occasion-select"
              value={occasion}
              onChange={(e) => {
                const nextOcc = e.target.value;
                setOccasion(nextOcc);
                if (isCorporateOccasion(nextOcc)) {
                  setAddOnsOpen(true);
                  setAddOnTab("venue");
                }
              }}
              className="rounded-xl border border-gold/45 bg-ivory px-4 py-2.5 text-sm font-semibold text-forest focus:border-gold focus:outline-none sm:min-w-[260px]"
            >
              {occasionOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
          {!isLoggedIn && (
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-gold/20 pt-3 text-xs text-gold-soft">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <Lock className="size-3.5" />
                Login first in the Availability section to add packages &amp; add-ons to your Cart.
              </span>
              <Link
                href="/#availability"
                className="rounded-full bg-gold px-3.5 py-1 text-[11px] font-bold text-forest-deep uppercase hover:bg-gold-soft"
              >
                Login Now ↑
              </Link>
            </div>
          )}
        </div>

        {/* Package Selector Tabs (Hides unselected packages once chosen) */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {visiblePackageTabs.map((pkg) => {
            const isSelected = currentPkg.packageCode === pkg.packageCode;
            return (
              <button
                key={pkg.id}
                type="button"
                onClick={() => {
                  setViewingPackageCode(pkg.packageCode);
                  if (pkg.packageCode === "D") {
                    setAddOnTab("venue");
                  }
                  if (isLoggedIn) {
                    addPackageToCart(pkg.packageCode, "with-ac");
                  }
                }}
                className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs sm:text-sm font-bold uppercase tracking-wider transition ${isSelected
                  ? "bg-gold text-forest-deep shadow-md font-extrabold"
                  : "bg-forest-deep/80 text-ivory/80 hover:bg-forest-deep hover:text-white border border-gold/25"
                  }`}
              >
                {pkg.id === "package-a" && <Flame className="size-4" />}
                {pkg.id === "package-b" && <Music className="size-4" />}
                {pkg.id === "package-c" && <PartyPopper className="size-4" />}
                {pkg.id === "package-d" && <Building2 className="size-4" />}
                <span>{pkg.name}</span>
                <span className="opacity-75">
                  ({pkg.packageCode === "D" ? "Hall Rent" : pkg.duration})
                </span>
              </button>
            );
          })}

          {packageAdded && (
            <button
              type="button"
              onClick={removePackageFromCart}
              className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-black/25 px-4 py-2.5 text-xs font-semibold text-gold-soft transition hover:bg-gold/15"
            >
              <RotateCcw className="size-3.5" />
              Change Package
            </button>
          )}
        </div>

        {/* Selected Package Banner */}
        <Reveal delay={80}>
          <div className="mt-8 overflow-hidden rounded-[2rem] border border-gold/30 bg-forest-deep/75 shadow-lux backdrop-blur-md">
            <div className="border-b border-gold/20 bg-gradient-to-r from-maroon-deep/80 via-forest-deep/60 to-forest-deep/80 p-6 sm:p-10">
              <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-2 rounded-full border border-gold-soft/40 bg-gold/15 px-3.5 py-1 text-xs font-bold tracking-[0.2em] text-gold-soft uppercase">
                      <Sparkles className="size-3.5" aria-hidden="true" />
                      {currentPkg.badge || currentPkg.name}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-ivory/20 bg-black/20 px-3.5 py-1 text-xs sm:text-sm font-semibold text-ivory/85">
                      <Clock3 className="size-3.5 text-gold-soft" />
                      {currentPkg.timing}
                    </span>
                  </div>

                  <h3 className="font-display mt-3 text-3xl font-bold text-ivory sm:text-4xl">
                    {currentPkg.name}: {currentPkg.title}
                  </h3>
                  <p className="mt-1.5 max-w-xl text-sm text-ivory/80">
                    {currentPkg.description}
                  </p>
                </div>

                <a
                  href={site.phoneHref}
                  className="inline-flex items-center gap-2 self-start rounded-full border border-gold/30 bg-black/20 px-4 py-2 text-xs sm:text-sm font-semibold text-gold-soft transition hover:bg-gold/20 hover:text-ivory"
                >
                  <Phone className="size-4" />
                  {site.phoneDisplay}
                </a>
              </div>

              {/* Highlighted Pricing Card(s) */}
              {currentPkg.packageCode === "D" ? (
                <div className="mt-6 space-y-3">
                  <p className="text-xs font-bold tracking-wider text-gold-soft uppercase">
                    Choose Package D Hall Rent Session (8 Hours Morning / Evening or 24 Hours):
                  </p>
                  <div className="grid gap-3 sm:grid-cols-3">
                    {(Object.keys(PACKAGE_D_SESSIONS) as PackageDSession[]).map((sessionKey) => {
                      const session = PACKAGE_D_SESSIONS[sessionKey];
                      const active =
                        packageAdded &&
                        selectedPackageCode === "D" &&
                        packageDSession === sessionKey;
                      return (
                        <button
                          key={sessionKey}
                          type="button"
                          onClick={() => {
                            setPackageDSession(sessionKey);
                            setAddOnTab("venue");
                            addPackageToCart("D", "with-ac", sessionKey);
                          }}
                          className={`rounded-2xl border-2 p-5 text-left transition duration-300 ${active
                            ? "border-gold bg-gold/25 shadow-lux ring-2 ring-gold/55"
                            : "border-gold/50 bg-maroon-deep/50 hover:border-gold hover:bg-gold/15"
                            }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-gold px-3 py-0.5 text-[11px] font-extrabold text-forest-deep uppercase">
                              <Building2 className="size-3" />
                              {session.shortLabel}
                            </span>
                            <span className="text-[11px] font-bold text-gold-soft">
                              {active ? "✓ In Cart" : "+ Select"}
                            </span>
                          </div>
                          <div className="mt-3 flex items-baseline gap-2">
                            <span className="font-display text-gold-gradient text-3xl font-bold">
                              {session.displayPrice}
                            </span>
                            <span className="text-xs font-bold text-gold-soft uppercase">
                              + GST
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-ivory/80">{session.timing}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => addPackageToCart(currentPkg.packageCode, "with-ac")}
                    className={`group relative w-full rounded-2xl border-2 p-5 sm:p-6 text-left transition duration-300 ${isCurrentPkgInCart
                      ? "border-gold bg-gold/25 shadow-lux ring-2 ring-gold/55"
                      : "border-gold/50 bg-maroon-deep/50 hover:border-gold hover:bg-gold/15"
                      }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-gold px-3.5 py-1 text-xs font-extrabold tracking-wider text-forest-deep uppercase shadow-sm">
                        <Snowflake className="size-3.5" />
                        With A/C Package Only
                      </span>
                      <span className="rounded-full bg-gold/25 px-3.5 py-1 text-xs font-bold text-gold-soft">
                        {isCurrentPkgInCart
                          ? "✓ Selected & Added to Cart"
                          : "+ Click to Add to Cart"}
                      </span>
                    </div>
                    <div className="mt-3 flex flex-wrap items-baseline justify-between gap-3">
                      <div className="flex items-baseline gap-2">
                        <span className="font-display text-gold-gradient text-3xl font-bold sm:text-4xl">
                          {currentPkg.priceWithAc}
                        </span>
                        <span className="text-sm font-bold text-gold-soft uppercase">
                          {currentPkg.priceSub}
                        </span>
                      </div>
                      <span className="text-xs font-semibold text-ivory/80">
                        Full Air-Conditioned Mandapam Hall · {currentPkg.duration}
                      </span>
                    </div>
                  </button>
                </div>
              )}
            </div>

            {/* Compact Inclusions + Add-Ons & Terms Drawers */}
            <div className="p-6 sm:p-10 space-y-6">
              <div>
                <h4 className="font-display text-xl font-bold text-ivory sm:text-2xl">
                  Included in {currentPkg.name}
                </h4>
                <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                  {currentPkg.inclusions.map((item, idx) => (
                    <div
                      key={item}
                      className="flex items-center gap-2.5 rounded-xl border border-gold/20 bg-ivory/[0.05] px-3.5 py-2.5"
                    >
                      <span className="text-xs font-bold text-gold-soft">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="text-xs sm:text-sm font-medium text-ivory/90">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Bar: Add Package to Cart, Open Add-Ons, View Terms */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-gold/25 bg-forest-deep/90 p-5">
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => addPackageToCart(currentPkg.packageCode, "with-ac")}
                    className={goldButtonClass}
                  >
                    <ShoppingCart className="size-4" />
                    {isCurrentPkgInCart
                      ? currentPkg.packageCode === "D"
                        ? `Added: PACKAGE D (${PACKAGE_D_SESSIONS[packageDSession].shortLabel}) ✓`
                        : `Added: ${currentPkg.name} (With A/C) ✓`
                      : `Add ${currentPkg.name} to Cart`}
                  </button>

                  {/* ADD-ONS BUTTON UNDER PACKAGE */}
                  <button
                    type="button"
                    onClick={() => setAddOnsOpen((prev) => !prev)}
                    aria-expanded={addOnsOpen}
                    className={`inline-flex items-center gap-2 rounded-full border px-5 py-3 text-xs sm:text-sm font-bold tracking-wider uppercase transition ${addOnsOpen
                      ? "border-gold bg-gold/25 text-gold-soft"
                      : "border-gold/40 bg-black/25 text-ivory hover:bg-gold/15"
                      }`}
                  >
                    <Plus className="size-4 text-gold-soft" />
                    Add-Ons ({cartAddOnIds.length} Selected)
                    <ChevronDown
                      className={`size-4 transition-transform ${addOnsOpen ? "rotate-180" : ""}`}
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => setTermsOpen((prev) => !prev)}
                    aria-expanded={termsOpen}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-3 text-xs font-semibold text-ivory/85 hover:bg-white/10"
                  >
                    <Info className="size-3.5 text-gold-soft" />
                    GST &amp; Deposit Policy
                  </button>
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setCartOpen(true)}
                    className="text-xs font-bold text-gold-soft underline hover:text-ivory"
                  >
                    View Cart
                  </button>
                  <a
                    href="#menu"
                    className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 px-4 py-2 text-xs font-semibold text-ivory hover:bg-white/10"
                  >
                    Select Food Menu ↓
                  </a>
                </div>
              </div>

              {/* ADD-ONS EXPANDABLE PANEL (2 OPTIONS: FOOD MENU & VENUE SERVICE) */}
              {addOnsOpen && (
                <div className="rounded-3xl border-2 border-gold/40 bg-cream p-6 text-ink shadow-xl sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gold/25 pb-4">
                    <div>
                      <span className="text-xs font-bold tracking-wider text-gold-deep uppercase">
                        Package Add-Ons
                      </span>
                      <h4 className="font-display text-2xl font-bold text-forest sm:text-3xl">
                        Choose Add-Ons Category
                      </h4>
                    </div>

                    {/* 2 Options + Editable Event Guest Count */}
                    <div className="flex flex-wrap items-center gap-2.5">
                      <label
                        htmlFor="addon-global-guests"
                        className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-white px-3.5 py-1.5 text-xs font-bold text-forest"
                      >
                        <span>Default Guests (Max {MAX_GUESTS}):</span>
                        <input
                          id="addon-global-guests"
                          type="number"
                          min={1}
                          max={MAX_GUESTS}
                          value={guestCount}
                          onChange={(e) =>
                            setGuestCount(Number.parseInt(e.target.value, 10) || 1)
                          }
                          className="w-16 rounded border border-gold/30 bg-ivory px-2 py-0.5 text-right font-bold text-forest focus:border-gold focus:outline-none"
                        />
                      </label>
                      <button
                        type="button"
                        onClick={() => setAddOnTab("food")}
                        className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-sm font-bold uppercase tracking-wider transition ${effectiveAddOnTab === "food"
                          ? "bg-forest text-gold-soft shadow-md"
                          : "bg-white text-forest border border-gold/30 hover:bg-ivory"
                          }`}
                      >
                        <UtensilsCrossed className="size-4" />
                        Food Menu (
                        {currentPkg.packageCode === "D"
                          ? packageDFullMenuAddOns.length + visibleFoodAddOns.length
                          : visibleFoodAddOns.length}
                        )
                      </button>
                      <button
                        type="button"
                        onClick={() => setAddOnTab("venue")}
                        className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-sm font-bold uppercase tracking-wider transition ${effectiveAddOnTab === "venue"
                          ? "bg-forest text-gold-soft shadow-md"
                          : "bg-white text-forest border border-gold/30 hover:bg-ivory"
                          }`}
                      >
                        <Sparkles className="size-4" />
                        Venue Service ({visibleVenueAddOns.length})
                      </button>
                    </div>
                  </div>

                  {effectiveAddOnTab === "venue" && !isCorporateOccasion(occasion) && (
                    <p className="mt-4 rounded-xl border border-gold/25 bg-white/80 px-4 py-2.5 text-xs text-muted">
                      Note: Corporate Event add-ons (<strong>Projector</strong> &amp; <strong>Mic</strong>) appear automatically when <strong>Corporate Event / AGM</strong> or <strong>Conference</strong> is selected as your occasion.
                    </p>
                  )}

                  {effectiveAddOnTab === "food" && currentPkg.packageCode === "D" && (
                    <div className="mt-6 rounded-2xl border-2 border-gold/40 bg-white/90 p-5 space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gold/20 pb-3">
                        <div>
                          <span className="text-[11px] font-bold tracking-wider text-gold-deep uppercase">
                            Separate Section · Package D Catering Options
                          </span>
                          <h5 className="font-display text-xl font-bold text-forest">
                            Full 4 Food Menus (Add Any Complete Menu to Cart · Price TBA)
                          </h5>
                        </div>
                        <span className="rounded-full bg-cream border border-gold/30 px-3 py-0.5 text-[11px] font-bold text-forest">
                          4 Full Menus
                        </span>
                      </div>
                      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {packageDFullMenuAddOns.map(renderAddOnItem)}
                      </div>
                      {renderExpandedMenuDetails(
                        packageDFullMenuAddOns.map((m) => m.id),
                      )}
                    </div>
                  )}

                  {effectiveAddOnTab === "food" && currentPkg.packageCode === "D" && (
                    <h5 className="mt-6 font-display text-lg font-bold text-forest">
                      Individual Food &amp; Beverage Add-Ons
                    </h5>
                  )}

                  <div
                    className={
                      effectiveAddOnTab === "food" && visibleFoodAddOns.length === 1
                        ? "mt-4 grid gap-4 md:max-w-md"
                        : "mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
                    }
                  >
                    {(effectiveAddOnTab === "food" ? visibleFoodAddOns : visibleVenueAddOns).map(
                      renderAddOnItem,
                    )}
                  </div>

                  {effectiveAddOnTab === "food" && currentPkg.packageCode === "A" && (
                    <div className="mt-4">
                      {renderExpandedMenuDetails(["lunch-addon"])}
                    </div>
                  )}
                </div>
              )}

              {/* COMPACT EXPANDABLE GST, ELECTRICITY & DEPOSIT POLICY */}
              {termsOpen && (
                <div className="grid gap-4 rounded-2xl border border-gold/30 bg-ivory p-6 text-ink md:grid-cols-2">
                  <div>
                    <h5 className="font-display text-lg font-bold text-forest">
                      Taxes &amp; Extra Electricity
                    </h5>
                    <div className="mt-3 space-y-2 text-sm">
                      {pricingRows.map((row) => (
                        <div
                          key={row.description}
                          className="flex items-center justify-between border-b border-gold/15 pb-2"
                        >
                          <div>
                            <p className="font-semibold text-forest">{row.description}</p>
                            <p className="text-xs text-muted">{row.note}</p>
                          </div>
                          <span className="font-bold text-gold-deep">{row.amount}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h5 className="font-display text-lg font-bold text-forest">
                      Security Deposit &amp; Cancellation Policy
                    </h5>
                    <ul className="mt-3 space-y-1.5 text-xs sm:text-sm text-muted">
                      {depositPolicy.map((line) => (
                        <li key={line}>• {line}</li>
                      ))}
                      <li className="font-semibold text-maroon">
                        • Cancellation: {site.cancellationPolicy}
                      </li>
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
