"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  CalendarCog,
  CheckCircle2,
  Download,
  Lock,
  Mail,
  PhoneCall,
  Power,
  PowerOff,
  Receipt,
  RefreshCw,
  RotateCcw,
  Search,
  ShieldCheck,
  Unlock,
  Users,
  XCircle,
} from "lucide-react";
import type {
  ScheduleSlotId,
  SlotAvailabilityStatus,
  StoredBooking,
} from "@/lib/bookings-store";
import type { PublicLeadProfile } from "@/lib/leads-store";
import type { StoredInquiry } from "@/lib/notifications";
import type { SlotOverrideRecord } from "@/lib/slot-overrides-store";
import { containerClass } from "@/lib/ui";

type AdminTab = "slots" | "bookings" | "incomplete" | "all" | "inquiries";

interface LeadsApiResponse {
  total: number;
  incompleteCount: number;
  completedCount: number;
  leads: PublicLeadProfile[];
}

interface BookingsApiResponse {
  total: number;
  bookings: StoredBooking[];
}

interface InquiriesApiResponse {
  total: number;
  inquiries: StoredInquiry[];
}

interface AdminSlotsApiResponse {
  date: string | null;
  overrides: SlotOverrideRecord[];
  dateStatuses: SlotAvailabilityStatus[];
}

