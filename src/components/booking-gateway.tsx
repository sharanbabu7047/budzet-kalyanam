"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import {
  AlertCircle,
  ArrowRight,
  BadgeCheck,
  CalendarCheck2,
  Check,
  CheckCircle2,
  Download,
  Lock,
  RotateCcw,
  Share2,
  ShieldCheck,
  ShoppingCart,
  Snowflake,
  Sparkles,
  XCircle,
} from "lucide-react";
import { formatInr, useCart, type MealPlanName } from "@/components/cart-provider";
import type {
  SlotAvailabilityStatus,
  StoredBooking,
} from "@/lib/bookings-store";
import {
  CHECKOUT_TERMS_AND_CONDITIONS,
  eventPackages,
  getAllowedMealPlansForSlot,
  getFoodAddOnsForSlot,
  getMenuDetailsForAddOnId,
  getVenueAddOnsForOccasion,
  isCorporateOccasion,
  MAX_GUESTS,
  occasionOptions,
  PACKAGE_D_SESSIONS,
  packageDFullMenuAddOns,
  site,
  type AddOnItem,
  type PackageCode,
  type PackageDSession,
} from "@/lib/site-data";
import { containerClass } from "@/lib/ui";

const GST_RATE = 0.18;
const REFUNDABLE_DEPOSIT = 100000;

