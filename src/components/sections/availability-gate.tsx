"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  CalendarCheck2,
  Check,
  KeyRound,
  Lock,
  LogOut,
  ShieldCheck,
  Sparkles,
  UserCheck,
  XCircle,
} from "lucide-react";
import { getLeadGreeting, useCart } from "@/components/cart-provider";
import type { ScheduleSlotId, SlotAvailabilityStatus } from "@/lib/bookings-store";
import type { PublicLeadProfile } from "@/lib/leads-store";
import {
  MAX_GUESTS,
  occasionOptions,
  PACKAGE_D_SESSIONS,
  site,
  type PackageDSession,
} from "@/lib/site-data";
import { containerClass } from "@/lib/ui";

const auspiciousPills = [
  { label: "12 Dec 2026", value: "2026-12-12" },
  { label: "18 Jan 2027", value: "2027-01-18" },
  { label: "05 Feb 2027", value: "2027-02-05" },
  { label: "19 Feb 2027", value: "2027-02-19" },
  { label: "12 Mar 2027", value: "2027-03-12" },
];

export function AvailabilityGate() {
  const {
    leadSession,
    setLeadSession,
    logoutLead,
    bookingId,
    guestCount,
    setGuestCount,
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
    packageAdded,
    removePackageFromCart,
    selectedAcOption,
    addPackageToCart,
    setProfileOpen,
    occasion: globalOccasion,
    setOccasion: setGlobalOccasion,
    loginNotice,
  } = useCart();

  // OTP Login form state
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [occasion, setOccasion] = useState<string>(occasionOptions[0]);
  const [guests, setGuests] = useState("300");

  const [otpRequested, setOtpRequested] = useState(false);
  const [pendingLoginId, setPendingLoginId] = useState<string | null>(null);
  const [smsDelivered, setSmsDelivered] = useState(true);
  const [otpInput, setOtpInput] = useState("");
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  // Availability check state
  const [checkingDate, setCheckingDate] = useState(false);
  const [availabilityError, setAvailabilityError] = useState<string | null>(null);

  const handleRequestOtp = async (e: FormEvent) => {
    e.preventDefault();
    const cleanedEmail = email.trim();
    if (!cleanedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanedEmail)) {
      setAuthError("Email ID is required. Please enter a valid Email address.");
      return;
    }
    const guestNum = Number.parseInt(guests, 10);
    if (!Number.isFinite(guestNum) || guestNum < 1 || guestNum > MAX_GUESTS) {
      setAuthError(`Maximum guest capacity is ${MAX_GUESTS}. Please enter between 1 and ${MAX_GUESTS}.`);
      return;
    }
    setAuthLoading(true);
    setAuthError(null);

    try {
      const res = await fetch("/api/auth/otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "request",
          name,
          phone,
          email,
          occasion,
          guests,
          bookingId: bookingId ?? undefined,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        bypassed?: boolean;
        lead?: PublicLeadProfile;
        loginId?: string;
        smsDelivered?: boolean;
        error?: string;
      };
      if (!res.ok || !data.ok) {
        setAuthError(data.error || "Unable to send OTP.");
        return;
      }
      if (data.bypassed && data.lead) {
        setLeadSession(data.lead);
        setOtpRequested(false);
        return;
      }
      setPendingLoginId(data.loginId ?? null);
      setSmsDelivered(Boolean(data.smsDelivered));
      setOtpRequested(true);
    } catch {
      setAuthError("Network error while requesting OTP.");
    } finally {
      setAuthLoading(false);
    }
  };

  const handleVerifyOtp = async (e: FormEvent) => {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError(null);

    try {
      const res = await fetch("/api/auth/otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "verify",
          phone,
          otp: otpInput,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        lead?: PublicLeadProfile;
        error?: string;
      };
      if (!res.ok || !data.ok || !data.lead) {
        setAuthError(data.error || "Invalid OTP code.");
        return;
      }
      setLeadSession(data.lead);
      setOtpRequested(false);
      setOtpInput("");
    } catch {
      setAuthError("Network error while verifying OTP.");
    } finally {
      setAuthLoading(false);
    }
  };

  const handleCheckDate = async (e?: FormEvent, overrideDate?: string) => {
    if (e) e.preventDefault();
    const targetDate = overrideDate ?? selectedDate;
    if (!targetDate || !leadSession?.otpVerified) return;

    const today = new Date().toISOString().split("T")[0];
    if (targetDate < today) {
      setAvailabilityError("Please select an upcoming event date.");
      return;
    }

    setCheckingDate(true);
    setAvailabilityError(null);

    try {
      const res = await fetch(
        `/api/availability?date=${encodeURIComponent(targetDate)}&loginId=${encodeURIComponent(leadSession.loginId)}`,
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
      } else if (selectedPackageCode !== "D" && selectedSlotId) {
        const stillAvailable = statuses.some(
          (s) => s.id === selectedSlotId && s.available,
        );
        if (!stillAvailable) {
          setSelectedSlotId(null);
        }
      }
    } catch {
      setAvailabilityError("Network error while checking date availability.");
    } finally {
      setCheckingDate(false);
    }
  };

  const handleChooseSlot = (slotId: ScheduleSlotId) => {
    setSelectedSlotId(slotId);
    if (selectedPackageCode === "D") {
      const sessionForSlot: PackageDSession =
        slotId === "B" ? "evening" : slotId === "C" ? "24hrs" : "morning";
      addPackageToCart("D", "with-ac", sessionForSlot);
    } else {
      addPackageToCart(slotId, selectedAcOption);
    }
  };

  const anyAvailable = slotStatuses.some((s) => s.available);

  return (
    <section id="availability" className="bg-cream py-20 sm:py-24">
      <div className={containerClass}>
        <div className="mx-auto max-w-4xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-ivory px-4 py-1.5 text-xs font-semibold tracking-[0.22em] text-gold-deep uppercase">
            <Sparkles className="size-3.5 text-gold-deep" />
            OTP Login &amp; Live Date Availability
          </span>
          <h2 className="font-display mt-4 text-3xl font-semibold tracking-tight text-forest sm:text-5xl">
            Check Availability for{" "}
            <span className="text-gold-deep">{site.shortName}</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            Quick one-time OTP login unlocks live hall availability. Available dates show in green and booked slots show in red.
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-4xl overflow-hidden rounded-3xl border border-gold/30 bg-ivory shadow-lux">
          {/* Header Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gold/20 bg-forest px-6 py-4 text-ivory sm:px-8">
            <div className="flex items-center gap-3">
              <span className="grid size-8 place-items-center rounded-full bg-gold text-xs font-bold text-forest-deep">
                {leadSession?.otpVerified ? <UserCheck className="size-4" /> : <Lock className="size-4" />}
              </span>
              <div>
                <h3 className="font-display text-xl font-semibold sm:text-2xl">
                  {leadSession?.otpVerified
                    ? `${getLeadGreeting(leadSession)}`
                    : "Login to Check Event Availability"}
                </h3>
                {leadSession?.otpVerified && (
                  <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-gold-soft">
                    <span>
                      Booking / Login ID: <span className="font-mono font-bold">{leadSession.loginId}</span> ·{" "}
                      {leadSession.isReturningUser ? "Registered Account" : "New Member"}
                    </span>
                    <label htmlFor="unlocked-occasion" className="inline-flex items-center gap-1.5 ml-1">
                      <span>· Occasion:</span>
                      <select
                        id="unlocked-occasion"
                        value={globalOccasion}
                        onChange={(e) => setGlobalOccasion(e.target.value)}
                        className="rounded border border-gold/40 bg-black/40 px-2 py-0.5 text-xs font-semibold text-white focus:border-gold focus:outline-none"
                      >
                        {occasionOptions.map((opt) => (
                          <option key={opt} value={opt} className="bg-forest-deep text-ivory">
                            {opt}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label htmlFor="unlocked-guests" className="inline-flex items-center gap-1.5 ml-1">
                      <span>· Guests (Max {MAX_GUESTS}):</span>
                      <input
                        id="unlocked-guests"
                        type="number"
                        min={1}
                        max={MAX_GUESTS}
                        value={guestCount}
                        onChange={(e) =>
                          setGuestCount(Number.parseInt(e.target.value, 10) || 1)
                        }
                        className="w-16 rounded border border-gold/40 bg-black/30 px-2 py-0.5 text-center font-bold text-white focus:border-gold focus:outline-none"
                      />
                    </label>
                  </div>
                )}
              </div>
            </div>

            {leadSession?.otpVerified ? (
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setProfileOpen(true)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-gold/50 bg-gold/20 px-3.5 py-1.5 text-xs font-bold text-gold-soft transition hover:bg-gold/30"
                >
                  <UserCheck className="size-3.5" />
                  Profile &amp; Past Bookings
                </button>
                <button
                  type="button"
                  onClick={() => void logoutLead()}
                  className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-black/20 px-3.5 py-1.5 text-xs font-semibold text-gold-soft transition hover:bg-white/10"
                >
                  <LogOut className="size-3.5" />
                  Switch User
                </button>
              </div>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-gold/20 px-3 py-1 text-xs font-semibold text-gold-soft uppercase">
                <Lock className="size-3" />
                Locked until OTP Login
              </span>
            )}
          </div>

          {/* BODY: GATE 1 — OTP LOGIN REQUIRED BEFORE CHECK AVAILABILITY */}
          {!leadSession?.otpVerified ? (
            <div className="p-6 sm:p-8">
              {loginNotice && (
                <div className="mb-4 flex items-center gap-2.5 rounded-2xl border border-amber-400 bg-amber-50 p-4 text-xs sm:text-sm font-semibold text-amber-950 shadow-sm">
                  <AlertCircle className="size-4 shrink-0 text-amber-700" />
                  <span>{loginNotice}</span>
                </div>
              )}

              <div className="mb-6 flex items-start gap-3 rounded-2xl border border-gold/30 bg-cream/70 p-4 text-sm text-forest">
                <Lock className="mt-0.5 size-4 shrink-0 text-gold-deep" />
                <p>
                  Enter your name, mobile number, occasion, and guest count to receive your Booking / Login ID and check live date availability. (Trial Mode: instant verification active.)
                </p>
              </div>

              {!otpRequested ? (
                <form onSubmit={handleRequestOtp} className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="login-name"
                      className="block text-xs font-semibold tracking-wide text-forest uppercase"
                    >
                      Your Name *
                    </label>
                    <input
                      id="login-name"
                      type="text"
                      required
                      placeholder="e.g. Ramesh Kumar"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-gold/30 bg-white px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-gold focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="login-phone"
                      className="block text-xs font-semibold tracking-wide text-forest uppercase"
                    >
                      Mobile Number (For OTP) *
                    </label>
                    <input
                      id="login-phone"
                      type="tel"
                      required
                      placeholder="10-digit mobile number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-gold/30 bg-white px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-gold focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="login-occasion"
                      className="block text-xs font-semibold tracking-wide text-forest uppercase"
                    >
                      Occasion *
                    </label>
                    <select
                      id="login-occasion"
                      value={occasion}
                      onChange={(e) => setOccasion(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-gold/30 bg-white px-4 py-3 text-sm text-ink focus:border-gold focus:outline-none"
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
                      htmlFor="login-guests"
                      className="block text-xs font-semibold tracking-wide text-forest uppercase"
                    >
                      No. of Guests * (Max {MAX_GUESTS})
                    </label>
                    <input
                      id="login-guests"
                      type="number"
                      min={1}
                      max={MAX_GUESTS}
                      required
                      value={guests}
                      onChange={(e) => {
                        const raw = e.target.value;
                        if (raw === "") {
                          setGuests("");
                          return;
                        }
                        const parsed = Number.parseInt(raw, 10);
                        if (!Number.isFinite(parsed)) return;
                        if (parsed > MAX_GUESTS) {
                          setGuests(String(MAX_GUESTS));
                          return;
                        }
                        setGuests(parsed < 1 ? "1" : String(parsed));
                      }}
                      className="mt-1.5 w-full rounded-xl border border-gold/30 bg-white px-4 py-3 text-sm text-ink focus:border-gold focus:outline-none"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="login-email"
                      className="block text-xs font-semibold tracking-wide text-forest uppercase"
                    >
                      Email ID *
                    </label>
                    <input
                      id="login-email"
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-gold/30 bg-white px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-gold focus:outline-none"
                    />
                  </div>

                  {authError && (
                    <div className="sm:col-span-2 flex items-center gap-2 rounded-xl border border-maroon/30 bg-maroon/5 p-3 text-xs font-medium text-maroon">
                      <AlertCircle className="size-4 shrink-0" />
                      <span>{authError}</span>
                    </div>
                  )}

                  <div className="sm:col-span-2 pt-2">
                    <button
                      type="submit"
                      disabled={authLoading}
                      className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gold px-7 text-sm font-bold tracking-wider text-forest-deep uppercase shadow-md transition hover:bg-gold-soft disabled:opacity-60"
                    >
                      <KeyRound className="size-4" />
                      {authLoading ? "Unlocking..." : "Login & Check Availability"}
                    </button>
                  </div>
                </form>
              ) : (
                <form onSubmit={handleVerifyOtp} className="space-y-4">
                  <div className="rounded-2xl border border-green-500/40 bg-green-50 p-4 text-sm text-green-900">
                    <p className="font-bold">
                      Booking / Login ID Reserved:{" "}
                      <span className="font-mono">{pendingLoginId}</span>
                    </p>
                    <p className="mt-1 text-xs">
                      {smsDelivered ? (
                        <>
                          Enter the 6-digit OTP sent via SMS to your mobile number{" "}
                          <strong>{phone}</strong>.
                        </>
                      ) : (
                        <>
                          6-digit OTP generated for <strong>{phone}</strong>. Check the Next.js server terminal or{" "}
                          <code>data/leads.json</code> to read the code until SMS keys are added.
                        </>
                      )}
                    </p>
                  </div>

                  <div>
                    <label
                      htmlFor="otp-code"
                      className="block text-xs font-semibold tracking-wide text-forest uppercase"
                    >
                      Enter 6-Digit OTP *
                    </label>
                    <input
                      id="otp-code"
                      type="text"
                      inputMode="numeric"
                      maxLength={6}
                      required
                      placeholder="6-digit OTP"
                      value={otpInput}
                      onChange={(e) => setOtpInput(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-gold/30 bg-white px-4 py-3 font-mono text-lg font-bold tracking-[0.25em] text-forest focus:border-gold focus:outline-none"
                    />
                  </div>

                  {authError && (
                    <div className="flex items-center gap-2 rounded-xl border border-maroon/30 bg-maroon/5 p-3 text-xs font-medium text-maroon">
                      <AlertCircle className="size-4 shrink-0" />
                      <span>{authError}</span>
                    </div>
                  )}

                  <div className="flex flex-wrap gap-3">
                    <button
                      type="submit"
                      disabled={authLoading}
                      className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-forest px-6 text-sm font-bold tracking-wider text-gold-soft uppercase transition hover:bg-forest-deep disabled:opacity-60"
                    >
                      <ShieldCheck className="size-4" />
                      {authLoading ? "Verifying..." : "Verify OTP & Unlock Availability"}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setOtpRequested(false);
                        setAuthError(null);
                      }}
                      className="inline-flex h-12 items-center justify-center rounded-xl border border-gold/30 bg-white px-5 text-xs font-semibold text-forest hover:bg-cream"
                    >
                      Edit Details
                    </button>
                  </div>
                </form>
              )}
            </div>
          ) : (
            /* GATE 2 — LOGGED IN: GREEN / RED DATE AVAILABILITY CHECKER */
            <div className="p-6 sm:p-8">
              <form
                onSubmit={(e) => void handleCheckDate(e)}
                className="grid gap-4 md:grid-cols-[1fr_auto]"
              >
                <div>
                  <label
                    htmlFor="avail-date"
                    className="block text-sm font-semibold tracking-wide text-forest uppercase"
                  >
                    Select Event Date *
                  </label>
                  <div className="mt-2">
                    <input
                      id="avail-date"
                      type="date"
                      required
                      onFocus={(e) => {
                        if (!e.currentTarget.min) {
                          e.currentTarget.min = new Date().toISOString().split("T")[0];
                        }
                      }}
                      value={selectedDate}
                      onChange={(e) => {
                        setSelectedDate(e.target.value);
                        setAvailabilityChecked(false);
                        setSlotStatuses([]);
                        setAvailabilityError(null);
                      }}
                      className="w-full rounded-xl border border-gold/30 bg-white px-4 py-3.5 text-sm font-medium text-ink focus:border-gold focus:outline-none"
                    />
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <span className="text-xs font-medium text-muted">Quick Muhurthams:</span>
                    {auspiciousPills.map((pill) => (
                      <button
                        key={pill.value}
                        type="button"
                        onClick={() => {
                          setSelectedDate(pill.value);
                          void handleCheckDate(undefined, pill.value);
                        }}
                        className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                          selectedDate === pill.value
                            ? "border-gold bg-gold font-bold text-forest-deep"
                            : "border-gold/30 bg-cream/70 text-forest hover:border-gold"
                        }`}
                      >
                        {pill.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-end">
                  <button
                    type="submit"
                    disabled={!selectedDate || checkingDate}
                    className="inline-flex h-[50px] w-full items-center justify-center gap-2 rounded-xl bg-gold px-7 text-sm font-bold tracking-wider text-forest-deep uppercase transition hover:bg-gold-soft disabled:opacity-60 md:w-auto"
                  >
                    <CalendarCheck2 className="size-4" />
                    {checkingDate ? "Checking..." : "Check Availability"}
                  </button>
                </div>
              </form>

              {availabilityError && (
                <div className="mt-5 flex items-center gap-2 rounded-xl border border-maroon/30 bg-maroon/5 p-3.5 text-sm text-maroon">
                  <AlertCircle className="size-4 shrink-0" />
                  <span>{availabilityError}</span>
                </div>
              )}

              {/* GREEN / RED AVAILABILITY RESULTS */}
              {availabilityChecked && (
                <div className="mt-6 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-gold/20 pt-5">
                    <p className="font-display text-xl font-bold text-forest">
                      Availability for {selectedDate}
                    </p>
                    <div className="flex items-center gap-3 text-xs font-bold uppercase">
                      <span className="inline-flex items-center gap-1.5 text-green-700">
                        <span className="size-2.5 rounded-full bg-green-600" />
                        Green = Available
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-red-700">
                        <span className="size-2.5 rounded-full bg-red-600" />
                        Red = Unavailable
                      </span>
                    </div>
                  </div>

                  {!(packageAdded && selectedPackageCode === "D") && (
                    <div className="grid gap-3 md:grid-cols-3">
                      {(packageAdded && selectedSlotId
                        ? slotStatuses.filter((s) => s.id === selectedSlotId)
                        : slotStatuses
                      ).map((slot) => {
                        const isSelected = Boolean(
                          packageAdded &&
                            selectedPackageCode !== "D" &&
                            selectedSlotId === slot.id &&
                            slot.available,
                        );
                        if (!slot.available) {
                          return (
                            <div
                              key={slot.id}
                              aria-disabled="true"
                              className="rounded-2xl border-2 border-red-400 bg-red-50 p-4 text-red-900 opacity-90"
                            >
                              <div className="flex items-center justify-between">
                                <span className="text-xs font-bold uppercase tracking-wider">
                                  {slot.packageCode}
                                </span>
                                <span className="inline-flex items-center gap-1 rounded-full bg-red-600 px-2.5 py-0.5 text-[11px] font-bold text-white uppercase">
                                  <XCircle className="size-3" />
                                  Unavailable
                                </span>
                              </div>
                              <p className="mt-2 font-display text-lg font-bold">
                                {slot.timing}
                              </p>
                              <p className="mt-1 text-xs text-red-800">
                                {slot.source === "manual_disabled"
                                  ? slot.adminNote || "Unavailable — Disabled by management."
                                  : "Already booked for this date."}
                              </p>
                            </div>
                          );
                        }

                        return (
                          <button
                            key={slot.id}
                            type="button"
                            onClick={() => handleChooseSlot(slot.id)}
                            className={`rounded-2xl border-2 p-4 text-left transition ${
                              isSelected
                                ? "border-gold bg-forest text-ivory shadow-lg ring-2 ring-gold/60"
                                : "border-green-400 bg-white text-green-950 hover:border-green-600 hover:bg-green-50/70"
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span
                                className={`text-xs font-bold uppercase tracking-wider ${
                                  isSelected ? "text-gold" : "text-green-900"
                                }`}
                              >
                                {slot.packageCode}
                              </span>
                              {isSelected ? (
                                <span className="inline-flex items-center gap-1 rounded-full bg-gold px-2.5 py-0.5 text-[11px] font-extrabold text-forest-deep uppercase shadow-sm">
                                  <Check className="size-3" />
                                  Selected
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1.5 rounded-full border border-green-500 bg-green-50 px-2.5 py-0.5 text-[11px] font-bold text-green-800 uppercase">
                                  <span className="size-2 rounded-full bg-green-600" />
                                  Available
                                </span>
                              )}
                            </div>
                            <p
                              className={`mt-2 font-display text-lg font-bold ${
                                isSelected ? "text-ivory" : "text-forest"
                              }`}
                            >
                              {slot.timing}
                            </p>
                            <p
                              className={`mt-1 text-xs font-medium ${
                                isSelected ? "text-gold-soft" : "text-green-700"
                              }`}
                            >
                              {isSelected
                                ? "Locked for your event · In Cart"
                                : "Click to lock slot & select package"}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {/* PACKAGE D AVAILABILITY CARD (Hall Rent Only: 8 Hrs ₹15k / 24 Hrs ₹30k) */}
                  {(!packageAdded || selectedPackageCode === "D") && (
                    <div className="rounded-2xl border-2 border-gold/45 bg-white p-4 sm:p-5 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <span className="text-xs font-bold tracking-wider text-gold-deep uppercase">
                            Package D · Hall Rent Only
                          </span>
                          <p className="font-display text-lg font-bold text-forest">
                            Rent Hall Only (8 Hrs ₹15,000 + GST · 24 Hrs ₹30,000 + GST)
                          </p>
                        </div>
                        {packageAdded && selectedPackageCode === "D" && (
                          <span className="rounded-full bg-green-600 px-3 py-1 text-[11px] font-bold text-white uppercase">
                            Package D Selected ✓
                          </span>
                        )}
                      </div>
                      <div className="grid gap-2.5 sm:grid-cols-3">
                        {(Object.keys(PACKAGE_D_SESSIONS) as PackageDSession[]).map(
                          (sessionKey) => {
                            const session = PACKAGE_D_SESSIONS[sessionKey];
                            const backingSlot = slotStatuses.find(
                              (s) => s.id === session.physicalSlotId,
                            );
                            const isOpen = backingSlot ? backingSlot.available : false;
                            const isPicked =
                              packageAdded &&
                              selectedPackageCode === "D" &&
                              packageDSession === sessionKey;
                            if (!isOpen) {
                              return (
                                <div
                                  key={sessionKey}
                                  className="rounded-xl border border-red-300 bg-red-50 p-3 text-xs text-red-900 opacity-85"
                                >
                                  <div className="flex items-center justify-between font-bold">
                                    <span>{session.shortLabel}</span>
                                    <span className="text-[11px] uppercase text-red-700">
                                      Unavailable
                                    </span>
                                  </div>
                                  <p className="mt-1 font-semibold">
                                    {session.displayPrice} + GST
                                  </p>
                                  <p className="text-[11px]">{session.timing}</p>
                                </div>
                              );
                            }
                            return (
                              <button
                                key={sessionKey}
                                type="button"
                                onClick={() =>
                                  addPackageToCart("D", "with-ac", sessionKey)
                                }
                                className={`rounded-xl border-2 p-3 text-left text-xs transition ${
                                  isPicked
                                    ? "border-gold bg-forest text-ivory shadow-md ring-2 ring-gold/60"
                                    : "border-green-400 bg-white text-green-950 hover:border-green-600 hover:bg-green-50/70"
                                }`}
                              >
                                <div className="flex items-center justify-between gap-2 font-bold">
                                  <span className={isPicked ? "text-gold" : "text-forest"}>
                                    {session.shortLabel}
                                  </span>
                                  {isPicked ? (
                                    <span className="inline-flex items-center gap-1 rounded-full bg-gold px-2 py-0.5 text-[10px] font-extrabold text-forest-deep uppercase">
                                      <Check className="size-2.5" />
                                      Selected
                                    </span>
                                  ) : (
                                    <span className="inline-flex items-center gap-1 rounded-full border border-green-500 bg-green-50 px-2 py-0.5 text-[10px] font-bold text-green-800 uppercase">
                                      <span className="size-1.5 rounded-full bg-green-600" />
                                      Available
                                    </span>
                                  )}
                                </div>
                                <p
                                  className={`mt-1 font-display text-base font-bold ${
                                    isPicked ? "text-ivory" : "text-forest"
                                  }`}
                                >
                                  {session.displayPrice} + GST
                                </p>
                                <p
                                  className={`text-[11px] ${
                                    isPicked ? "text-gold-soft" : "text-green-800"
                                  }`}
                                >
                                  {session.timing}
                                </p>
                              </button>
                            );
                          },
                        )}
                      </div>
                    </div>
                  )}

                  {anyAvailable && packageAdded && (selectedSlotId || selectedPackageCode === "D") ? (
                    <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-green-600/30 bg-forest p-4 text-ivory">
                      <p className="text-sm">
                        <strong>Date &amp; Slot Ready:</strong> {selectedDate} ·{" "}
                        {selectedPackageCode === "D"
                          ? `Package D (${PACKAGE_D_SESSIONS[packageDSession].shortLabel})`
                          : slotStatuses.find((s) => s.id === selectedSlotId)?.packageCode}
                      </p>
                      <div className="flex flex-wrap gap-2.5">
                        <button
                          type="button"
                          onClick={removePackageFromCart}
                          className="inline-flex items-center gap-2 rounded-full border border-gold/40 px-4 py-2.5 text-xs font-semibold text-gold-soft hover:bg-white/10"
                        >
                          Change Package
                        </button>
                        <a
                          href="#package"
                          className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-xs font-bold tracking-wider text-forest-deep uppercase hover:bg-gold-soft"
                        >
                          Next: Customize Add-Ons &amp; Menu
                          <ArrowRight className="size-3.5" />
                        </a>
                        <Link
                          href="/book"
                          className="inline-flex items-center gap-2 rounded-full border border-gold/40 px-4 py-2.5 text-xs font-semibold text-gold-soft hover:bg-white/10"
                        >
                          Go to Checkout
                        </Link>
                      </div>
                    </div>
                  ) : (
                    !anyAvailable && (
                      <div className="rounded-xl border border-red-300 bg-red-50 p-4 text-sm font-medium text-red-900">
                        All slots on {selectedDate} are unavailable. Please choose another date above.
                      </div>
                    )
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
