"use client";

import { useEffect, useState } from "react";
import {
  CalendarCheck2,
  CheckCircle2,
  History,
  LogOut,
  Mail,
  Phone,
  RefreshCw,
  ShieldCheck,
  User,
  X,
} from "lucide-react";
import { getLeadGreeting, useCart } from "@/components/cart-provider";
import type { StoredBooking } from "@/lib/bookings-store";

function getInitials(name?: string): string {
  const cleaned = (name ?? "").trim();
  if (!cleaned) return "BK";
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ""}${parts[parts.length - 1][0] ?? ""}`.toUpperCase();
}

export function ProfileDrawer() {
  const {
    profileOpen,
    setProfileOpen,
    leadSession,
    logoutLead,
    guestCount,
    bookingId,
  } = useCart();

  const [bookings, setBookings] = useState<StoredBooking[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!profileOpen || !leadSession?.otpVerified) return;
    let active = true;
    const params = new URLSearchParams();
    if (leadSession.phone) params.set("phone", leadSession.phone);
    if (leadSession.email) params.set("email", leadSession.email);

    queueMicrotask(() => {
      if (active) setLoading(true);
    });
    fetch(`/api/bookings?${params.toString()}`, { cache: "no-store" })
      .then((res) =>
        res.ok ? (res.json() as Promise<{ bookings?: StoredBooking[] }>) : null,
      )
      .then((data) => {
        if (!active) return;
        setBookings(data?.bookings ?? []);
      })
      .catch(() => {
        if (active) setBookings([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [profileOpen, leadSession?.otpVerified, leadSession?.phone, leadSession?.email]);

  const handleRefresh = async () => {
    if (!leadSession?.otpVerified) return;
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (leadSession.phone) params.set("phone", leadSession.phone);
      if (leadSession.email) params.set("email", leadSession.email);
      const res = await fetch(`/api/bookings?${params.toString()}`, {
        cache: "no-store",
      });
      if (res.ok) {
        const data = (await res.json()) as { bookings?: StoredBooking[] };
        setBookings(data.bookings ?? []);
      }
    } finally {
      setLoading(false);
    }
  };

  if (!profileOpen || !leadSession) return null;

  const initials = getInitials(leadSession.name);

  return (
    <div
      className="fixed inset-0 z-[105] flex justify-end bg-black/60 print:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Customer Profile & Previous Bookings"
    >
      <div className="flex h-full w-full max-w-md flex-col bg-ivory shadow-2xl">
        {/* Profile Header */}
        <div className="flex items-center justify-between border-b border-gold/25 bg-forest px-6 py-5 text-ivory">
          <div className="flex items-center gap-3">
            <div className="grid size-11 shrink-0 place-items-center rounded-full border-2 border-gold bg-gold/20 font-display text-lg font-bold text-gold-soft shadow-sm">
              {initials || <User className="size-5" />}
            </div>
            <div>
              <h2 className="font-display text-xl font-bold leading-tight">
                {getLeadGreeting(leadSession)}
              </h2>
              <p className="text-xs font-mono text-gold-soft">
                ID: {bookingId || leadSession.loginId} ·{" "}
                {leadSession.isReturningUser ? "Registered Account" : "New Member"}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setProfileOpen(false)}
            className="grid size-9 place-items-center rounded-full border border-white/20 text-ivory hover:bg-white/10"
            aria-label="Close profile panel"
          >
            <X className="size-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {/* Customer Details Card */}
          <div className="rounded-2xl border border-gold/30 bg-white p-4 space-y-2 text-xs shadow-sm">
            <div className="flex items-center justify-between border-b border-gold/15 pb-2">
              <span className="font-bold tracking-wider text-gold-deep uppercase">
                Verified Profile
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-2.5 py-0.5 text-[11px] font-bold text-green-800">
                <ShieldCheck className="size-3" />
                Active
              </span>
            </div>
            <p className="flex items-center gap-2 text-forest font-semibold">
              <Phone className="size-3.5 text-gold-deep" />
              {leadSession.phone}
            </p>
            {leadSession.email && (
              <p className="flex items-center gap-2 text-forest font-semibold">
                <Mail className="size-3.5 text-gold-deep" />
                {leadSession.email}
              </p>
            )}
            <p className="text-muted">
              Occasion: <strong className="text-forest">{leadSession.occasion}</strong> · Guests:{" "}
              <strong className="text-forest">{guestCount}</strong>
            </p>
          </div>

          {/* Previous Bookings History */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="flex items-center gap-2 font-display text-xl font-bold text-forest">
                <History className="size-4 text-gold-deep" />
                Previous Bookings ({bookings.length})
              </h3>
              <button
                type="button"
                onClick={() => void handleRefresh()}
                className="inline-flex items-center gap-1 rounded-full border border-gold/30 bg-white px-3 py-1 text-[11px] font-bold text-forest hover:bg-cream"
              >
                <RefreshCw className={`size-3 ${loading ? "animate-spin" : ""}`} />
                Refresh
              </button>
            </div>

            {loading ? (
              <div className="rounded-2xl border border-gold/25 bg-white p-6 text-center text-xs text-muted">
                Loading your booking history...
              </div>
            ) : bookings.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-gold/40 bg-white p-6 text-center">
                <CalendarCheck2 className="mx-auto size-8 text-gold-deep/60" />
                <p className="mt-2 font-display text-lg font-semibold text-forest">
                  No past bookings yet
                </p>
                <p className="mt-1 text-xs leading-5 text-muted">
                  Confirmed bookings linked to your phone number or email ID are saved here automatically whenever you log in.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {bookings.map((b) => (
                  <div
                    key={b.bookingId}
                    className="rounded-2xl border border-gold/30 bg-white p-4 shadow-sm space-y-2 text-xs"
                  >
                    <div className="flex items-center justify-between gap-2 border-b border-gold/15 pb-2">
                      <span className="rounded bg-forest px-2 py-0.5 font-mono text-[11px] font-bold text-gold-soft">
                        {b.bookingId}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-2 py-0.5 text-[11px] font-bold text-green-800">
                        <CheckCircle2 className="size-3" />
                        Confirmed
                      </span>
                    </div>

                    <p className="font-bold text-forest">{b.packageName}</p>
                    <p className="text-muted">
                      Event Date: <strong className="text-forest">{b.date}</strong> ·{" "}
                      {b.guests} Guests
                    </p>
                    <p className="text-muted">{b.scheduleLabel}</p>
                    {b.menuSelection && (
                      <p className="text-muted">Meal Plan: {b.menuSelection}</p>
                    )}
                    {b.transactionRef && (
                      <p className="font-mono text-[11px] text-gold-deep font-semibold">
                        UTR: {b.transactionRef}
                      </p>
                    )}

                    <div className="flex items-center justify-between border-t border-gold/15 pt-2">
                      <span className="font-semibold text-muted">Total Paid / Billed</span>
                      <span className="font-display text-base font-bold text-gold-deep">
                        {b.paymentAmount}
                      </span>
                    </div>

                    {b.acceptedTerms && b.acceptedTerms.length > 0 && (
                      <div className="rounded-lg border border-green-300 bg-green-50 px-2.5 py-1 text-[11px] font-semibold text-green-900">
                        ✓ All {b.acceptedTerms.length} Mandatory Terms Accepted
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-gold/25 bg-white p-5">
          <button
            type="button"
            onClick={() => {
              setProfileOpen(false);
              void logoutLead();
            }}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-gold/40 bg-ivory px-4 py-3 text-xs font-bold tracking-wider text-forest uppercase hover:bg-cream"
          >
            <LogOut className="size-4 text-gold-deep" />
            Switch User / Sign Out
          </button>
        </div>
      </div>
    </div>
  );
}