export function BookingGateway() {
  const {
    leadSession,
    bookingId,
    selectedDate,
    setSelectedDate,
    slotStatuses,
    setSlotStatuses,
    availabilityChecked,
    setAvailabilityChecked,
    selectedSlotId,
    setSelectedSlotId,
    selectedPackageCode,
    packageDSession,
    setPackageDSession,
    packageAdded,
    removePackageFromCart,
    addPackageToCart,
    menuSelection,
    setMenuSelection,
    breakfastChoice,
    menuOptionSelections,
    cartAddOnIds,
    toggleAddOnInCart,
    guestCount,
    setGuestCount,
    occasion,
    setOccasion,
    specialRequests,
    setSpecialRequests,
    getAddOnQty,
    setAddOnQty,
    resolvedCartAddOns,
    addOnsBaseAmount,
    clearCartItems,
    syncLeadStatus,
  } = useCart();

  // Form details with OTP profile fallbacks (null means follow verified lead profile)
  const [customerNameOverride, setCustomerNameOverride] = useState<string | null>(null);
  const [phoneOverride, setPhoneOverride] = useState<string | null>(null);
  const [emailOverride, setEmailOverride] = useState<string | null>(null);
  const [gstNumber, setGstNumber] = useState("");

  const customerName = customerNameOverride ?? leadSession?.name ?? "";
  const phone = phoneOverride ?? leadSession?.phone ?? "";
  const email = emailOverride ?? leadSession?.email ?? "";
  const eventType = occasion;
  const guests = String(guestCount);

  const [checkingDate, setCheckingDate] = useState(false);
  const [availabilityError, setAvailabilityError] = useState<string | null>(null);

  // Submission state
  const [paymentStepOpen, setPaymentStepOpen] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [bookingError, setBookingError] = useState<string | null>(null);
  const [confirmedBooking, setConfirmedBooking] = useState<StoredBooking | null>(null);
  const [confirmedNotifySummary, setConfirmedNotifySummary] = useState<string | null>(null);
  const [acceptedTermIds, setAcceptedTermIds] = useState<Record<string, boolean>>({});

  const allTermsAccepted = CHECKOUT_TERMS_AND_CONDITIONS.every((t) =>
    Boolean(acceptedTermIds[t.id]),
  );

  const activePackageCode: PackageCode =
    selectedPackageCode ?? selectedSlotId ?? "A";
  const effectiveSlotId =
    activePackageCode === "D"
      ? PACKAGE_D_SESSIONS[packageDSession].physicalSlotId
      : (selectedSlotId ?? "A");
  const currentPkg =
    eventPackages.find((p) => p.packageCode === activePackageCode) ??
    eventPackages[0];
  const selectedPackageBase =
    activePackageCode === "D"
      ? PACKAGE_D_SESSIONS[packageDSession].numericPrice
      : currentPkg.priceWithAcNumeric;
  const packageLabel =
    activePackageCode === "D"
      ? `Package D — Hall Rent Only · ${PACKAGE_D_SESSIONS[packageDSession].label} (${formatInr(selectedPackageBase)} + GST)`
      : `${currentPkg.code} — With A/C Package (${formatInr(selectedPackageBase)} + GST)`;
  const allowedMealPlans = getAllowedMealPlansForSlot(activePackageCode);
  const visibleFoodAddOns = getFoodAddOnsForSlot(activePackageCode);

  const combinedPackageAndAddOnsBase = selectedPackageBase + addOnsBaseAmount;
  const fullOrderGst = Math.round(combinedPackageAndAddOnsBase * GST_RATE);
  const fullOrderTotal = combinedPackageAndAddOnsBase + fullOrderGst + REFUNDABLE_DEPOSIT;

  const handleCheckDate = async (e?: FormEvent) => {
    if (e) e.preventDefault();
    if (!selectedDate || !leadSession?.otpVerified) return;

    const today = new Date().toISOString().split("T")[0];
    if (selectedDate < today) {
      setAvailabilityError("Please select an upcoming event date.");
      return;
    }

    setCheckingDate(true);
    setAvailabilityError(null);
    setBookingError(null);

    try {
      const res = await fetch(
        `/api/availability?date=${encodeURIComponent(selectedDate)}&loginId=${encodeURIComponent(leadSession.loginId)}`,
        {
          cache: "no-store",
          headers: { "x-login-id": leadSession.loginId },
        },
      );
      const data = (await res.json()) as {
        slotStatuses?: SlotAvailabilityStatus[];
        error?: string;
      };

      if (!res.ok) {
        setAvailabilityError(data.error || "Unable to check availability.");
        return;
      }

      const statuses = data.slotStatuses ?? [];
      setSlotStatuses(statuses);
      setAvailabilityChecked(true);
      if (!packageAdded) {
        setSelectedSlotId(null);
      } else if (activePackageCode !== "D" && selectedSlotId) {
        const stillAvailable = statuses.some(
          (s) => s.id === selectedSlotId && s.available,
        );
        if (!stillAvailable) {
          setSelectedSlotId(null);
        }
      }
    } catch {
      setAvailabilityError("Network error while checking availability.");
    } finally {
      setCheckingDate(false);
    }
  };

  const activeSlotAvailable =
    availabilityChecked &&
    slotStatuses.some((s) => s.id === effectiveSlotId && s.available);

  const handleConfirmPayment = async (e: FormEvent) => {
    e.preventDefault();
    if (!leadSession?.otpVerified) {
      setBookingError("Please complete OTP login first.");
      return;
    }
    if (!selectedDate || !packageAdded || !activeSlotAvailable) {
      setBookingError("Please click & select an available green slot/package before checkout.");
      return;
    }
    if (!allTermsAccepted) {
      setBookingError(
        "Please accept all 5 mandatory Terms & Conditions checkboxes before proceeding to payment.",
      );
      return;
    }

    if (!paymentStepOpen) {
      setBookingError(null);
      await syncLeadStatus("payment_pending");
      setPaymentStepOpen(true);
      return;
    }

    setIsProcessing(true);
    setBookingError(null);

    try {

      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          bookingId: bookingId ?? undefined,
          loginId: leadSession.loginId,
          date: selectedDate,
          slotId: effectiveSlotId,
          packageCode: activePackageCode,
          packageDSession: activePackageCode === "D" ? packageDSession : undefined,
          acOption: "with-ac",
          packageName: packageLabel,
          packageBaseAmount: selectedPackageBase,
          menuSelection: menuSelection ?? "",
          breakfastChoice: breakfastChoice
            ? `${breakfastChoice.category}: ${breakfastChoice.option}`
            : "",
          menuCustomizations: menuOptionSelections,
          addOns: resolvedCartAddOns,
          addOnsBaseAmount,
          customerName,
          phone,
          email,
          gstNumber,
          eventType,
          guests,
          paymentTier: "Order Summary (Incl. 18% GST & Refundable Deposit)",
          baseAmount: combinedPackageAndAddOnsBase,
          gstAmount: fullOrderGst,
          refundableDeposit: REFUNDABLE_DEPOSIT,
          totalAmount: fullOrderTotal,
          paymentAmount: formatInr(fullOrderTotal),
          paymentMethod: "gateway",
          specialRequests,
          acceptedTerms: CHECKOUT_TERMS_AND_CONDITIONS.filter((t) =>
            Boolean(acceptedTermIds[t.id]),
          ).map((t) => t.id),
        }),
      });

      const data = (await res.json()) as {
        booking?: StoredBooking;
        notificationSummary?: string;
        error?: string;
      };

      if (!res.ok || !data.booking) {
        setBookingError(data.error || "Unable to complete booking.");
        await handleCheckDate();
        return;
      }

      setConfirmedBooking(data.booking);
      setConfirmedNotifySummary(data.notificationSummary ?? null);
      setAcceptedTermIds({});
      clearCartItems();
    } catch {
      setBookingError("Network error while saving booking. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  const formatDateDisplay = (dateStr: string) =>
    dateStr
      ? new Date(`${dateStr}T00:00:00`).toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      })
      : "";

  const buildWhatsAppReceipt = () => {
    if (!confirmedBooking) return "";
    const text = [
      `*Event Booking Confirmation — ${site.name}*`,
      `*Booking / Login ID:* ${confirmedBooking.bookingId}`,
      `---------------------------------`,
      `*Customer:* ${confirmedBooking.customerName}`,
      `*Phone:* ${confirmedBooking.phone}`,
      confirmedBooking.email ? `*Email ID:* ${confirmedBooking.email}` : "",
      confirmedBooking.gstNumber
        ? `*GST Number:* ${confirmedBooking.gstNumber}`
        : "",
      `*Occasion:* ${confirmedBooking.eventType}`,
      `*No. of Guests:* ${confirmedBooking.guests}`,
      `*Event Date:* ${formatDateDisplay(confirmedBooking.date)}`,
      `*Timing Schedule:* ${confirmedBooking.scheduleLabel}`,
      `*Package:* ${confirmedBooking.packageName}`,
      confirmedBooking.menuSelection
        ? `*Meal Plan:* ${confirmedBooking.menuSelection}`
        : "",
      confirmedBooking.breakfastChoice
        ? `*Breakfast Variety:* ${confirmedBooking.breakfastChoice}`
        : "",
      confirmedBooking.menuCustomizations &&
      Object.keys(confirmedBooking.menuCustomizations).length > 0
        ? `*Menu Option Picks:* ${Object.entries(confirmedBooking.menuCustomizations)
          .map(([k, v]) => `${k}: ${v}`)
          .join("; ")}`
        : "",
      confirmedBooking.addOns && confirmedBooking.addOns.length > 0
        ? `*Add-Ons:* ${confirmedBooking.addOns
          .map(
            (a) =>
              `${a.title} (${a.priceLabel}${a.baseAmount > 0 ? ` = ${formatInr(a.baseAmount)}` : ""})`,
          )
          .join(", ")}`
        : "",
      `---------------------------------`,
      `*Payment Option:* ${confirmedBooking.paymentTier}`,
      `*Base Amount:* ${formatInr(confirmedBooking.baseAmount)}`,
      `*GST (18%):* ${formatInr(confirmedBooking.gstAmount)}`,
      `*Refundable Deposit:* ${formatInr(REFUNDABLE_DEPOSIT)}`,
      `*Grand Total (Incl. GST & Deposit):* ${confirmedBooking.paymentAmount}`,
      `*Payment Mode:* ${confirmedBooking.paymentMethod.toUpperCase()}`,
      confirmedBooking.transactionRef
        ? `*Ref / UTR No.:* ${confirmedBooking.transactionRef}`
        : "",
      confirmedBooking.specialRequests
        ? `*Special Notes:* ${confirmedBooking.specialRequests}`
        : "",
      `*Terms & Conditions:* All ${CHECKOUT_TERMS_AND_CONDITIONS.length} Accepted`,
      `*Policy:* ${site.cancellationPolicy}`,
    ]
      .filter(Boolean)
      .join("\n");

    return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  const visibleVenueAddOns = getVenueAddOnsForOccasion(eventType, activePackageCode);

  const renderAddOnCheckbox = (item: AddOnItem) => {
    const isChecked = cartAddOnIds.includes(item.id);
    const resolved = resolvedCartAddOns.find((r) => r.id === item.id);
    const hasQtyControl =
      item.pricingType === "fixed-per-person" ||
      item.pricingType === "fixed-per-unit" ||
      item.pricingType === "fixed-per-driver";
    const qty = getAddOnQty(item);
    const previewAmount =
      hasQtyControl && item.numericPrice ? qty * item.numericPrice : null;

    const priceHint =
      item.pricingType === "package-based" && item.packagePrices
        ? `Pkg ${effectiveSlotId}: ${formatInr(item.packagePrices[effectiveSlotId])} + Diesel`
        : item.pricingType === "fixed-per-driver"
          ? `${item.price}/driver · 4 hrs`
          : item.pricingType === "fixed-per-unit"
            ? `${item.price} (${qty} = ${formatInr(previewAmount ?? 0)})`
            : item.pricingType === "fixed-per-person"
              ? `${item.price}/person (${qty} = ${formatInr(previewAmount ?? 0)})`
              : item.price === "Price TBA"
                ? "Price TBA"
                : "On Request";

    return (
      <div
        key={item.id}
        className={`rounded-xl border p-3.5 transition ${isChecked
          ? "border-gold bg-white shadow-sm ring-1 ring-gold/40"
          : "border-gold/20 bg-white/80 hover:border-gold/50"
          }`}
      >
        <label
          htmlFor={`chk-${item.id}`}
          className="flex cursor-pointer items-start gap-2.5"
        >
          <input
            id={`chk-${item.id}`}
            type="checkbox"
            checked={isChecked}
            onChange={() => toggleAddOnInCart(item.id)}
            className="mt-1 size-4 shrink-0 accent-forest"
          />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center justify-between gap-1.5">
              <span className="text-sm font-bold text-forest">{item.title}</span>
              <span className="text-xs font-bold text-gold-deep">
                {resolved && resolved.baseAmount > 0
                  ? formatInr(resolved.baseAmount)
                  : previewAmount !== null
                    ? formatInr(previewAmount)
                    : priceHint}
              </span>
            </div>
            <p className="mt-0.5 text-xs text-muted">{priceHint}</p>
          </div>
        </label>

        {isChecked && hasQtyControl && (
          <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-gold/15 pt-2.5 pl-6 text-xs">
            <label htmlFor={`chk-qty-${item.id}`} className="font-semibold text-forest">
              {item.pricingType === "fixed-per-driver"
                ? "Drivers:"
                : item.pricingType === "fixed-per-unit"
                  ? "Bottles:"
                  : "Guests / Qty:"}
            </label>
            <input
              id={`chk-qty-${item.id}`}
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
              className="w-20 rounded-lg border border-gold/30 bg-ivory px-2 py-1 text-right font-bold text-forest"
            />
          </div>
        )}
      </div>
    );
  };

  return (
    <section id="booking-gateway" className="bg-cream py-16 sm:py-24 print:bg-white print:py-0">
      <div className={containerClass}>
        {!confirmedBooking && (
          <div className="mx-auto max-w-4xl text-center print:hidden">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-ivory px-4 py-1.5 text-xs font-semibold tracking-[0.22em] text-gold-deep uppercase">
              <ShoppingCart className="size-3.5 text-gold-deep" />
              Cart Summary &amp; Final Checkout
            </span>
            <h2 className="font-display mt-4 text-3xl font-semibold tracking-tight text-forest sm:text-5xl">
              Complete Your <span className="text-gold-deep">Event Checkout</span>
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              Review your checked date, package, selected menus, add-ons cart, GST &amp; refundable deposit before confirming your booking.
            </p>
          </div>
        )}

        <div className={`mx-auto max-w-4xl ${confirmedBooking ? "" : "mt-10"} print:mt-0`}>
          {/* LOCKED STATE UNTIL OTP LOGIN */}
          {!confirmedBooking && !leadSession?.otpVerified && (
            <div className="rounded-3xl border-2 border-gold/35 bg-ivory p-8 text-center shadow-lux sm:p-10">
              <div className="mx-auto grid size-14 place-items-center rounded-full bg-forest text-gold-soft">
                <Lock className="size-6" />
              </div>
              <h3 className="font-display mt-4 text-2xl font-bold text-forest sm:text-3xl">
                OTP Login Required to Unlock Checkout
              </h3>
              <p className="mx-auto mt-2 max-w-xl text-sm text-muted">
                Please verify your OTP login ID (Name, Occasion &amp; Guests) and check live green/red date availability first. Any items you added to your cart are saved automatically.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Link
                  href="/#availability"
                  className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-xs font-bold tracking-wider text-forest-deep uppercase shadow-md hover:bg-gold-soft"
                >
                  Login with OTP &amp; Check Availability
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>
          )}

          {/* UNLOCKED CHECKOUT FLOW */}
          {!confirmedBooking && leadSession?.otpVerified && (
            <form onSubmit={handleConfirmPayment} className="space-y-8">
              {/* STEP 1 OF CHECKOUT: VERIFIED DATE / SLOT & CUSTOMER CONFIRMATION */}
              <div className="overflow-hidden rounded-3xl border border-gold/30 bg-ivory shadow-lux">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gold/20 bg-forest px-6 py-4 text-ivory sm:px-8">
                  <div className="flex items-center gap-3">
                    <span className="grid size-7 place-items-center rounded-full bg-gold text-xs font-bold text-forest-deep">
                      1
                    </span>
                    <h3 className="font-display text-xl font-semibold sm:text-2xl">
                      Event Slot, Package &amp; Add-Ons Cart
                    </h3>
                  </div>
                  {bookingId && (
                    <span className="rounded-full border border-gold/40 bg-black/25 px-3 py-1 font-mono text-xs font-semibold text-white">
                      Booking / Login ID: {bookingId}
                    </span>
                  )}
                </div>

                <div className="p-6 sm:p-8 space-y-6">
                  {/* Date & Green/Red Slot Bar */}
                  <div className="rounded-2xl border border-gold/25 bg-white p-5">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
                      <div className="flex-1">
                        <label
                          htmlFor="checkout-date"
                          className="block text-xs font-semibold tracking-wide text-forest uppercase"
                        >
                          Event Date *
                        </label>
                        <div className="mt-1.5">
                          <input
                            id="checkout-date"
                            type="date"
                            required
                            value={selectedDate}
                            onChange={(e) => {
                              setSelectedDate(e.target.value);
                              setAvailabilityChecked(false);
                              setSlotStatuses([]);
                            }}
                            className="w-full rounded-xl border border-gold/30 bg-ivory px-4 py-2.5 text-sm font-medium text-ink focus:border-gold focus:outline-none"
                          />
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => void handleCheckDate()}
                        disabled={!selectedDate || checkingDate}
                        className="inline-flex h-[42px] items-center justify-center gap-2 rounded-xl bg-forest px-5 text-xs font-bold tracking-wider text-gold-soft uppercase hover:bg-forest-deep disabled:opacity-60"
                      >
                        <CalendarCheck2 className="size-4" />
                        {checkingDate ? "Checking..." : "Verify Date Availability"}
                      </button>
                    </div>

                    {availabilityError && (
                      <p className="mt-3 text-xs font-semibold text-maroon">
                        {availabilityError}
                      </p>
                    )}

                    {availabilityChecked && slotStatuses.length > 0 && (
                      <div className="mt-4 space-y-2.5">
                        {packageAdded && selectedSlotId && (
                          <div className="flex items-center justify-between text-xs text-forest">
                            <span className="font-semibold">
                              Locked to {currentPkg.code} (other packages hidden)
                            </span>
                            <button
                              type="button"
                              onClick={removePackageFromCart}
                              className="font-bold text-gold-deep underline hover:text-forest"
                            >
                              Change Package
                            </button>
                          </div>
                        )}
                        {!(packageAdded && activePackageCode === "D") && (
                          <div className="grid gap-2.5 sm:grid-cols-3">
                            {(packageAdded && selectedSlotId
                              ? slotStatuses.filter((s) => s.id === selectedSlotId)
                              : slotStatuses
                            ).map((slot) => {
                              const isChosen = Boolean(
                                packageAdded &&
                                  slot.available &&
                                  effectiveSlotId === slot.id &&
                                  activePackageCode !== "D",
                              );
                              if (!slot.available) {
                                return (
                                  <div
                                    key={slot.id}
                                    className="rounded-xl border border-red-400 bg-red-50 p-3 text-xs text-red-900"
                                  >
                                    <div className="flex items-center justify-between font-bold">
                                      <span>{slot.packageCode}</span>
                                      <span className="inline-flex items-center gap-1 text-red-700">
                                        <XCircle className="size-3.5" /> Red · Booked
                                      </span>
                                    </div>
                                    <p className="mt-1">{slot.timing}</p>
                                  </div>
                                );
                              }
                              return (
                                <button
                                  key={slot.id}
                                  type="button"
                                  onClick={() => {
                                    setSelectedSlotId(slot.id);
                                    addPackageToCart(slot.id, "with-ac");
                                  }}
                                  className={`rounded-xl border-2 p-3 text-left text-xs transition ${isChosen
                                    ? "border-gold bg-forest text-ivory shadow-md ring-2 ring-gold/60"
                                    : "border-green-400 bg-white text-green-950 hover:border-green-600 hover:bg-green-50/70"
                                    }`}
                                >
                                  <div className="flex items-center justify-between gap-2 font-bold">
                                    <span className={isChosen ? "text-gold" : "text-green-900"}>
                                      {slot.packageCode}
                                    </span>
                                    {isChosen ? (
                                      <span className="inline-flex items-center gap-1 rounded-full bg-gold px-2 py-0.5 text-[10px] font-extrabold text-forest-deep uppercase">
                                        <Check className="size-3" /> Selected
                                      </span>
                                    ) : (
                                      <span className="inline-flex items-center gap-1 rounded-full border border-green-500 bg-green-50 px-2 py-0.5 text-[10px] font-bold text-green-800 uppercase">
                                        <span className="size-1.5 rounded-full bg-green-600" /> Available
                                      </span>
                                    )}
                                  </div>
                                  <p className={`mt-1 ${isChosen ? "text-gold-soft" : "text-green-900"}`}>
                                    {slot.timing}
                                  </p>
                                </button>
                              );
                            })}
                          </div>
                        )}

                        {(!packageAdded || activePackageCode === "D") && (
                          <div className="rounded-xl border border-gold/40 bg-ivory p-3 space-y-2">
                            <p className="text-[11px] font-bold tracking-wider text-gold-deep uppercase">
                              Package D · Hall Rent Only (8 Hrs ₹15,000 / 24 Hrs ₹30,000 + GST)
                            </p>
                            <div className="grid gap-2 sm:grid-cols-3">
                              {(Object.keys(PACKAGE_D_SESSIONS) as PackageDSession[]).map(
                                (sKey) => {
                                  const sess = PACKAGE_D_SESSIONS[sKey];
                                  const avail = slotStatuses.some(
                                    (s) => s.id === sess.physicalSlotId && s.available,
                                  );
                                  const picked =
                                    packageAdded &&
                                    activePackageCode === "D" &&
                                    packageDSession === sKey;
                                  if (!avail) {
                                    return (
                                      <div
                                        key={sKey}
                                        className="rounded-lg border border-red-300 bg-red-50 p-2 text-[11px] text-red-900"
                                      >
                                        <span className="font-bold">{sess.shortLabel}</span> · Red
                                      </div>
                                    );
                                  }
                                  return (
                                    <button
                                      key={sKey}
                                      type="button"
                                      onClick={() =>
                                        addPackageToCart("D", "with-ac", sKey)
                                      }
                                      className={`rounded-lg border-2 p-2.5 text-left text-[11px] transition ${
                                        picked
                                          ? "border-gold bg-forest text-ivory font-bold shadow-sm ring-2 ring-gold/60"
                                          : "border-green-400 bg-white text-green-950 hover:border-green-600 hover:bg-green-50/70"
                                      }`}
                                    >
                                      <div className="flex items-center justify-between gap-1 font-bold">
                                        <span className={picked ? "text-gold" : "text-green-900"}>
                                          {sess.shortLabel}
                                        </span>
                                        {picked ? (
                                          <span className="rounded-full bg-gold px-1.5 py-0.5 text-[9px] font-extrabold text-forest-deep uppercase">
                                            Selected ✓
                                          </span>
                                        ) : (
                                          <span className="inline-flex items-center gap-1 rounded-full border border-green-500 bg-green-50 px-1.5 py-0.5 text-[9px] font-bold text-green-800 uppercase">
                                            <span className="size-1.5 rounded-full bg-green-600" /> Open
                                          </span>
                                        )}
                                      </div>
                                      <div className="mt-1 flex items-center justify-between">
                                        <span className="font-bold">{sess.displayPrice}</span>
                                        <span className="text-[10px] opacity-85">{sess.timing}</span>
                                      </div>
                                    </button>
                                  );
                                },
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* A/C Selection & Guest/Customer Details */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <span className="block text-xs font-semibold tracking-wide text-forest uppercase">
                        Selected Package *
                      </span>
                      {activePackageCode === "D" ? (
                        <div className="mt-1.5 space-y-2 rounded-xl border-2 border-gold bg-gold/15 p-3 text-forest">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold uppercase">
                              Package D — Hall Rent Only
                            </span>
                            <span className="font-display text-lg font-bold text-gold-deep">
                              {formatInr(selectedPackageBase)} + GST
                            </span>
                          </div>
                          <div className="grid grid-cols-3 gap-1.5">
                            {(Object.keys(PACKAGE_D_SESSIONS) as PackageDSession[]).map(
                              (sKey) => {
                                const sess = PACKAGE_D_SESSIONS[sKey];
                                return (
                                  <button
                                    key={sKey}
                                    type="button"
                                    onClick={() => {
                                      setPackageDSession(sKey);
                                      addPackageToCart("D", "with-ac", sKey);
                                    }}
                                    className={`rounded-lg border px-2 py-1.5 text-[11px] font-bold transition ${
                                      packageDSession === sKey
                                        ? "border-forest bg-forest text-gold-soft"
                                        : "border-gold/30 bg-white text-forest hover:border-gold"
                                    }`}
                                  >
                                    {sess.shortLabel}
                                  </button>
                                );
                              },
                            )}
                          </div>
                        </div>
                      ) : (
                        <div className="mt-1.5 rounded-xl border-2 border-gold bg-gold/15 px-4 py-2.5 text-forest flex items-center justify-between gap-2">
                          <div>
                            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase">
                              <Snowflake className="size-3.5 text-gold-deep" />
                              {currentPkg.code} — With A/C
                            </span>
                            <p className="font-display text-lg font-bold text-gold-deep">
                              {currentPkg.priceWithAc} + GST
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => addPackageToCart("D", "with-ac", "morning")}
                            className="rounded-full border border-gold/40 bg-white px-3 py-1 text-[11px] font-bold text-forest hover:bg-cream"
                          >
                            Switch to Hall Rent (Pkg D)
                          </button>
                        </div>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="checkout-menu-select"
                        className="block text-xs font-semibold tracking-wide text-forest uppercase"
                      >
                        Included Food Menu Selection ({currentPkg.code})
                      </label>
                      {activePackageCode === "D" ? (
                        <div className="mt-1.5 rounded-xl border border-gold/25 bg-cream/70 px-4 py-3 text-xs font-medium text-forest">
                          Package D is Hall Rent Only (food is not included). Optional catering items are available under Food Add-Ons below.
                        </div>
                      ) : (
                        <select
                          id="checkout-menu-select"
                          value={menuSelection ?? ""}
                          onChange={(e) =>
                            setMenuSelection(
                              (e.target.value || null) as MealPlanName | null,
                            )
                          }
                          className="mt-1.5 w-full rounded-xl border border-gold/25 bg-white px-4 py-3 text-sm text-ink focus:border-gold focus:outline-none"
                        >
                          <option value="">Choose later / No meal selected</option>
                          {allowedMealPlans.map((plan) => (
                            <option key={plan} value={plan}>
                              {plan} (300 Included)
                            </option>
                          ))}
                        </select>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="customer-name"
                        className="block text-xs font-semibold tracking-wide text-forest uppercase"
                      >
                        Customer Name *
                      </label>
                      <input
                        id="customer-name"
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerNameOverride(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-gold/25 bg-white px-4 py-2.5 text-sm text-ink focus:border-gold focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="customer-phone"
                        className="block text-xs font-semibold tracking-wide text-forest uppercase"
                      >
                        Verified Mobile Number *
                      </label>
                      <input
                        id="customer-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhoneOverride(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-gold/25 bg-white px-4 py-2.5 text-sm text-ink focus:border-gold focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="gst-number"
                        className="block text-xs font-semibold tracking-wide text-forest uppercase"
                      >
                        GST Number (Optional)
                      </label>
                      <input
                        id="gst-number"
                        type="text"
                        maxLength={15}
                        placeholder="e.g. 33AAAAA0000A1Z5"
                        value={gstNumber}
                        onChange={(e) => setGstNumber(e.target.value.toUpperCase())}
                        className="mt-1.5 w-full rounded-xl border border-gold/25 bg-white px-4 py-2.5 font-mono text-sm uppercase text-ink placeholder:font-sans placeholder:normal-case placeholder:text-muted/60 focus:border-gold focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="customer-email"
                        className="block text-xs font-semibold tracking-wide text-forest uppercase"
                      >
                        Email ID (Optional)
                      </label>
                      <input
                        id="customer-email"
                        type="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmailOverride(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-gold/25 bg-white px-4 py-2.5 text-sm text-ink focus:border-gold focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="event-type"
                        className="block text-xs font-semibold tracking-wide text-forest uppercase"
                      >
                        Occasion *
                      </label>
                      <select
                        id="event-type"
                        value={eventType}
                        onChange={(e) => setOccasion(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-gold/25 bg-white px-4 py-2.5 text-sm text-ink focus:border-gold focus:outline-none"
                      >
                        {occasionOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="guest-count"
                        className="block text-xs font-semibold tracking-wide text-forest uppercase"
                      >
                        Guests Count * (Max {MAX_GUESTS})
                      </label>
                      <input
                        id="guest-count"
                        type="number"
                        min={1}
                        max={MAX_GUESTS}
                        value={guests}
                        onChange={(e) =>
                          setGuestCount(Number.parseInt(e.target.value, 10) || 1)
                        }
                        className="mt-1.5 w-full rounded-xl border border-gold/25 bg-white px-4 py-2.5 text-sm text-ink focus:border-gold focus:outline-none"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="special-requests"
                        className="block text-xs font-semibold tracking-wide text-forest uppercase"
                      >
                        Special Requests / Notes
                      </label>
                      <input
                        id="special-requests"
                        type="text"
                        placeholder="Any custom decoration or timing notes"
                        value={specialRequests}
                        onChange={(e) => setSpecialRequests(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-gold/25 bg-white px-4 py-2.5 text-sm text-ink focus:border-gold focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Quick Add-Ons Checkboxes in Checkout (Food Menu + Venue Service) */}
                  <div className="border-t border-gold/20 pt-5 space-y-4">
                    <h4 className="font-display text-xl font-bold text-forest">
                      Add-Ons Checkboxes (Update Cart Before Payment)
                    </h4>
                    <div>
                      <p className="mb-2 text-xs font-bold tracking-wider text-gold-deep uppercase">
                        Venue Service Add-Ons
                        {isCorporateOccasion(eventType)
                          ? " (Corporate AV Included)"
                          : ""}
                      </p>
                      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                        {visibleVenueAddOns.map(renderAddOnCheckbox)}
                      </div>
                    </div>
                    {activePackageCode === "D" && (
                      <div className="rounded-2xl border border-gold/35 bg-cream/60 p-4 space-y-3">
                        <p className="text-xs font-bold tracking-wider text-gold-deep uppercase">
                          Full 4 Event Food Menus (Separate Package D Catering Add-Ons · Price TBA)
                        </p>
                        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                          {packageDFullMenuAddOns.map(renderAddOnCheckbox)}
                        </div>
                        {packageDFullMenuAddOns
                          .filter((m) => cartAddOnIds.includes(m.id))
                          .map((m) => {
                            const details = getMenuDetailsForAddOnId(m.id);
                            if (!details) return null;
                            return (
                              <div
                                key={m.id}
                                className="rounded-xl border border-gold/35 bg-white p-3.5 text-xs space-y-2"
                              >
                                <p className="font-bold text-forest">
                                  {details.menuName} — {details.items.length} Items:
                                </p>
                                <div className="flex flex-wrap gap-1.5">
                                  {details.items.map((dish, idx) => (
                                    <span
                                      key={dish.name}
                                      className="rounded-full border border-gold/25 bg-ivory px-2.5 py-0.5 text-[11px] font-medium text-forest"
                                    >
                                      {idx + 1}. {dish.name}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            );
                          })}
                      </div>
                    )}
                    <div>
                      <p className="mb-2 text-xs font-bold tracking-wider text-gold-deep uppercase">
                        Food Item Add-Ons ({currentPkg.code})
                      </p>
                      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                        {visibleFoodAddOns.map(renderAddOnCheckbox)}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* PERFECT ORDER SUMMARY WITH TOTAL AMOUNT */}
              <div className="overflow-hidden rounded-3xl border-2 border-gold/40 bg-white shadow-lux">
                <div className="flex items-center justify-between border-b border-gold/20 bg-cream px-6 py-4 sm:px-8">
                  <div className="flex items-center gap-2.5">
                    <ShoppingCart className="size-5 text-gold-deep" />
                    <h3 className="font-display text-2xl font-bold text-forest">
                      Complete Checkout Summary
                    </h3>
                  </div>
                  <div className="flex items-center gap-2">
                    {bookingId && (
                      <span className="rounded-full border border-gold/40 bg-white px-3 py-1 font-mono text-xs font-bold text-forest">
                        {bookingId}
                      </span>
                    )}
                    <span className="text-xs font-bold text-gold-deep uppercase">
                      Itemized Bill
                    </span>
                  </div>
                </div>

                <div className="p-6 sm:p-8 space-y-3 text-sm">
                  <div className="flex justify-between gap-4 border-b border-gold/15 pb-2.5">
                    <div>
                      <p className="font-bold text-forest">{packageLabel}</p>
                      <p className="text-xs text-muted">
                        Date: {selectedDate || "Pending"} · Timing: {currentPkg.timing}
                      </p>
                    </div>
                    <span className="font-bold text-forest shrink-0">
                      {formatInr(selectedPackageBase)}
                    </span>
                  </div>

                  {(menuSelection || breakfastChoice || Object.keys(menuOptionSelections).length > 0) && (
                    <div className="flex justify-between gap-4 border-b border-gold/15 pb-2.5">
                      <div>
                        <p className="font-semibold text-forest">
                          Meal Plan: {menuSelection || "Breakfast Menu"}
                        </p>
                        {breakfastChoice && (
                          <p className="text-xs text-muted">
                            Breakfast Variety: {breakfastChoice.category} —{" "}
                            {breakfastChoice.option}
                          </p>
                        )}
                        {Object.entries(menuOptionSelections).map(([k, v]) => (
                          <p key={k} className="text-xs text-muted">
                            {k}: <strong className="text-forest">{v}</strong>
                          </p>
                        ))}
                      </div>
                      <span className="text-xs font-bold text-green-700 uppercase">
                        Included (300)
                      </span>
                    </div>
                  )}

                  {resolvedCartAddOns.map((addon) => (
                    <div
                      key={addon.id}
                      className="flex justify-between gap-4 border-b border-gold/15 pb-2 text-xs sm:text-sm"
                    >
                      <span className="text-forest">
                        + {addon.title}{" "}
                        <span className="text-muted">({addon.priceLabel})</span>
                      </span>
                      <span className="font-semibold text-forest shrink-0">
                        {addon.baseAmount > 0
                          ? formatInr(addon.baseAmount)
                          : addon.priceLabel === "Price TBA"
                            ? "Price TBA"
                            : "On Request"}
                      </span>
                    </div>
                  ))}

                  <div className="space-y-1.5 pt-2">
                    <div className="flex justify-between text-muted">
                      <span>Order Subtotal (Before GST)</span>
                      <span className="font-semibold text-forest">
                        {formatInr(combinedPackageAndAddOnsBase)}
                      </span>
                    </div>
                    <div className="flex justify-between text-muted">
                      <span>GST (18%)</span>
                      <span className="font-semibold text-forest">
                        {formatInr(fullOrderGst)}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4 border-t border-gold/15 pt-2 text-forest">
                      <div>
                        <span className="font-semibold">Refundable Deposit</span>
                        <p className="text-xs text-muted">
                          Refunded after deducting add-ons, missing items &amp; damages
                        </p>
                      </div>
                      <span className="font-semibold text-forest shrink-0">
                        {formatInr(REFUNDABLE_DEPOSIT)}
                      </span>
                    </div>
                    <div className="flex justify-between border-t border-gold/25 pt-3 text-lg font-bold text-forest">
                      <span>Grand Total (Incl. 18% GST &amp; Deposit)</span>
                      <span className="font-display text-2xl text-gold-deep">
                        {formatInr(fullOrderTotal)}
                      </span>
                    </div>
                  </div>

                  {/* Compulsory Terms & Conditions Checkboxes */}
                  {!paymentStepOpen && (
                    <div className="mt-4 rounded-2xl border-2 border-gold/35 bg-cream/70 p-4 sm:p-5 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gold/20 pb-2.5">
                        <h4 className="font-display text-lg font-bold text-forest">
                          Mandatory Terms &amp; Conditions *
                        </h4>
                        <span
                          className={`rounded-full px-3 py-0.5 text-[11px] font-bold uppercase ${
                            allTermsAccepted
                              ? "bg-green-100 text-green-800 border border-green-400"
                              : "bg-amber-100 text-amber-900 border border-amber-300"
                          }`}
                        >
                          {CHECKOUT_TERMS_AND_CONDITIONS.filter((t) => acceptedTermIds[t.id]).length} /{" "}
                          {CHECKOUT_TERMS_AND_CONDITIONS.length} Checked
                        </span>
                      </div>

                      <div className="space-y-2">
                        {CHECKOUT_TERMS_AND_CONDITIONS.map((term) => {
                          const checked = Boolean(acceptedTermIds[term.id]);
                          return (
                            <label
                              key={term.id}
                              htmlFor={`term-${term.id}`}
                              className={`flex cursor-pointer items-start gap-2.5 rounded-xl border p-3 text-xs transition ${
                                checked
                                  ? "border-green-500 bg-green-50/90 text-green-950"
                                  : "border-gold/25 bg-white text-ink hover:border-gold"
                              }`}
                            >
                              <input
                                id={`term-${term.id}`}
                                type="checkbox"
                                checked={checked}
                                onChange={(e) =>
                                  setAcceptedTermIds((prev) => ({
                                    ...prev,
                                    [term.id]: e.target.checked,
                                  }))
                                }
                                className="mt-0.5 size-4 shrink-0 accent-green-700"
                              />
                              <span>
                                <strong className="text-forest">{term.title}:</strong>{" "}
                                {term.description}
                              </span>
                            </label>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {!paymentStepOpen ? (
                    <div className="mt-4 rounded-2xl border border-gold/30 bg-forest p-5 text-ivory">
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                          <p className="text-xs font-semibold tracking-wider text-gold-soft uppercase">
                            Total Order Value (Incl. 18% GST &amp; Refundable Deposit)
                          </p>
                          <p className="font-display text-3xl font-bold">
                            {formatInr(fullOrderTotal)}
                          </p>
                          <p className="mt-1 text-xs text-ivory/80">
                            {allTermsAccepted
                              ? "All 5 Terms & Conditions Accepted — Ready for Payment"
                              : "Tick all 5 mandatory Terms & Conditions checkboxes above to proceed."}
                          </p>
                        </div>
                        <button
                          type="submit"
                          disabled={!activeSlotAvailable || !allTermsAccepted}
                          className="inline-flex h-[50px] items-center justify-center gap-2 rounded-xl bg-gold px-7 text-sm font-bold tracking-wider text-forest-deep uppercase shadow-md transition hover:bg-gold-soft disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          Proceed to Pay {formatInr(fullOrderTotal)}
                          <ArrowRight className="size-4" />
                        </button>
                      </div>
                      {bookingError && (
                        <div className="mt-3 flex items-center gap-2 rounded-xl border border-red-300/40 bg-red-950/60 p-3 text-xs text-red-100">
                          <AlertCircle className="size-4 shrink-0" />
                          <span>{bookingError}</span>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="mt-5 rounded-2xl border-2 border-gold/50 bg-cream/60 p-5 sm:p-6 space-y-5">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gold/20 pb-3">
                        <div>
                          <span className="text-xs font-bold tracking-wider text-gold-deep uppercase">
                            Payment Step
                          </span>
                          <h4 className="font-display text-2xl font-bold text-forest">
                            Pay {formatInr(fullOrderTotal)} to Confirm Booking
                          </h4>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setPaymentStepOpen(false);
                            setBookingError(null);
                          }}
                          className="rounded-full border border-gold/40 bg-white px-4 py-1.5 text-xs font-semibold text-forest hover:bg-ivory"
                        >
                          ← Back to Summary
                        </button>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2 text-xs sm:text-sm">
                        <div className="rounded-xl border border-gold/30 bg-white p-4 space-y-1">
                          <p className="font-bold text-forest uppercase text-xs">
                            Option 1 — UPI Transfer
                          </p>
                          <p className="text-muted">Pay via GPay / PhonePe / Paytm to:</p>
                          <code className="inline-block rounded bg-cream px-2.5 py-1 font-mono text-sm font-bold text-forest">
                            7845374747@upi
                          </code>
                          <p className="text-xs text-muted">{site.name}</p>
                        </div>
                        <div className="rounded-xl border border-gold/30 bg-white p-4 space-y-1">
                          <p className="font-bold text-forest uppercase text-xs">
                            Option 2 — Direct NEFT / RTGS / IMPS
                          </p>
                          <p className="font-semibold text-forest">
                            Federal Bank — Anna Nagar 2nd Avenue Branch
                          </p>
                          <p className="font-mono text-xs text-forest font-bold">
                            A/c: 26710100000011 · IFSC: FDRL0002671
                          </p>
                          <p className="text-xs text-muted">Amount: {formatInr(fullOrderTotal)}</p>
                        </div>
                      </div>

                      <div className="rounded-xl border border-gold/35 bg-white p-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <p className="text-xs leading-5 text-muted">
                          After completing payment, click confirm below. Your <strong>Transaction / UTR ID</strong> will be generated and recorded automatically in the booking database.
                        </p>
                        <button
                          type="submit"
                          disabled={isProcessing || !activeSlotAvailable}
                          className="inline-flex h-[48px] shrink-0 items-center justify-center gap-2 rounded-xl bg-forest px-7 text-sm font-bold tracking-wider text-gold-soft uppercase shadow-md transition hover:bg-forest-deep disabled:opacity-60"
                        >
                          <ShieldCheck className="size-4" />
                          {isProcessing
                            ? "Recording Payment..."
                            : `Complete Payment (${formatInr(fullOrderTotal)})`}
                        </button>
                      </div>

                      {bookingError && (
                        <div className="flex items-center gap-2 rounded-xl border border-red-300 bg-red-50 p-3 text-xs font-medium text-red-900">
                          <AlertCircle className="size-4 shrink-0" />
                          <span>{bookingError}</span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </form>
          )}

          {/* CONFIRMATION RECEIPT / CHECKOUT SUMMARY */}
          {confirmedBooking && (
            <div className="print-receipt overflow-hidden rounded-3xl border-2 border-gold/50 bg-ivory shadow-2xl">
              <div className="print-receipt-header border-b border-gold/30 bg-forest p-8 text-center text-ivory sm:p-10">
                <div className="mx-auto mb-4 grid size-16 place-items-center rounded-full bg-gold text-forest-deep shadow-lg">
                  <BadgeCheck className="size-10" />
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-gold/20 px-3.5 py-1 text-xs font-semibold tracking-wider text-gold-soft uppercase">
                  <Sparkles className="size-3.5" />
                  Booking Confirmed &amp; Slot Locked
                </span>
                <h3 className="font-display mt-3 text-3xl font-semibold sm:text-4xl">
                  {site.name}
                </h3>
                <p className="mt-1 text-xs text-ivory/75">
                  Booking / Login ID:{" "}
                  <strong className="font-mono text-gold-soft">
                    {confirmedBooking.bookingId}
                  </strong>
                </p>
              </div>

              <div className="p-6 sm:p-10 space-y-5 text-sm">
                <div className="grid gap-4 border-b border-gold/20 pb-5 sm:grid-cols-2">
                  <div>
                    <span className="text-xs font-bold text-muted uppercase">Customer</span>
                    <p className="font-display text-xl font-bold text-forest">
                      {confirmedBooking.customerName}
                    </p>
                    <p className="text-xs text-muted">{confirmedBooking.phone}</p>
                    {confirmedBooking.email && (
                      <p className="text-xs text-muted">{confirmedBooking.email}</p>
                    )}
                    {confirmedBooking.gstNumber && (
                      <p className="text-xs font-mono text-forest">
                        GSTIN: {confirmedBooking.gstNumber}
                      </p>
                    )}
                    {confirmedBooking.transactionRef && (
                      <p className="text-xs font-mono text-gold-deep font-semibold">
                        UTR / Txn ID: {confirmedBooking.transactionRef}
                      </p>
                    )}
                  </div>
                  <div className="sm:text-right">
                    <span className="text-xs font-bold text-muted uppercase">Confirmed Event</span>
                    <p className="font-display text-xl font-bold text-forest">
                      {formatDateDisplay(confirmedBooking.date)}
                    </p>
                    <p className="text-xs font-semibold text-gold-deep">
                      {confirmedBooking.scheduleLabel}
                    </p>
                    <p className="mt-1 text-xs text-muted">
                      {confirmedBooking.eventType} · {confirmedBooking.guests} Guests
                    </p>
                  </div>
                </div>

                <div className="space-y-2 border-b border-gold/20 pb-5">
                  <div className="flex justify-between">
                    <span className="text-muted">Package</span>
                    <span className="font-semibold text-forest">{confirmedBooking.packageName}</span>
                  </div>
                  {confirmedBooking.menuSelection && (
                    <div className="flex justify-between">
                      <span className="text-muted">Meal Plan</span>
                      <span className="font-semibold text-forest">
                        {confirmedBooking.menuSelection}
                      </span>
                    </div>
                  )}
                  {confirmedBooking.breakfastChoice && (
                    <div className="flex justify-between">
                      <span className="text-muted">Breakfast Variety</span>
                      <span className="font-semibold text-forest">
                        {confirmedBooking.breakfastChoice}
                      </span>
                    </div>
                  )}
                  {confirmedBooking.menuCustomizations &&
                    Object.keys(confirmedBooking.menuCustomizations).length > 0 && (
                      <div className="flex justify-between gap-4">
                        <span className="text-muted">Menu Picks</span>
                        <div className="text-right font-semibold text-forest">
                          {Object.entries(confirmedBooking.menuCustomizations).map(
                            ([k, v]) => (
                              <p key={k}>
                                {k}: {v}
                              </p>
                            ),
                          )}
                        </div>
                      </div>
                    )}
                  {confirmedBooking.addOns && confirmedBooking.addOns.length > 0 && (
                    <div className="flex justify-between gap-4">
                      <span className="text-muted">Add-Ons</span>
                      <div className="text-right font-semibold text-forest">
                        {confirmedBooking.addOns.map((a) => (
                          <p key={a.id}>
                            {a.title} ({a.priceLabel})
                          </p>
                        ))}
                      </div>
                    </div>
                  )}
                  {confirmedBooking.specialRequests && (
                    <div className="flex justify-between gap-4">
                      <span className="text-muted">Special Notes</span>
                      <span className="text-right font-semibold text-forest">
                        {confirmedBooking.specialRequests}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between text-muted">
                    <span>Subtotal (Before GST)</span>
                    <span className="font-semibold text-forest">
                      {formatInr(confirmedBooking.baseAmount)}
                    </span>
                  </div>
                  <div className="flex justify-between text-muted">
                    <span>GST (18%)</span>
                    <span className="font-semibold text-forest">
                      {formatInr(confirmedBooking.gstAmount)}
                    </span>
                  </div>
                  <div className="flex justify-between text-muted">
                    <span>Refundable Deposit</span>
                    <span className="font-semibold text-forest">
                      {formatInr(confirmedBooking.refundableDeposit ?? REFUNDABLE_DEPOSIT)}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-gold/20 pt-2 text-base font-bold text-forest">
                    <span>Total Amount (Incl. 18% GST &amp; Refundable Deposit)</span>
                    <span className="text-gold-deep">{confirmedBooking.paymentAmount}</span>
                  </div>
                  <div className="flex justify-between items-center pt-2">
                    <span className="font-bold text-forest">Status</span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-800">
                      <CheckCircle2 className="size-3.5" />
                      CONFIRMED &amp; LOCKED
                    </span>
                  </div>

                  {/* Green Accepted Terms & Conditions Receipt Box */}
                  <div className="rounded-2xl border-2 border-green-500 bg-green-50 p-4 text-xs text-green-950 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-green-300 pb-2">
                      <span className="inline-flex items-center gap-1.5 font-bold uppercase tracking-wider text-green-900">
                        <CheckCircle2 className="size-4 text-green-700" />
                        Terms &amp; Conditions
                      </span>
                      <span className="rounded-full bg-green-700 px-2.5 py-0.5 text-[11px] font-bold text-white uppercase">
                        All Accepted ✓
                      </span>
                    </div>
                    <ul className="space-y-1.5">
                      {CHECKOUT_TERMS_AND_CONDITIONS.map((term) => {
                        const isAccepted =
                          !confirmedBooking.acceptedTerms ||
                          confirmedBooking.acceptedTerms.includes(term.id);
                        return (
                          <li
                            key={term.id}
                            className="flex items-start justify-between gap-2"
                          >
                            <span>
                              <strong>{term.title}:</strong> {term.description}
                            </span>
                            <span className="shrink-0 font-bold text-green-800 whitespace-nowrap">
                              {isAccepted ? "✓ Accepted" : "Pending"}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  {confirmedNotifySummary && (
                    <div className="rounded-xl border border-gold/30 bg-cream px-4 py-2.5 text-xs text-forest">
                      <strong>Notifications Dispatched:</strong> {confirmedNotifySummary}
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap justify-center gap-3 print:hidden">
                  <a
                    href={buildWhatsAppReceipt()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-xs font-bold text-white"
                  >
                    <Share2 className="size-4" />
                    Send Receipt via WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white px-6 py-3 text-xs font-semibold text-forest"
                  >
                    <Download className="size-4 text-gold-deep" />
                    Print Receipt
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmedBooking(null)}
                    className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white px-6 py-3 text-xs font-semibold text-forest"
                  >
                    <RotateCcw className="size-4 text-gold-deep" />
                    New Booking
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
