"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  Lock,
  LogOut,
  Mail,
  PhoneCall,
  Receipt,
  RefreshCw,
  ShieldCheck,
  Users,
} from "lucide-react";
import type { StoredBooking } from "@/lib/bookings-store";
import type { PublicLeadProfile } from "@/lib/leads-store";
import type { StoredInquiry } from "@/lib/notifications";
import { containerClass } from "@/lib/ui";

type DbTab = "bookings" | "inquiries" | "incomplete" | "all";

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

function formatInr(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

const ADMIN_USER = "admin";
const ADMIN_PASS = "admin@123";
const ADMIN_SESSION_KEY = "bk_admin_authenticated";

export default function EnquiriesDbPage() {
  const [isAdminAuth, setIsAdminAuth] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    try {
      return sessionStorage.getItem(ADMIN_SESSION_KEY) === "true";
    } catch {
      return false;
    }
  });
  const [adminUser, setAdminUser] = useState("");
  const [adminPass, setAdminPass] = useState("");
  const [adminError, setAdminError] = useState<string | null>(null);

  const [tab, setTab] = useState<DbTab>("bookings");
  const [leadsData, setLeadsData] = useState<LeadsApiResponse | null>(null);
  const [bookingsData, setBookingsData] = useState<BookingsApiResponse | null>(null);
  const [inquiriesData, setInquiriesData] = useState<InquiriesApiResponse | null>(null);
  const [loading, setLoading] = useState(true);

  const handleAdminLogin = (e: FormEvent) => {
    e.preventDefault();
    if (adminUser.trim() === ADMIN_USER && adminPass === ADMIN_PASS) {
      setIsAdminAuth(true);
      setAdminError(null);
      try {
        sessionStorage.setItem(ADMIN_SESSION_KEY, "true");
      } catch {
        // Ignore storage errors
      }
      return;
    }
    setAdminError("Invalid Admin Username or Password.");
  };

  const handleAdminLogout = () => {
    setIsAdminAuth(false);
    setAdminUser("");
    setAdminPass("");
    try {
      sessionStorage.removeItem(ADMIN_SESSION_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const loadAll = useCallback(async (currentTab: DbTab) => {
    setLoading(true);
    try {
      const leadFilter = currentTab === "incomplete" ? "incomplete" : "all";
      const [leadsRes, bookingsRes, inquiriesRes] = await Promise.all([
        fetch(`/api/leads?filter=${leadFilter}`, { cache: "no-store" }),
        fetch("/api/bookings", { cache: "no-store" }),
        fetch("/api/inquiries", { cache: "no-store" }),
      ]);
      if (leadsRes.ok) {
        setLeadsData((await leadsRes.json()) as LeadsApiResponse);
      }
      if (bookingsRes.ok) {
        setBookingsData((await bookingsRes.json()) as BookingsApiResponse);
      }
      if (inquiriesRes.ok) {
        setInquiriesData((await inquiriesRes.json()) as InquiriesApiResponse);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!isAdminAuth) return;
    let active = true;
    const leadFilter = tab === "incomplete" ? "incomplete" : "all";
    Promise.all([
      fetch(`/api/leads?filter=${leadFilter}`, { cache: "no-store" }).then((r) =>
        r.ok ? (r.json() as Promise<LeadsApiResponse>) : null,
      ),
      fetch("/api/bookings", { cache: "no-store" }).then((r) =>
        r.ok ? (r.json() as Promise<BookingsApiResponse>) : null,
      ),
      fetch("/api/inquiries", { cache: "no-store" }).then((r) =>
        r.ok ? (r.json() as Promise<InquiriesApiResponse>) : null,
      ),
    ])
      .then(([lJson, bJson, iJson]) => {
        if (!active) return;
        if (lJson) setLeadsData(lJson);
        if (bJson) setBookingsData(bJson);
        if (iJson) setInquiriesData(iJson);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [tab, isAdminAuth]);

  const csvHref =
    tab === "bookings"
      ? "/api/bookings?format=csv"
      : `/api/leads?filter=${tab === "incomplete" ? "incomplete" : "all"}&format=csv`;

  if (!isAdminAuth) {
    return (
      <div className="min-h-screen bg-ivory pt-28 pb-20">
        <div className={`${containerClass} flex justify-center`}>
          <div className="w-full max-w-md overflow-hidden rounded-3xl border border-gold/30 bg-white shadow-lux">
            <div className="border-b border-gold/20 bg-forest px-6 py-5 text-ivory">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-gold/20 px-3 py-1 text-[11px] font-bold tracking-wider text-gold-soft uppercase">
                <Lock className="size-3.5" />
                Admin Portal
              </span>
              <h1 className="font-display mt-2 text-2xl font-bold">
                Management Database Login
              </h1>
              <p className="mt-1 text-xs text-ivory/75">
                Sign in with your administrator credentials to view customer OTP logins, availability checks, and bookings.
              </p>
            </div>

            <form onSubmit={handleAdminLogin} className="space-y-4 p-6">
              <div>
                <label
                  htmlFor="admin-user"
                  className="block text-xs font-semibold tracking-wide text-forest uppercase"
                >
                  Admin Username *
                </label>
                <input
                  id="admin-user"
                  type="text"
                  required
                  placeholder="admin"
                  value={adminUser}
                  onChange={(e) => setAdminUser(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-gold/30 bg-ivory px-4 py-3 text-sm text-ink focus:border-gold focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="admin-pass"
                  className="block text-xs font-semibold tracking-wide text-forest uppercase"
                >
                  Password *
                </label>
                <input
                  id="admin-pass"
                  type="password"
                  required
                  placeholder="Enter admin password"
                  value={adminPass}
                  onChange={(e) => setAdminPass(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-gold/30 bg-ivory px-4 py-3 text-sm text-ink focus:border-gold focus:outline-none"
                />
              </div>

              {adminError && (
                <div className="rounded-xl border border-maroon/30 bg-maroon/5 p-3 text-xs font-semibold text-maroon">
                  {adminError}
                </div>
              )}

              <button
                type="submit"
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-forest px-6 text-xs font-bold tracking-wider text-gold-soft uppercase shadow-md transition hover:bg-forest-deep"
              >
                <ShieldCheck className="size-4" />
                Sign In to Admin Portal
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-ivory pt-28 pb-20">
      <div className={containerClass}>
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gold/25 pb-6">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-forest px-3 py-1 text-xs font-bold tracking-wider text-gold-soft uppercase">
              <Users className="size-3.5" />
              Management Database
            </span>
            <h1 className="font-display mt-2 text-3xl font-bold text-forest sm:text-4xl">
              Confirmed Bookings &amp; Customer Enquiry Database
            </h1>
            <p className="mt-1 text-sm text-muted">
              View every customer payment confirmation (Booking ID, UTR Transaction ID, GST, Email, Mobile, Occasion, Guests &amp; Checkout Summary) plus incomplete enquiries for follow-up calls.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/admin"
              className="inline-flex items-center gap-2 rounded-full bg-forest px-4 py-2.5 text-xs font-bold text-gold-soft uppercase hover:bg-forest-deep"
            >
              Open Full Admin Portal (/admin)
            </Link>
            <button
              type="button"
              onClick={() => void loadAll(tab)}
              className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white px-4 py-2.5 text-xs font-bold text-forest hover:bg-cream"
            >
              <RefreshCw className={`size-3.5 ${loading ? "animate-spin" : ""}`} />
              Refresh
            </button>
            <a
              href={csvHref}
              className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-xs font-bold text-forest-deep uppercase hover:bg-gold-soft"
            >
              <Download className="size-3.5" />
              Export {tab === "bookings" ? "Orders" : "Leads"} CSV
            </a>
            <button
              type="button"
              onClick={handleAdminLogout}
              className="inline-flex items-center gap-2 rounded-full border border-maroon/30 bg-white px-4 py-2.5 text-xs font-bold text-maroon hover:bg-maroon/5"
            >
              <LogOut className="size-3.5" />
              Logout
            </button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-green-300 bg-green-50 p-5">
            <p className="text-xs font-bold text-green-800 uppercase">
              Confirmed Customer Orders
            </p>
            <p className="font-display mt-1 text-3xl font-bold text-green-900">
              {bookingsData?.total ?? 0}
            </p>
          </div>
          <div className="rounded-2xl border border-amber-300 bg-amber-50 p-5">
            <p className="text-xs font-bold text-amber-800 uppercase">
              Incomplete / Pending Enquiries (Call List)
            </p>
            <p className="font-display mt-1 text-3xl font-bold text-amber-900">
              {leadsData?.incompleteCount ?? 0}
            </p>
          </div>
          <div className="rounded-2xl border border-gold/25 bg-white p-5">
            <p className="text-xs font-bold text-muted uppercase">
              Total OTP Logins Captured
            </p>
            <p className="font-display mt-1 text-3xl font-bold text-forest">
              {leadsData?.total ?? 0}
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mt-6 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setTab("bookings");
              setLoading(true);
            }}
            className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-xs font-bold uppercase tracking-wider transition ${
              tab === "bookings"
                ? "bg-forest text-gold-soft"
                : "border border-gold/30 bg-white text-forest hover:bg-cream"
            }`}
          >
            <Receipt className="size-3.5" />
            Confirmed Bookings ({bookingsData?.total ?? 0})
          </button>
          <button
            type="button"
            onClick={() => {
              setTab("inquiries");
              setLoading(true);
            }}
            className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-xs font-bold uppercase tracking-wider transition ${
              tab === "inquiries"
                ? "bg-forest text-gold-soft"
                : "border border-gold/30 bg-white text-forest hover:bg-cream"
            }`}
          >
            <Mail className="size-3.5" />
            Contact Inquiries ({inquiriesData?.total ?? 0})
          </button>
          <button
            type="button"
            onClick={() => {
              setTab("incomplete");
              setLoading(true);
            }}
            className={`rounded-full px-5 py-2 text-xs font-bold uppercase tracking-wider transition ${
              tab === "incomplete"
                ? "bg-forest text-gold-soft"
                : "border border-gold/30 bg-white text-forest hover:bg-cream"
            }`}
          >
            Pending / Incomplete Leads ({leadsData?.incompleteCount ?? 0})
          </button>
          <button
            type="button"
            onClick={() => {
              setTab("all");
              setLoading(true);
            }}
            className={`rounded-full px-5 py-2 text-xs font-bold uppercase tracking-wider transition ${
              tab === "all"
                ? "bg-forest text-gold-soft"
                : "border border-gold/30 bg-white text-forest hover:bg-cream"
            }`}
          >
            All Logins ({leadsData?.total ?? 0})
          </button>
        </div>

        {/* Records List */}
        <div className="mt-6 space-y-4">
          {loading ? (
            <div className="rounded-2xl border border-gold/25 bg-white p-10 text-center text-sm text-muted">
              Loading database records...
            </div>
          ) : tab === "bookings" ? (
            !bookingsData || bookingsData.bookings.length === 0 ? (
              <div className="rounded-2xl border border-gold/25 bg-white p-10 text-center text-sm text-muted">
                No confirmed checkout orders recorded yet.
              </div>
            ) : (
              bookingsData.bookings.map((b) => (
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

                  {/* Checkout Summary */}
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
            )
          ) : tab === "inquiries" ? (
            !inquiriesData || inquiriesData.inquiries.length === 0 ? (
              <div className="rounded-2xl border border-gold/25 bg-white p-10 text-center text-sm text-muted">
                No contact form inquiries recorded yet.
              </div>
            ) : (
              inquiriesData.inquiries.map((inq) => (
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
            )
          ) : !leadsData || leadsData.leads.length === 0 ? (
            <div className="rounded-2xl border border-gold/25 bg-white p-10 text-center text-sm text-muted">
              No lead records found for this filter yet.
            </div>
          ) : (
            leadsData.leads.map((lead) => {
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
                        {!lead.otpVerified && (
                          <span className="rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-bold text-red-800">
                            OTP Not Verified
                          </span>
                        )}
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
                          ? `₹${lead.estimatedTotalWithGst.toLocaleString("en-IN")} (Incl. GST)`
                          : "No priced items yet"}
                      </p>
                      {lead.cartAddOns.length > 0 && (
                        <p className="mt-0.5 text-muted">
                          {lead.cartAddOns.map((a) => a.title).join(", ")}
                        </p>
                      )}
                    </div>

                    <div>
                      <span className="font-bold text-muted uppercase">Missing / Follow-Up Needed</span>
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
      </div>
    </div>
  );
}