function formatInr(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function AdminPortal() {
  const [tab, setTab] = useState<AdminTab>("slots");
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);

  const [bookingsData, setBookingsData] = useState<BookingsApiResponse | null>(null);
  const [leadsData, setLeadsData] = useState<LeadsApiResponse | null>(null);
  const [inquiriesData, setInquiriesData] = useState<InquiriesApiResponse | null>(null);

  // Manual Slot Availability Controls
  const [manageDate, setManageDate] = useState("");
  const [slotNote, setSlotNote] = useState("");
  const [slotsData, setSlotsData] = useState<AdminSlotsApiResponse | null>(null);
  const [slotBusy, setSlotBusy] = useState<string | null>(null);
  const [slotMessage, setSlotMessage] = useState<string | null>(null);

  useEffect(() => {
    queueMicrotask(() => {
      setManageDate((prev) => prev || new Date().toISOString().slice(0, 10));
    });
  }, []);

  const fetchAllData = useCallback(
    async (activeDate: string, leadFilter: "incomplete" | "all") => {
      setLoading(true);
      try {
        const [bRes, lRes, iRes, sRes] = await Promise.all([
          fetch("/api/bookings", { cache: "no-store" }),
          fetch(`/api/leads?filter=${leadFilter}`, { cache: "no-store" }),
          fetch("/api/inquiries", { cache: "no-store" }),
          fetch(`/api/admin/slots?date=${encodeURIComponent(activeDate)}`, {
            cache: "no-store",
          }),
        ]);
        if (bRes.ok) setBookingsData((await bRes.json()) as BookingsApiResponse);
        if (lRes.ok) setLeadsData((await lRes.json()) as LeadsApiResponse);
        if (iRes.ok) setInquiriesData((await iRes.json()) as InquiriesApiResponse);
        if (sRes.ok) setSlotsData((await sRes.json()) as AdminSlotsApiResponse);
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  useEffect(() => {
    let active = true;
    const leadFilter = tab === "incomplete" ? "incomplete" : "all";
    Promise.all([
      fetch("/api/bookings", { cache: "no-store" }).then((r) =>
        r.ok ? (r.json() as Promise<BookingsApiResponse>) : null,
      ),
      fetch(`/api/leads?filter=${leadFilter}`, { cache: "no-store" }).then((r) =>
        r.ok ? (r.json() as Promise<LeadsApiResponse>) : null,
      ),
      fetch("/api/inquiries", { cache: "no-store" }).then((r) =>
        r.ok ? (r.json() as Promise<InquiriesApiResponse>) : null,
      ),
      fetch(`/api/admin/slots?date=${encodeURIComponent(manageDate)}`, {
        cache: "no-store",
      }).then((r) => (r.ok ? (r.json() as Promise<AdminSlotsApiResponse>) : null)),
    ])
      .then(([bJson, lJson, iJson, sJson]) => {
        if (!active) return;
        if (bJson) setBookingsData(bJson);
        if (lJson) setLeadsData(lJson);
        if (iJson) setInquiriesData(iJson);
        if (sJson) setSlotsData(sJson);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [manageDate, tab]);

  const handleToggleSlot = async (
    targetDate: string,
    slotId: ScheduleSlotId | "ALL",
    nextState: "disabled" | "enabled" | "auto",
  ) => {
    setSlotBusy(`${targetDate}#${slotId}`);
    setSlotMessage(null);
    try {
      const res = await fetch("/api/admin/slots", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          date: targetDate,
          slotId,
          state: nextState,
          note: slotNote,
        }),
      });
      const json = (await res.json()) as AdminSlotsApiResponse & { error?: string };
      if (!res.ok) {
        setSlotMessage(json.error || "Failed to update slot availability.");
        return;
      }
      if (targetDate === manageDate) {
        setSlotsData(json);
      } else {
        setSlotsData((prev) =>
          prev ? { ...prev, overrides: json.overrides } : json,
        );
      }
      setSlotMessage(
        `Updated ${targetDate} (${slotId === "ALL" ? "All Slots" : `Slot ${slotId}`}) → ${nextState.toUpperCase()}. Changes are live on the customer website.`,
      );
    } finally {
      setSlotBusy(null);
    }
  };

  const q = searchQuery.trim().toLowerCase();

  const filteredBookings = useMemo(() => {
    const list = bookingsData?.bookings ?? [];
    if (!q) return list;
    return list.filter((b) =>
      [
        b.bookingId,
        b.loginId,
        b.transactionRef,
        b.customerName,
        b.phone,
        b.email,
        b.gstNumber,
        b.eventType,
        b.date,
        b.packageName,
        b.specialRequests,
      ]
        .filter(Boolean)
        .some((val) => String(val).toLowerCase().includes(q)),
    );
  }, [bookingsData, q]);

  const filteredLeads = useMemo(() => {
    const list = leadsData?.leads ?? [];
    if (!q) return list;
    return list.filter((l) =>
      [
        l.loginId,
        l.bookingId,
        l.name,
        l.phone,
        l.email,
        l.occasion,
        l.selectedDate,
        l.packageLabel,
        l.specialRequests,
      ]
        .filter(Boolean)
        .some((val) => String(val).toLowerCase().includes(q)),
    );
  }, [leadsData, q]);

  const filteredInquiries = useMemo(() => {
    const list = inquiriesData?.inquiries ?? [];
    if (!q) return list;
    return list.filter((inq) =>
      [
        inq.inquiryId,
        inq.customerName,
        inq.phone,
        inq.email,
        inq.eventDate,
        inq.eventType,
        inq.cateringChoice,
        inq.additionalFood,
        inq.specialRequests,
      ]
        .filter(Boolean)
        .some((val) => String(val).toLowerCase().includes(q)),
    );
  }, [inquiriesData, q]);

  const csvHref =
    tab === "bookings"
      ? "/api/bookings?format=csv"
      : `/api/leads?filter=${tab === "incomplete" ? "incomplete" : "all"}&format=csv`;

  return (
    <div className="min-h-screen bg-ivory pt-28 pb-20">
      <div className={containerClass}>
        {/* Top Admin Banner */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gold/25 pb-6">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-forest px-3.5 py-1 text-xs font-bold tracking-wider text-gold-soft uppercase">
              <ShieldCheck className="size-3.5" />
              Mandapam Admin Portal
            </span>
            <h1 className="font-display mt-2 text-3xl font-bold text-forest sm:text-4xl">
              Slot Controls, Bookings &amp; Enquiry Management
            </h1>
            <p className="mt-1 text-sm text-muted">
              Control live website slot availability (Enable / Disable dates &amp; slots) and view every Booking, Lead, Guest Count, Menu Selection, UTR, GST, Terms Acceptance, and Contact Inquiry.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-white px-4 py-2 text-xs font-semibold text-forest hover:bg-cream"
            >
              View Customer Site
            </Link>
            <button
              type="button"
              onClick={() =>
                void fetchAllData(
                  manageDate,
                  tab === "incomplete" ? "incomplete" : "all",
                )
              }
              className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white px-4 py-2 text-xs font-bold text-forest hover:bg-cream"
            >
              <RefreshCw className={`size-3.5 ${loading ? "animate-spin" : ""}`} />
              Refresh All
            </button>
            {(tab === "bookings" || tab === "incomplete" || tab === "all") && (
              <a
                href={csvHref}
                className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2 text-xs font-bold text-forest-deep uppercase hover:bg-gold-soft"
              >
                <Download className="size-3.5" />
                Export CSV
              </a>
            )}
          </div>
        </div>

        {/* KPI Cards */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-gold/30 bg-white p-5 shadow-sm">
            <p className="text-xs font-bold text-gold-deep uppercase">
              Manual Slot Overrides
            </p>
            <p className="font-display mt-1 text-3xl font-bold text-forest">
              {slotsData?.overrides.length ?? 0}
            </p>
            <p className="mt-1 text-[11px] text-muted">
              Active enables / disables reflected live
            </p>
          </div>
          <div className="rounded-2xl border border-green-300 bg-green-50 p-5">
            <p className="text-xs font-bold text-green-800 uppercase">
              Confirmed Customer Orders
            </p>
            <p className="font-display mt-1 text-3xl font-bold text-green-900">
              {bookingsData?.total ?? 0}
            </p>
            <p className="mt-1 text-[11px] text-green-800">
              With UTR IDs &amp; 5/5 Terms Accepted
            </p>
          </div>
          <div className="rounded-2xl border border-amber-300 bg-amber-50 p-5">
            <p className="text-xs font-bold text-amber-800 uppercase">
              Incomplete Leads (Call List)
            </p>
            <p className="font-display mt-1 text-3xl font-bold text-amber-900">
              {leadsData?.incompleteCount ?? 0}
            </p>
            <p className="mt-1 text-[11px] text-amber-800">
              Pending checkout follow-ups
            </p>
          </div>
          <div className="rounded-2xl border border-gold/25 bg-white p-5">
            <p className="text-xs font-bold text-muted uppercase">
              Contact Form Inquiries
            </p>
            <p className="font-display mt-1 text-3xl font-bold text-forest">
              {inquiriesData?.total ?? 0}
            </p>
            <p className="mt-1 text-[11px] text-muted">
              Total Logins: {leadsData?.total ?? 0}
            </p>
          </div>
        </div>

        {/* Portal Tabs + Search */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setTab("slots")}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition ${
                tab === "slots"
                  ? "bg-forest text-gold-soft shadow-sm"
                  : "border border-gold/30 bg-white text-forest hover:bg-cream"
              }`}
            >
              <CalendarCog className="size-3.5" />
              Slot Availability Control ({slotsData?.overrides.length ?? 0})
            </button>
            <button
              type="button"
              onClick={() => setTab("bookings")}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition ${
                tab === "bookings"
                  ? "bg-forest text-gold-soft shadow-sm"
                  : "border border-gold/30 bg-white text-forest hover:bg-cream"
              }`}
            >
              <Receipt className="size-3.5" />
              Confirmed Bookings ({bookingsData?.total ?? 0})
            </button>
            <button
              type="button"
              onClick={() => setTab("incomplete")}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition ${
                tab === "incomplete"
                  ? "bg-forest text-gold-soft shadow-sm"
                  : "border border-gold/30 bg-white text-forest hover:bg-cream"
              }`}
            >
              <AlertTriangle className="size-3.5" />
              Incomplete Leads ({leadsData?.incompleteCount ?? 0})
            </button>
            <button
              type="button"
              onClick={() => setTab("all")}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition ${
                tab === "all"
                  ? "bg-forest text-gold-soft shadow-sm"
                  : "border border-gold/30 bg-white text-forest hover:bg-cream"
              }`}
            >
              <Users className="size-3.5" />
              All Logins ({leadsData?.total ?? 0})
            </button>
            <button
              type="button"
              onClick={() => setTab("inquiries")}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition ${
                tab === "inquiries"
                  ? "bg-forest text-gold-soft shadow-sm"
                  : "border border-gold/30 bg-white text-forest hover:bg-cream"
              }`}
            >
              <Mail className="size-3.5" />
              Contact Inquiries ({inquiriesData?.total ?? 0})
            </button>
          </div>

          {tab !== "slots" && (
            <div className="relative w-full sm:w-72">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search name, phone, ID, UTR..."
                className="w-full rounded-full border border-gold/35 bg-white py-2 pr-4 pl-10 text-xs text-ink placeholder:text-muted/70 focus:border-gold focus:outline-none"
              />
            </div>
          )}
        </div>

        {/* SECTION 1: MANUAL SLOT AVAILABILITY MANAGER */}
        {tab === "slots" && (
          <div className="mt-6 space-y-6">
            <div className="rounded-3xl border border-gold/35 bg-white p-6 shadow-sm sm:p-8 space-y-6">
              <div className="flex flex-wrap items-end justify-between gap-4 border-b border-gold/20 pb-5">
                <div className="grid gap-4 sm:grid-cols-2 flex-1">
                  <div>
                    <label
                      htmlFor="admin-slot-date"
                      className="block text-xs font-bold tracking-wider text-forest uppercase"
                    >
                      Select Date to Manage Availability *
                    </label>
                    <input
                      id="admin-slot-date"
                      type="date"
                      value={manageDate}
                      onChange={(e) => setManageDate(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-gold/35 bg-ivory px-4 py-2.5 text-sm font-semibold text-forest focus:border-gold focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="admin-slot-note"
                      className="block text-xs font-bold tracking-wider text-forest uppercase"
                    >
                      Reason / Admin Note (Shown When Disabled)
                    </label>
                    <input
                      id="admin-slot-note"
                      type="text"
                      placeholder="e.g. Offline Temple Booking / Hall Maintenance"
                      value={slotNote}
                      onChange={(e) => setSlotNote(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-gold/35 bg-ivory px-4 py-2.5 text-sm text-ink focus:border-gold focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    disabled={Boolean(slotBusy)}
                    onClick={() => void handleToggleSlot(manageDate, "ALL", "disabled")}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-red-600 px-4 py-2.5 text-xs font-bold text-white uppercase hover:bg-red-700 disabled:opacity-50"
                  >
                    <PowerOff className="size-3.5" />
                    Disable Full Date
                  </button>
                  <button
                    type="button"
                    disabled={Boolean(slotBusy)}
                    onClick={() => void handleToggleSlot(manageDate, "ALL", "enabled")}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-green-700 px-4 py-2.5 text-xs font-bold text-white uppercase hover:bg-green-800 disabled:opacity-50"
                  >
                    <Power className="size-3.5" />
                    Enable Full Date
                  </button>
                  <button
                    type="button"
                    disabled={Boolean(slotBusy)}
                    onClick={() => void handleToggleSlot(manageDate, "ALL", "auto")}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-gold/40 bg-cream px-4 py-2.5 text-xs font-bold text-forest uppercase hover:bg-gold/20 disabled:opacity-50"
                  >
                    <RotateCcw className="size-3.5" />
                    Reset to Auto
                  </button>
                </div>
              </div>

              {slotMessage && (
                <div className="rounded-xl border border-green-400 bg-green-50 px-4 py-3 text-xs font-semibold text-green-900">
                  {slotMessage}
                </div>
              )}

              {/* Live 3 Slot Cards for manageDate */}
              <div className="grid gap-4 md:grid-cols-3">
                {(slotsData?.dateStatuses ?? []).map((slot) => {
                  const busy = slotBusy === `${manageDate}#${slot.id}`;
                  const sourceLabel =
                    slot.source === "manual_disabled"
                      ? "Manually Disabled (Admin)"
                      : slot.source === "manual_enabled"
                        ? "Manually Force-Enabled"
                        : slot.source === "booked"
                          ? "Booked Online (Locked)"
                          : "Open (Auto)";

                  return (
                    <div
                      key={slot.id}
                      className={`flex flex-col justify-between rounded-2xl border-2 p-5 transition ${
                        slot.available
                          ? "border-green-500 bg-green-50/80 text-green-950"
                          : "border-red-400 bg-red-50/90 text-red-950"
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-xs font-bold uppercase">
                            Slot {slot.id} · {slot.packageCode}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold text-white uppercase ${
                              slot.available ? "bg-green-700" : "bg-red-600"
                            }`}
                          >
                            {slot.available ? (
                              <>
                                <CheckCircle2 className="size-3" />
                                Enabled (Green)
                              </>
                            ) : (
                              <>
                                <XCircle className="size-3" />
                                Disabled (Red)
                              </>
                            )}
                          </span>
                        </div>

                        <p className="font-display mt-2 text-xl font-bold">
                          {slot.timing}
                        </p>
                        <p className="mt-1 text-xs font-semibold opacity-85">
                          Status: {sourceLabel}
                        </p>
                        {slot.adminNote && (
                          <p className="mt-1 rounded bg-white/70 px-2 py-1 text-[11px] font-medium">
                            Note: {slot.adminNote}
                          </p>
                        )}
                      </div>

                      <div className="mt-4 flex flex-wrap gap-2 border-t border-black/10 pt-3">
                        {slot.available ? (
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() =>
                              void handleToggleSlot(manageDate, slot.id, "disabled")
                            }
                            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-red-600 px-3 py-2 text-xs font-bold text-white uppercase hover:bg-red-700 disabled:opacity-50"
                          >
                            <Lock className="size-3.5" />
                            Disable Slot
                          </button>
                        ) : (
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() =>
                              void handleToggleSlot(manageDate, slot.id, "enabled")
                            }
                            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-green-700 px-3 py-2 text-xs font-bold text-white uppercase hover:bg-green-800 disabled:opacity-50"
                          >
                            <Unlock className="size-3.5" />
                            Enable Slot
                          </button>
                        )}
                        {(slot.source === "manual_disabled" ||
                          slot.source === "manual_enabled") && (
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() =>
                              void handleToggleSlot(manageDate, slot.id, "auto")
                            }
                            className="rounded-xl border border-black/20 bg-white px-3 py-2 text-xs font-bold text-forest hover:bg-ivory disabled:opacity-50"
                          >
                            Auto
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Active Manual Overrides List */}
            <div className="rounded-3xl border border-gold/30 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="font-display text-2xl font-bold text-forest">
                All Active Manual Slot Overrides ({slotsData?.overrides.length ?? 0})
              </h2>
              <p className="mt-1 text-xs text-muted">
                Every date &amp; slot overridden here immediately controls the Green / Red cards shown to visitors on the main booking site.
              </p>

              {!slotsData || slotsData.overrides.length === 0 ? (
                <div className="mt-4 rounded-2xl border border-dashed border-gold/35 bg-ivory p-6 text-center text-xs text-muted">
                  No manual slot overrides set yet. Pick any date above and click &ldquo;Disable Slot&rdquo; or &ldquo;Enable Slot&rdquo;.
                </div>
              ) : (
                <div className="mt-4 divide-y divide-gold/15 rounded-2xl border border-gold/25 bg-ivory/60">
                  {slotsData.overrides.map((ov) => (
                    <div
                      key={ov.id}
                      className="flex flex-wrap items-center justify-between gap-3 p-4 text-xs"
                    >
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-mono font-bold text-forest">
                          {ov.date}
                        </span>
                        <span className="rounded bg-white border border-gold/30 px-2 py-0.5 font-bold text-forest">
                          Slot {ov.slotId}
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 font-bold text-white uppercase ${
                            ov.state === "disabled" ? "bg-red-600" : "bg-green-700"
                          }`}
                        >
                          {ov.state === "disabled"
                            ? "Disabled (Red)"
                            : "Enabled (Green)"}
                        </span>
                        {ov.note && <span className="text-muted">· {ov.note}</span>}
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            void handleToggleSlot(
                              ov.date,
                              ov.slotId,
                              ov.state === "disabled" ? "enabled" : "disabled",
                            )
                          }
                          className="rounded-full border border-gold/40 bg-white px-3 py-1 font-bold text-forest hover:bg-cream"
                        >
                          Switch to {ov.state === "disabled" ? "Enable" : "Disable"}
                        </button>
                        <button
                          type="button"
                          onClick={() => void handleToggleSlot(ov.date, ov.slotId, "auto")}
                          className="rounded-full border border-red-300 bg-white px-3 py-1 font-bold text-red-700 hover:bg-red-50"
                        >
                          Clear Override
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* SECTION 2: CONFIRMED BOOKINGS DB */}
        {tab === "bookings" && (
          <div className="mt-6 space-y-4">
            {loading ? (
              <div className="rounded-2xl border border-gold/25 bg-white p-10 text-center text-sm text-muted">
                Loading confirmed bookings...
              </div>
            ) : filteredBookings.length === 0 ? (
              <div className="rounded-2xl border border-gold/25 bg-white p-10 text-center text-sm text-muted">
                No matching confirmed bookings found.
              </div>
            ) : (
              filteredBookings.map((b) => (
                <div
                  key={b.bookingId}
                  className="rounded-2xl border border-gold/30 bg-white p-6 shadow-sm"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-gold/15 pb-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-md bg-forest px-2.5 py-0.5 font-mono text-xs font-bold text-gold-soft">
                          Booking ID: {b.bookingId}
                        </span>
                        {b.transactionRef && (
                          <span className="rounded-md bg-cream px-2.5 py-0.5 font-mono text-xs font-bold text-forest border border-gold/30">
                            UTR: {b.transactionRef}
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-bold text-green-800 uppercase">
                          <CheckCircle2 className="size-3" />
                          Confirmed
                        </span>
                      </div>
                      <h2 className="font-display mt-2 text-2xl font-bold text-forest">
                        {b.customerName}
                      </h2>
                      <p className="text-xs text-muted">
                        Occasion: <strong>{b.eventType}</strong> · Guests:{" "}
                        <strong>{b.guests}</strong> ·{" "}
                        {b.gstNumber ? `GSTIN: ${b.gstNumber} · ` : ""}
                        Booked: {new Date(b.createdAt).toLocaleString("en-IN")}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <a
                        href={`tel:${b.phone}`}
                        className="inline-flex items-center gap-1.5 rounded-full bg-forest px-4 py-2 text-xs font-bold text-gold-soft hover:bg-forest-deep"
                      >
                        <PhoneCall className="size-3.5" />
                        {b.phone}
                      </a>
                      {b.email && (
                        <a
                          href={`mailto:${b.email}`}
                          className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-ivory px-4 py-2 text-xs font-semibold text-forest hover:bg-cream"
                        >
                          <Mail className="size-3.5 text-gold-deep" />
                          {b.email}
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="mt-4 grid gap-4 text-xs sm:grid-cols-2 lg:grid-cols-4">
                    <div>
                      <span className="font-bold text-muted uppercase">Event Date &amp; Schedule</span>
                      <p className="mt-1 font-semibold text-forest">{b.date}</p>
                      <p className="mt-0.5 text-muted">{b.scheduleLabel}</p>
                    </div>
                    <div>
                      <span className="font-bold text-muted uppercase">Package &amp; Menu</span>
                      <p className="mt-1 font-semibold text-forest">{b.packageName}</p>
                      {(b.menuSelection || b.breakfastChoice) && (
                        <p className="mt-0.5 text-muted">
                          {[b.menuSelection, b.breakfastChoice].filter(Boolean).join(" · ")}
                        </p>
                      )}
                      {b.menuCustomizations &&
                        Object.keys(b.menuCustomizations).length > 0 && (
                          <div className="mt-1 space-y-0.5 text-[11px] text-forest">
                            {Object.entries(b.menuCustomizations).map(([k, v]) => (
                              <p key={k}>
                                {k}: <strong>{v}</strong>
                              </p>
                            ))}
                          </div>
                        )}
                    </div>
                    <div>
                      <span className="font-bold text-muted uppercase">Add-Ons Selected</span>
                      {b.addOns && b.addOns.length > 0 ? (
                        <div className="mt-1 space-y-0.5 text-forest">
                          {b.addOns.map((a) => (
                            <p key={a.id}>
                              {a.title} ({a.priceLabel})
                            </p>
                          ))}
                        </div>
                      ) : (
                        <p className="mt-1 text-muted">None</p>
                      )}
                    </div>
                    <div>
                      <span className="font-bold text-muted uppercase">Checkout Total</span>
                      <p className="mt-1 text-sm font-bold text-gold-deep">
                        {b.paymentAmount}
                      </p>
                      <p className="mt-0.5 text-muted">
                        Base {formatInr(b.baseAmount)} + GST {formatInr(b.gstAmount)} + Deposit{" "}
                        {formatInr(b.refundableDeposit ?? 100000)}
                      </p>
                    </div>
                  </div>
                  {b.specialRequests && (
                    <div className="mt-3 rounded-xl border border-gold/20 bg-ivory px-3.5 py-2 text-xs text-forest">
                      <strong>Special Notes / Requests:</strong> {b.specialRequests}
                    </div>
                  )}
                  {b.acceptedTerms && b.acceptedTerms.length > 0 && (
                    <div className="mt-2 inline-flex items-center gap-1.5 rounded-lg border border-green-400 bg-green-50 px-3 py-1 text-[11px] font-bold text-green-900">
                      <CheckCircle2 className="size-3.5 text-green-700" />
                      All {b.acceptedTerms.length} Terms &amp; Conditions Accepted
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        )}

        {/* SECTION 3 & 4: PENDING / ALL LEADS DB */}
        {(tab === "incomplete" || tab === "all") && (
          <div className="mt-6 space-y-4">
            {loading ? (
              <div className="rounded-2xl border border-gold/25 bg-white p-10 text-center text-sm text-muted">
                Loading customer leads...
              </div>
            ) : filteredLeads.length === 0 ? (
              <div className="rounded-2xl border border-gold/25 bg-white p-10 text-center text-sm text-muted">
                No lead records found for this filter.
              </div>
            ) : (
              filteredLeads.map((lead) => {
                const isDone = lead.status === "completed";
                return (
                  <div
                    key={lead.loginId}
                    className="rounded-2xl border border-gold/25 bg-white p-5 shadow-sm"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4 border-b border-gold/15 pb-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-md bg-forest px-2.5 py-0.5 font-mono text-xs font-bold text-gold-soft">
                            ID: {lead.bookingId || lead.loginId}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold uppercase ${
                              isDone
                                ? "bg-green-100 text-green-800"
                                : "bg-amber-100 text-amber-900"
                            }`}
                          >
                            {isDone ? (
                              <CheckCircle2 className="size-3" />
                            ) : (
                              <AlertTriangle className="size-3" />
                            )}
                            {lead.status.replace("_", " ")}
                          </span>
                        </div>
                        <h2 className="font-display mt-2 text-2xl font-bold text-forest">
                          {lead.name || "Unnamed Visitor"}
                        </h2>
                        <p className="text-xs text-muted">
                          Occasion: <strong>{lead.occasion || "—"}</strong> · Guests:{" "}
                          <strong>{lead.guests || "—"}</strong> ·{" "}
                          {lead.email ? `${lead.email} · ` : ""}
                          Updated: {new Date(lead.updatedAt).toLocaleString("en-IN")}
                        </p>
                      </div>
                      <a
                        href={`tel:${lead.phone}`}
                        className="inline-flex items-center gap-2 rounded-full bg-forest px-4 py-2 text-xs font-bold text-gold-soft hover:bg-forest-deep"
                      >
                        <PhoneCall className="size-3.5" />
                        Call {lead.phone}
                      </a>
                    </div>

                    <div className="mt-4 grid gap-4 text-xs sm:grid-cols-2 lg:grid-cols-4">
                      <div>
                        <span className="font-bold text-muted uppercase">Date &amp; Slot</span>
                        <p className="mt-1 font-semibold text-forest">
                          {lead.selectedDate || "Not Selected"}{" "}
                          {lead.selectedSlotId ? `(Slot ${lead.selectedSlotId})` : ""}
                        </p>
                        {lead.checkedDates.length > 0 && (
                          <p className="mt-0.5 text-muted">
                            Checked: {lead.checkedDates.map((d) => d.date).join(", ")}
                          </p>
                        )}
                      </div>
                      <div>
                        <span className="font-bold text-muted uppercase">Package &amp; Menu</span>
                        <p className="mt-1 font-semibold text-forest">
                          {lead.packageLabel || "No Package Added"}
                        </p>
                        {(lead.menuSelection || lead.breakfastChoice) && (
                          <p className="mt-0.5 text-muted">
                            {[lead.menuSelection, lead.breakfastChoice]
                              .filter(Boolean)
                              .join(" · ")}
                          </p>
                        )}
                      </div>
                      <div>
                        <span className="font-bold text-muted uppercase">Cart Add-Ons &amp; Total</span>
                        <p className="mt-1 font-semibold text-gold-deep">
                          {lead.estimatedTotalWithGst > 0
                            ? `${formatInr(lead.estimatedTotalWithGst)} (Incl. GST)`
                            : "No priced items yet"}
                        </p>
                        {lead.cartAddOns.length > 0 && (
                          <p className="mt-0.5 text-muted">
                            {lead.cartAddOns.map((a) => a.title).join(", ")}
                          </p>
                        )}
                      </div>
                      <div>
                        <span className="font-bold text-muted uppercase">Missing / Follow-Up</span>
                        {lead.missingFields.length > 0 ? (
                          <div className="mt-1 flex flex-wrap gap-1">
                            {lead.missingFields.map((field) => (
                              <span
                                key={field}
                                className="rounded bg-red-50 border border-red-200 px-2 py-0.5 text-[11px] font-semibold text-red-800"
                              >
                                {field}
                              </span>
                            ))}
                          </div>
                        ) : (
                          <p className="mt-1 font-semibold text-green-700">
                            Complete ({lead.bookingId})
                          </p>
                        )}
                      </div>
                    </div>
                    {lead.specialRequests && (
                      <div className="mt-3 rounded-xl border border-gold/20 bg-ivory px-3.5 py-2 text-xs text-forest">
                        <strong>Special Notes / Requests:</strong> {lead.specialRequests}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        )}

        {/* SECTION 5: CONTACT INQUIRIES DB */}
        {tab === "inquiries" && (
          <div className="mt-6 space-y-4">
            {loading ? (
              <div className="rounded-2xl border border-gold/25 bg-white p-10 text-center text-sm text-muted">
                Loading contact inquiries...
              </div>
            ) : filteredInquiries.length === 0 ? (
              <div className="rounded-2xl border border-gold/25 bg-white p-10 text-center text-sm text-muted">
                No contact inquiries recorded yet.
              </div>
            ) : (
              filteredInquiries.map((inq) => (
                <div
                  key={inq.inquiryId}
                  className="rounded-2xl border border-gold/25 bg-white p-5 shadow-sm"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-gold/15 pb-3">
                    <div>
                      <span className="rounded-md bg-forest px-2.5 py-0.5 font-mono text-xs font-bold text-gold-soft">
                        {inq.inquiryId}
                      </span>
                      <h2 className="font-display mt-2 text-2xl font-bold text-forest">
                        {inq.customerName}
                      </h2>
                      <p className="text-xs text-muted">
                        Occasion: <strong>{inq.eventType}</strong> · Event Date:{" "}
                        <strong>{inq.eventDate}</strong> · Guests:{" "}
                        <strong>{inq.guests}</strong> ·{" "}
                        {new Date(inq.createdAt).toLocaleString("en-IN")}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <a
                        href={`tel:${inq.phone}`}
                        className="inline-flex items-center gap-1.5 rounded-full bg-forest px-4 py-2 text-xs font-bold text-gold-soft"
                      >
                        <PhoneCall className="size-3.5" />
                        {inq.phone}
                      </a>
                      {inq.email && (
                        <a
                          href={`mailto:${inq.email}`}
                          className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-ivory px-4 py-2 text-xs font-semibold text-forest"
                        >
                          <Mail className="size-3.5 text-gold-deep" />
                          {inq.email}
                        </a>
                      )}
                    </div>
                  </div>
                  <div className="mt-3 grid gap-3 text-xs sm:grid-cols-3">
                    <div>
                      <span className="font-bold text-muted uppercase">Catering Choice</span>
                      <p className="mt-1 text-forest">{inq.cateringChoice || "—"}</p>
                    </div>
                    <div>
                      <span className="font-bold text-muted uppercase">Add-Ons Requested</span>
                      <p className="mt-1 text-forest">{inq.additionalFood || "—"}</p>
                    </div>
                    <div>
                      <span className="font-bold text-muted uppercase">Special Requests</span>
                      <p className="mt-1 text-forest">{inq.specialRequests || "—"}</p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
