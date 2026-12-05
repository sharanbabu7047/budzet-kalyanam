"use client";

import { useState, type FormEvent } from "react";
import {
  BadgeCheck,
  Building,
  Calendar,
  CalendarCheck2,
  Check,
  CheckCircle2,
  Clock3,
  Copy,
  Download,
  Landmark,
  Moon,
  Phone,
  QrCode,
  Share2,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Sun,
} from "lucide-react";
import { packagesList, site } from "@/lib/site-data";
import { containerClass } from "@/lib/ui";

type PackageId = "package-a" | "package-b" | "package-ab" | "package-c";
type PaymentMethod = "upi" | "bank";
type PaymentTier = "token" | "half" | "full";

export function BookingGateway() {
  // Step 1: Date Checker state
  const [selectedDate, setSelectedDate] = useState("");
  const [checkingDate, setCheckingDate] = useState(false);
  const [dateAvailable, setDateAvailable] = useState<boolean | null>(null);

  // Step 2: Package & Event Details
  const [selectedPkgId, setSelectedPkgId] = useState<PackageId>("package-a");
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [eventType, setEventType] = useState("Wedding (Muhurtham)");
  const [guests, setGuests] = useState("300");
  const [specialRequests, setSpecialRequests] = useState("");

  // Step 3: Payment & Bank Transfer Details
  const [paymentTier, setPaymentTier] = useState<PaymentTier>("token");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("upi");
  const [transactionRef, setTransactionRef] = useState("");
  const [copiedField, setCopiedField] = useState<string | null>(null);

  // Step 4: Final status / Confirmation Receipt
  const [isProcessing, setIsProcessing] = useState(false);
  const [confirmedBookingId, setConfirmedBookingId] = useState<string | null>(null);

  const selectedPackage =
    packagesList.find((p) => p.id === selectedPkgId) || packagesList[0];

  const paymentTiers: Record<PaymentTier, { label: string; amount: string; numeric: number; note: string }> = {
    token: {
      label: "Date Reservation Token",
      amount: "₹25,000",
      numeric: 25000,
      note: "Lock and reserve your event date immediately",
    },
    half: {
      label: "50% Package Advance",
      amount: "₹50,000",
      numeric: 50000,
      note: "Standard advance booking payment",
    },
    full: {
      label: "Full Package Advance",
      amount: "₹1,00,000",
      numeric: 100000,
      note: "Complete package amount (Excludes GST & deposit)",
    },
  };

  const handleCopy = (text: string, fieldName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => {
      setCopiedField(null);
    }, 2000);
  };

  const handleCheckDate = (e?: FormEvent) => {
    if (e) e.preventDefault();
    if (!selectedDate) return;
    const today = new Date().toISOString().split("T")[0];
    if (selectedDate < today) {
      alert("Please select an upcoming event date.");
      return;
    }
    setCheckingDate(true);
    setDateAvailable(null);

    // Simulate instant availability lookup against mandapam booking records
    setTimeout(() => {
      setCheckingDate(false);
      setDateAvailable(true);
    }, 400);
  };

  const handleConfirmBooking = (e: FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      const generatedId = `SSR-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
      setConfirmedBookingId(generatedId);
    }, 900);
  };

  const formattedDate = selectedDate
    ? new Date(selectedDate).toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "";

  const buildWhatsAppReceipt = () => {
    if (!confirmedBookingId) return "";
    const tier = paymentTiers[paymentTier];
    const text = [
      `*Event Booking Registration — ${site.name}*`,
      `*Booking ID:* ${confirmedBookingId}`,
      `---------------------------------`,
      `*Customer:* ${customerName}`,
      `*Phone:* ${phone}`,
      `*Email:* ${email || "—"}`,
      `*Event Date:* ${formattedDate}`,
      `*Selected Package:* ${selectedPackage.name}`,
      `*Event Timing:* ${selectedPackage.timing}`,
      `*Event Type:* ${eventType}`,
      `*Guests Catered:* ${guests} Members`,
      `---------------------------------`,
      `*Key Inclusions:*`,
      ...selectedPackage.inclusions.map((inc) => `• ${inc.title}`),
      `---------------------------------`,
      `*Advance Deposit Option:* ${tier.label} (${tier.amount})`,
      `*Package Price:* ${selectedPackage.price}`,
      `*GST:* ${site.gst} (18% Extra — applicable on all packages & services)`,
      `*Security Deposit:* ${site.securityDeposit} (Strictly No GST — Payable before event)`,
      `*Payment Mode:* ${paymentMethod === "upi" ? "UPI / QR Transfer" : "Direct Bank Wire (SBI)"}`,
      transactionRef ? `*Ref / UTR No.:* ${transactionRef}` : "*Payment Status:* Advance Transfer Initiated",
      `*Policy:* ${site.cancellationPolicy}`,
      `---------------------------------`,
      `*Mandapam Address:* ${site.address}`,
      `*Contact:* ${site.phoneDisplay}`,
    ]
      .filter(Boolean)
      .join("\n");

    return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section className="bg-cream py-16 sm:py-24">
      <div className={containerClass}>
        {/* Main Header Card */}
        <div className="mx-auto max-w-4xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-ivory px-4 py-1.5 text-[11px] font-semibold tracking-[0.25em] text-gold-deep uppercase">
            <Sparkles className="size-3.5 text-gold-deep" />
            Direct Booking &amp; Date Reservation
          </span>
          <h2 className="font-display mt-4 text-3xl font-semibold tracking-tight text-forest sm:text-5xl">
            Book Your Event at <span className="text-gold-deep">{site.shortName}</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-muted text-justify sm:text-base">
            Select your event date, choose your dedicated timing slot, and reserve your date directly via official Mandapam Bank Details or Instant UPI.
          </p>
        </div>

        {/* Multi-step Flow Container */}
        <div className="mx-auto mt-12 max-w-4xl">
          {/* STEP 1: Date Picker Card */}
          <div className="overflow-hidden rounded-3xl border border-gold/30 bg-ivory shadow-lux">
            <div className="flex items-center justify-between border-b border-gold/20 bg-forest px-6 py-4 sm:px-8">
              <div className="flex items-center gap-3 text-ivory">
                <span className="grid size-7 place-items-center rounded-full bg-gold text-xs font-bold text-forest-deep">
                  1
                </span>
                <h3 className="font-display text-xl font-semibold sm:text-2xl">
                  Select Event Date
                </h3>
              </div>
              <span className="text-[11px] font-semibold tracking-wider text-gold-soft uppercase">
                Step 1 of 3
              </span>
            </div>

            <div className="p-6 sm:p-8">
              <form onSubmit={handleCheckDate} className="grid gap-6 md:grid-cols-[1fr_auto]">
                <div>
                  <label htmlFor="event-date" className="block text-xs font-semibold tracking-wide text-forest uppercase">
                    Choose Event Date *
                  </label>
                  <div className="relative mt-2">
                    <input
                      id="event-date"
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
                        setDateAvailable(null);
                      }}
                      className="w-full rounded-xl border border-gold/30 bg-white px-4 py-3.5 text-sm font-medium text-ink transition focus:border-gold focus:ring-2 focus:ring-gold/20 focus:outline-none"
                    />
                    <Calendar className="pointer-events-none absolute top-3.5 right-4 size-5 text-gold-deep" />
                  </div>
                  <p className="mt-2 text-xs text-muted text-justify">
                    Pick your preferred date for weddings, receptions, conferences, meetings, or celebrations.
                  </p>
                </div>

                <div className="flex items-end">
                  <button
                    type="submit"
                    disabled={!selectedDate || checkingDate}
                    className="inline-flex h-[50px] w-full items-center justify-center gap-2 rounded-xl bg-gold px-7 text-xs font-semibold tracking-wider text-forest-deep uppercase transition hover:bg-gold-soft disabled:opacity-60 md:w-auto"
                  >
                    {checkingDate ? (
                      <>
                        <span className="size-4 animate-spin rounded-full border-2 border-forest-deep border-t-transparent" />
                        Checking...
                      </>
                    ) : (
                      <>
                        <CalendarCheck2 className="size-4" />
                        Check Availability
                      </>
                    )}
                  </button>
                </div>
              </form>

              {/* Availability Result Alert */}
              {dateAvailable === true && (
                <div className="mt-6 rounded-2xl border border-green-700/30 bg-green-50/80 p-5 text-forest">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-start gap-3">
                      <div className="grid size-10 shrink-0 place-items-center rounded-full bg-green-600 text-white shadow-sm">
                        <Check className="size-5 stroke-[2.5]" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="font-display text-xl font-bold text-forest sm:text-2xl">
                            Date is Available for Booking!
                          </p>
                          <span className="rounded-full bg-green-600/15 px-2.5 py-0.5 text-[10px] font-bold tracking-wide text-green-800 uppercase">
                            Date Selected
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-forest/80">
                          {formattedDate} · Proceed below to choose your Package Slot and enter booking details.
                        </p>
                      </div>
                    </div>
                    <div className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-gold/40 bg-white px-3.5 py-1.5 text-[11px] font-semibold text-gold-deep shadow-sm">
                      <Clock3 className="size-3.5" />
                      Two Slots Available
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* STEP 2 & 3: Package Selection, Details & Bank Transfer Details */}
          {dateAvailable === true && !confirmedBookingId && (
            <form onSubmit={handleConfirmBooking} className="mt-8 space-y-8">
              {/* Event & Customer Information Card */}
              <div className="overflow-hidden rounded-3xl border border-gold/30 bg-ivory shadow-lux">
                <div className="flex items-center justify-between border-b border-gold/20 bg-forest px-6 py-4 sm:px-8">
                  <div className="flex items-center gap-3 text-ivory">
                    <span className="grid size-7 place-items-center rounded-full bg-gold text-xs font-bold text-forest-deep">
                      2
                    </span>
                    <h3 className="font-display text-xl font-semibold sm:text-2xl">
                      Choose Package &amp; Customer Details
                    </h3>
                  </div>
                  <span className="text-[11px] font-semibold tracking-wider text-gold-soft uppercase">
                    Step 2 of 3
                  </span>
                </div>

                <div className="p-6 sm:p-8">
                  {/* Package Selector */}
                  <div>
                    <label className="block text-xs font-semibold tracking-wide text-forest uppercase">
                      Select Package &amp; Timing Slot *
                    </label>
                    <div className="mt-3 grid gap-4 sm:grid-cols-2">
                      {/* Package A */}
                      <div
                        onClick={() => setSelectedPkgId("package-a")}
                        className={`cursor-pointer rounded-2xl border-2 p-5 transition duration-200 ${
                          selectedPkgId === "package-a"
                            ? "border-gold bg-cream shadow-md ring-2 ring-gold/30"
                            : "border-gold/25 bg-white hover:border-gold/60"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-gold/20 px-3 py-1 text-[10px] font-bold text-forest uppercase tracking-wider">
                            <Sun className="size-3.5 text-gold-deep" />
                            PACKAGE A (Morning)
                          </span>
                          <span className="font-sans text-xs font-bold text-gold-deep">
                            Rs. 1.00 Lakh
                          </span>
                        </div>
                        <p className="font-sans mt-3 text-lg font-bold text-forest">
                          6.00 am to 1.00 pm (Schedule A)
                        </p>
                        <p className="mt-1 text-xs text-muted">
                          Traditional Muhurtham &amp; Sacred Ceremonies
                        </p>
                        <ul className="mt-3 space-y-1.5 border-t border-gold/15 pt-3 text-xs text-forest/90">
                          <li className="flex items-center gap-2">
                            <Check className="size-3.5 text-gold-deep shrink-0" />
                            <span>Purohit + Sacred Pooja Items</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <Check className="size-3.5 text-gold-deep shrink-0" />
                            <span>Melam + Nada Swaram &amp; Channel Music</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <Check className="size-3.5 text-gold-deep shrink-0" />
                            <span>Food for 300 Persons (Breakfast OR Lunch)</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <Check className="size-3.5 text-gold-deep shrink-0" />
                            <span>Hall Rent (A/C) &amp; Current 100 Units FREE</span>
                          </li>
                        </ul>
                      </div>

                      {/* Package B */}
                      <div
                        onClick={() => setSelectedPkgId("package-b")}
                        className={`cursor-pointer rounded-2xl border-2 p-5 transition duration-200 ${
                          selectedPkgId === "package-b"
                            ? "border-gold bg-cream shadow-md ring-2 ring-gold/30"
                            : "border-gold/25 bg-white hover:border-gold/60"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-gold/20 px-3 py-1 text-[10px] font-bold text-forest uppercase tracking-wider">
                            <Moon className="size-3.5 text-gold-deep" />
                            PACKAGE B (Evening)
                          </span>
                          <span className="font-sans text-xs font-bold text-gold-deep">
                            Rs. 1.00 Lakh
                          </span>
                        </div>
                        <p className="font-sans mt-3 text-lg font-bold text-forest">
                          2.00 pm to 10.00 pm (Schedule B)
                        </p>
                        <p className="mt-1 text-xs text-muted">
                          Receptions, Conferences, Meetings &amp; Parties
                        </p>
                        <ul className="mt-3 space-y-1.5 border-t border-gold/15 pt-3 text-xs text-forest/90">
                          <li className="flex items-center gap-2">
                            <Check className="size-3.5 text-gold-deep shrink-0" />
                            <span>DJ Music System &amp; Sound Setup</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <Check className="size-3.5 text-gold-deep shrink-0" />
                            <span>Channel Music &amp; Announcements</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <Check className="size-3.5 text-gold-deep shrink-0" />
                            <span>Food for 300 Persons (Dinner Feast)</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <Check className="size-3.5 text-gold-deep shrink-0" />
                            <span>Hall Rent (A/C) &amp; Current 100 Units FREE</span>
                          </li>
                        </ul>
                      </div>

                      {/* Package A & B Combined */}
                      <div
                        onClick={() => setSelectedPkgId("package-ab")}
                        className={`cursor-pointer rounded-2xl border-2 p-5 transition duration-200 ${
                          selectedPkgId === "package-ab"
                            ? "border-gold bg-cream shadow-md ring-2 ring-gold/30"
                            : "border-gold/25 bg-white hover:border-gold/60"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-gold/30 px-3 py-1 text-[10px] font-bold text-gold-deep uppercase tracking-wider">
                            <Sparkles className="size-3.5 text-gold-deep" />
                            PACKAGE A &amp; B (Full Day)
                          </span>
                          <span className="font-sans text-xs font-bold text-gold-deep">
                            Rs. 2.00 Lakhs
                          </span>
                        </div>
                        <p className="font-sans mt-3 text-lg font-bold text-forest">
                          Schedule A &amp; B (Full Day)
                        </p>
                        <p className="mt-1 text-xs text-muted">
                          Morning Muhurtham + Evening Reception
                        </p>
                        <ul className="mt-3 space-y-1.5 border-t border-gold/15 pt-3 text-xs text-forest/90">
                          <li className="flex items-center gap-2">
                            <Check className="size-3.5 text-gold-deep shrink-0" />
                            <span>Purohit, Melam + Nada Swaram &amp; DJ</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <Check className="size-3.5 text-gold-deep shrink-0" />
                            <span>Food for 300 (Both Muhurtham &amp; Dinner)</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <Check className="size-3.5 text-gold-deep shrink-0" />
                            <span>Current 200 Units FREE &amp; 2 AC Rooms</span>
                          </li>
                        </ul>
                      </div>

                      {/* Package C */}
                      <div
                        onClick={() => setSelectedPkgId("package-c")}
                        className={`cursor-pointer rounded-2xl border-2 p-5 transition duration-200 ${
                          selectedPkgId === "package-c"
                            ? "border-gold bg-cream shadow-md ring-2 ring-gold/30"
                            : "border-gold/25 bg-white hover:border-gold/60"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-gold/20 px-3 py-1 text-[10px] font-bold text-forest uppercase tracking-wider">
                            <Building className="size-3.5 text-gold-deep" />
                            PACKAGE C: Hall Rent Only
                          </span>
                          <span className="font-sans text-xs font-bold text-gold-deep">
                            From ₹20,000
                          </span>
                        </div>
                        <p className="font-sans mt-3 text-lg font-bold text-forest">
                          8 Hours / 24 Hours (Schedule C)
                        </p>
                        <p className="mt-1 text-xs text-muted">
                          Custom Catering, Seminars &amp; Gatherings
                        </p>
                        <ul className="mt-3 space-y-1.5 border-t border-gold/15 pt-3 text-xs text-forest/90">
                          <li className="flex items-center gap-2">
                            <Check className="size-3.5 text-gold-deep shrink-0" />
                            <span>8h (₹20,000) or 24h (₹40,000)</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <Check className="size-3.5 text-gold-deep shrink-0" />
                            <span>Current: ₹20 / Unit (Metered)</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <Check className="size-3.5 text-gold-deep shrink-0" />
                            <span>Cleaning &amp; Maintenance: ₹5,000</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Customer Information Fields */}
                  <div className="mt-8 grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="customer-name" className="block text-[11px] font-semibold tracking-wide text-forest uppercase">
                        Bride &amp; Groom / Customer / Organizer Name *
                      </label>
                      <input
                        id="customer-name"
                        type="text"
                        required
                        placeholder="e.g. Ramesh &amp; Priya / Apex Corp"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="mt-2 w-full rounded-xl border border-gold/25 bg-white px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-gold focus:ring-2 focus:ring-gold/20 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="customer-phone" className="block text-[11px] font-semibold tracking-wide text-forest uppercase">
                        Phone Number (WhatsApp for confirmation) *
                      </label>
                      <input
                        id="customer-phone"
                        type="tel"
                        required
                        placeholder="7845 37 4747"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="mt-2 w-full rounded-xl border border-gold/25 bg-white px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-gold focus:ring-2 focus:ring-gold/20 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="customer-email" className="block text-[11px] font-semibold tracking-wide text-forest uppercase">
                        Email Address (Optional)
                      </label>
                      <input
                        id="customer-email"
                        type="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="mt-2 w-full rounded-xl border border-gold/25 bg-white px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-gold focus:ring-2 focus:ring-gold/20 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="event-type" className="block text-[11px] font-semibold tracking-wide text-forest uppercase">
                        Event Type *
                      </label>
                      <select
                        id="event-type"
                        value={eventType}
                        onChange={(e) => setEventType(e.target.value)}
                        className="mt-2 w-full rounded-xl border border-gold/25 bg-white px-4 py-3 text-sm text-ink focus:border-gold focus:ring-2 focus:ring-gold/20 focus:outline-none"
                      >
                        <option value="Wedding (Muhurtham)">Wedding (Muhurtham)</option>
                        <option value="Reception &amp; Dinner Party">Reception &amp; Dinner Party</option>
                        <option value="Conference / Seminar">Conference / Seminar</option>
                        <option value="Corporate Meeting / AGM">Corporate Meeting / AGM</option>
                        <option value="Birthday / Anniversary Celebration">Birthday / Anniversary Celebration</option>
                        <option value="Engagement / Nichayathartham">Engagement / Nichayathartham</option>
                        <option value="Other Traditional Ceremony">Other Traditional Ceremony</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="guest-count" className="block text-[11px] font-semibold tracking-wide text-forest uppercase">
                        Guests Catered For *
                      </label>
                      <div className="relative mt-2">
                        <input
                          id="guest-count"
                          type="number"
                          min={50}
                          max={2000}
                          value={guests}
                          onChange={(e) => setGuests(e.target.value)}
                          className="w-full rounded-xl border border-gold/25 bg-white px-4 py-3 text-sm text-ink focus:border-gold focus:ring-2 focus:ring-gold/20 focus:outline-none"
                        />
                        <span className="pointer-events-none absolute top-3 right-4 text-xs font-semibold text-gold-deep">
                          300 Included
                        </span>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="special-requests" className="block text-[11px] font-semibold tracking-wide text-forest uppercase">
                        Special Requests / Add-Ons
                      </label>
                      <input
                        id="special-requests"
                        type="text"
                        placeholder="e.g. Extra AC rooms (@ ₹1,000/night), Podi/Pachadi/Ghee (@ ₹25)"
                        value={specialRequests}
                        onChange={(e) => setSpecialRequests(e.target.value)}
                        className="mt-2 w-full rounded-xl border border-gold/25 bg-white px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-gold focus:ring-2 focus:ring-gold/20 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* STEP 3: Official Bank Details & Advance Payment Card */}
              <div className="overflow-hidden rounded-3xl border border-gold/30 bg-ivory shadow-lux">
                <div className="flex items-center justify-between border-b border-gold/20 bg-forest px-6 py-4 sm:px-8">
                  <div className="flex items-center gap-3 text-ivory">
                    <span className="grid size-7 place-items-center rounded-full bg-gold text-xs font-bold text-forest-deep">
                      3
                    </span>
                    <h3 className="font-display text-xl font-semibold sm:text-2xl">
                      Official Mandapam Bank Details &amp; Advance
                    </h3>
                  </div>
                  <span className="text-[11px] font-semibold tracking-wider text-gold-soft uppercase">
                    Direct Wire &amp; UPI
                  </span>
                </div>

                <div className="p-6 sm:p-8">
                  {/* Official Notice */}
                  <div className="rounded-2xl border border-gold/30 bg-cream/70 p-4 text-xs leading-relaxed text-forest">
                    <p className="text-justify">
                      <strong>Direct Payment Guarantee:</strong> We currently accept advance token deposits and booking advances through direct wire transfer to our <strong>State Bank of India (SBI)</strong> Current Account and <strong>Official UPI</strong>. Zero third-party gateway surcharge fees.
                    </p>
                  </div>

                  {/* Advance Amount Selection */}
                  <div className="mt-6">
                    <label className="block text-xs font-semibold tracking-wide text-forest uppercase">
                      Select Booking Deposit Option *
                    </label>
                    <div className="mt-3 grid gap-3 sm:grid-cols-3">
                      {(Object.keys(paymentTiers) as PaymentTier[]).map((tierKey) => {
                        const tier = paymentTiers[tierKey];
                        const isSelected = paymentTier === tierKey;
                        return (
                          <div
                            key={tierKey}
                            onClick={() => setPaymentTier(tierKey)}
                            className={`cursor-pointer rounded-2xl border p-4 transition duration-200 ${
                              isSelected
                                ? "border-gold bg-cream shadow-md ring-2 ring-gold/30"
                                : "border-gold/20 bg-white hover:border-gold/50"
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-semibold text-forest">{tier.label}</span>
                              <span
                                className={`size-4 rounded-full border flex items-center justify-center ${
                                  isSelected ? "border-gold bg-gold text-forest-deep" : "border-gray-300"
                                }`}
                              >
                                {isSelected && <Check className="size-2.5 stroke-[3]" />}
                              </span>
                            </div>
                            <p className="font-sans mt-2 text-2xl font-bold text-forest">
                              {tier.amount}
                            </p>
                            <p className="mt-1 text-[11px] leading-tight text-muted">{tier.note}</p>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Payment Method Switcher */}
                  <div className="mt-8">
                    <label className="block text-xs font-semibold tracking-wide text-forest uppercase">
                      Choose Direct Transfer Method *
                    </label>
                    <div className="mt-3 flex gap-2 border-b border-gold/20 pb-2">
                      <button
                        type="button"
                        onClick={() => setPaymentMethod("upi")}
                        className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition ${
                          paymentMethod === "upi"
                            ? "bg-forest text-ivory shadow-sm"
                            : "bg-cream/70 text-forest hover:bg-cream"
                        }`}
                      >
                        <QrCode className="size-4 text-gold-soft" />
                        Instant UPI &amp; QR Code
                      </button>
                      <button
                        type="button"
                        onClick={() => setPaymentMethod("bank")}
                        className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition ${
                          paymentMethod === "bank"
                            ? "bg-forest text-ivory shadow-sm"
                            : "bg-cream/70 text-forest hover:bg-cream"
                        }`}
                      >
                        <Landmark className="size-4 text-gold-soft" />
                        SBI Bank Account Details (RTGS/NEFT/IMPS)
                      </button>
                    </div>

                    {/* Method 1: UPI & QR Code */}
                    {paymentMethod === "upi" && (
                      <div className="mt-5 rounded-2xl border border-gold/25 bg-white p-6">
                        <div className="grid gap-6 md:grid-cols-[180px_1fr] md:items-center">
                          {/* Visual QR Code Display */}
                          <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gold/40 bg-cream/40 p-4 text-center">
                            <svg className="size-32 text-forest" viewBox="0 0 100 100" fill="currentColor">
                              <rect x="0" y="0" width="30" height="30" rx="4" />
                              <rect x="5" y="5" width="20" height="20" fill="white" rx="2" />
                              <rect x="10" y="10" width="10" height="10" fill="currentColor" />

                              <rect x="70" y="0" width="30" height="30" rx="4" />
                              <rect x="75" y="5" width="20" height="20" fill="white" rx="2" />
                              <rect x="80" y="10" width="10" height="10" fill="currentColor" />

                              <rect x="0" y="70" width="30" height="30" rx="4" />
                              <rect x="5" y="75" width="20" height="20" fill="white" rx="2" />
                              <rect x="10" y="80" width="10" height="10" fill="currentColor" />

                              <rect x="40" y="5" width="8" height="8" />
                              <rect x="52" y="12" width="8" height="8" />
                              <rect x="40" y="24" width="8" height="8" />
                              <rect x="52" y="24" width="8" height="8" />
                              <rect x="15" y="42" width="8" height="8" />
                              <rect x="28" y="42" width="8" height="8" />
                              <rect x="40" y="42" width="8" height="8" />
                              <rect x="52" y="42" width="8" height="8" />
                              <rect x="68" y="42" width="8" height="8" />
                              <rect x="80" y="42" width="8" height="8" />
                              <rect x="40" y="60" width="8" height="8" />
                              <rect x="52" y="60" width="8" height="8" />
                              <rect x="68" y="60" width="8" height="8" />
                              <rect x="40" y="75" width="8" height="8" />
                              <rect x="52" y="85" width="8" height="8" />
                              <rect x="68" y="75" width="8" height="8" />
                              <rect x="80" y="85" width="8" height="8" />
                            </svg>
                            <span className="mt-2 text-[10px] font-bold tracking-wider text-forest uppercase">
                              Scan with any UPI App
                            </span>
                            <span className="text-[9px] text-muted">GPay · PhonePe · Paytm · BHIM</span>
                          </div>

                          {/* UPI Details */}
                          <div className="space-y-4">
                            <div>
                              <p className="text-xs font-semibold text-forest">
                                Mandapam Verified UPI ID:
                              </p>
                              <div className="mt-1 flex flex-wrap items-center gap-2">
                                <code className="rounded-lg bg-cream px-3 py-1.5 font-mono text-base font-bold text-forest border border-gold/30">
                                  {site.bankDetails.upiId}
                                </code>
                                <button
                                  type="button"
                                  onClick={() => handleCopy(site.bankDetails.upiId, "upi")}
                                  className="inline-flex items-center gap-1 rounded-lg border border-gold/40 bg-white px-3 py-1.5 text-xs font-semibold text-forest hover:bg-gold/10"
                                >
                                  {copiedField === "upi" ? (
                                    <>
                                      <Check className="size-3.5 text-green-700" />
                                      <span className="text-green-700">Copied!</span>
                                    </>
                                  ) : (
                                    <>
                                      <Copy className="size-3.5 text-gold-deep" />
                                      Copy UPI ID
                                    </>
                                  )}
                                </button>
                              </div>
                              <p className="mt-1 text-[11px] text-muted">
                                Merchant: {site.bankDetails.accountName}
                              </p>
                            </div>

                            <div>
                              <label htmlFor="upi-utr" className="block text-[11px] font-semibold text-forest uppercase">
                                UPI Reference / UTR Number (Optional if already paid)
                              </label>
                              <input
                                id="upi-utr"
                                type="text"
                                placeholder="e.g. 12-digit UPI Transaction Ref / UTR"
                                value={transactionRef}
                                onChange={(e) => setTransactionRef(e.target.value)}
                                className="mt-1.5 w-full rounded-xl border border-gold/30 bg-ivory px-3.5 py-2.5 text-xs text-ink placeholder:text-muted/60 focus:border-gold focus:outline-none"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Method 2: Bank Details */}
                    {paymentMethod === "bank" && (
                      <div className="mt-5 space-y-4 rounded-2xl border border-gold/25 bg-white p-6">
                        <div className="flex items-center justify-between border-b border-gold/15 pb-3">
                          <span className="text-xs font-semibold text-forest">
                            Official SBI Current Account for Direct Transfer
                          </span>
                          <span className="rounded-full bg-cream px-2 py-0.5 text-[10px] font-semibold text-gold-deep">
                            State Bank of India
                          </span>
                        </div>
                        <div className="grid gap-3 text-xs sm:grid-cols-2">
                          <div className="rounded-xl border border-gold/20 bg-ivory p-3">
                            <span className="text-[10px] text-muted">Beneficiary Account Name</span>
                            <div className="mt-0.5 flex items-center justify-between">
                              <p className="font-semibold text-forest">{site.bankDetails.accountName}</p>
                              <button
                                type="button"
                                onClick={() => handleCopy(site.bankDetails.accountName, "name")}
                                className="text-gold-deep hover:text-forest"
                                title="Copy Name"
                              >
                                {copiedField === "name" ? <Check className="size-3 text-green-700" /> : <Copy className="size-3" />}
                              </button>
                            </div>
                          </div>
                          <div className="rounded-xl border border-gold/20 bg-ivory p-3">
                            <span className="text-[10px] text-muted">Bank &amp; Branch</span>
                            <p className="font-semibold text-forest">
                              {site.bankDetails.bankName} — {site.bankDetails.branch}
                            </p>
                          </div>
                          <div className="rounded-xl border border-gold/20 bg-ivory p-3">
                            <span className="text-[10px] text-muted">Account Number (Current A/c)</span>
                            <div className="mt-0.5 flex items-center justify-between">
                              <p className="font-mono font-semibold text-forest">{site.bankDetails.accountNumber}</p>
                              <button
                                type="button"
                                onClick={() => handleCopy(site.bankDetails.accountNumber.replace(/\s+/g, ""), "acc")}
                                className="text-gold-deep hover:text-forest"
                                title="Copy Account Number"
                              >
                                {copiedField === "acc" ? <Check className="size-3 text-green-700" /> : <Copy className="size-3" />}
                              </button>
                            </div>
                          </div>
                          <div className="rounded-xl border border-gold/20 bg-ivory p-3">
                            <span className="text-[10px] text-muted">IFSC Code</span>
                            <div className="mt-0.5 flex items-center justify-between">
                              <p className="font-mono font-semibold text-forest">{site.bankDetails.ifscCode}</p>
                              <button
                                type="button"
                                onClick={() => handleCopy(site.bankDetails.ifscCode, "ifsc")}
                                className="text-gold-deep hover:text-forest"
                                title="Copy IFSC"
                              >
                                {copiedField === "ifsc" ? <Check className="size-3 text-green-700" /> : <Copy className="size-3" />}
                              </button>
                            </div>
                          </div>
                        </div>

                        <div>
                          <label htmlFor="bank-utr" className="block text-[11px] font-semibold text-forest uppercase">
                            Bank Reference / UTR Number (Optional if already wired)
                          </label>
                          <input
                            id="bank-utr"
                            type="text"
                            placeholder="e.g. 12-digit UTR No. from SBI/HDFC/ICICI netbanking"
                            value={transactionRef}
                            onChange={(e) => setTransactionRef(e.target.value)}
                            className="mt-1.5 w-full rounded-xl border border-gold/30 bg-ivory px-3.5 py-2.5 text-xs text-ink placeholder:text-muted/60 focus:border-gold focus:outline-none"
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Summary Note & Confirmation Button */}
                  <div className="mt-8 rounded-2xl border border-gold/30 bg-forest p-6 text-ivory">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <span className="text-[10px] font-semibold tracking-wider text-gold-soft uppercase">
                          Advance Amount Selected
                        </span>
                        <p className="font-sans text-3xl font-bold sm:text-4xl">
                          {paymentTiers[paymentTier].amount}
                        </p>
                        <p className="mt-1 text-xs text-ivory/75">
                          {paymentTiers[paymentTier].label} · Remaining balance settled before event date
                        </p>
                      </div>

                      <button
                        type="submit"
                        disabled={isProcessing}
                        className="inline-flex h-[52px] items-center justify-center gap-2 rounded-xl bg-gold px-8 text-xs font-bold tracking-wider text-forest-deep uppercase shadow-lg transition hover:bg-gold-soft disabled:opacity-60"
                      >
                        {isProcessing ? (
                          <>
                            <span className="size-4 animate-spin rounded-full border-2 border-forest-deep border-t-transparent" />
                            Recording Booking...
                          </>
                        ) : (
                          <>
                            <ShieldCheck className="size-4" />
                            Submit Booking &amp; Reserve Date
                          </>
                        )}
                      </button>
                    </div>

                    <div className="mt-4 border-t border-gold/20 pt-3 text-[11px] leading-relaxed text-ivory/70 text-justify">
                      Note: GST ({site.gst}) is extra and applicable on all packages and services. There is strictly No GST on Security Deposit ({site.securityDeposit}, collected separately before the event). Cancellation policy: {site.cancellationPolicy}
                    </div>
                  </div>
                </div>
              </div>
            </form>
          )}

          {/* STEP 4: Official Booking Confirmation & Printable Receipt */}
          {confirmedBookingId && (
            <div className="mt-8 overflow-hidden rounded-3xl border-2 border-gold/50 bg-ivory shadow-2xl">
              {/* Receipt Header */}
              <div className="border-b border-gold/30 bg-forest p-8 text-center text-ivory sm:p-10">
                <div className="mx-auto mb-4 grid size-16 place-items-center rounded-full bg-gold text-forest-deep shadow-lg">
                  <BadgeCheck className="size-10" />
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-gold/20 px-3.5 py-1 text-xs font-semibold tracking-wider text-gold-soft uppercase">
                  <Sparkles className="size-3.5" />
                  Booking Registered &amp; Date Reserved
                </span>
                <h3 className="font-display mt-3 text-3xl font-semibold sm:text-4xl">
                  {site.name}
                </h3>
                <p className="mt-1 text-xs text-ivory/75">
                  Official Event Booking Receipt · Reference: <strong className="font-mono text-gold-soft">{confirmedBookingId}</strong>
                </p>
              </div>

              {/* Receipt Body */}
              <div className="p-6 sm:p-10">
                <div className="grid gap-6 border-b border-gold/20 pb-8 sm:grid-cols-2">
                  <div>
                    <span className="text-[10px] font-semibold tracking-wider text-muted uppercase">Customer Details</span>
                    <p className="mt-1 font-display text-xl font-bold text-forest">{customerName || "Valued Customer"}</p>
                    <p className="mt-1 text-xs text-muted">Phone: {phone || site.phoneDisplay}</p>
                    {email && <p className="text-xs text-muted">Email: {email}</p>}
                    <p className="mt-1 text-xs text-muted">Event: {eventType} ({guests} Guests)</p>
                  </div>
                  <div className="sm:text-right">
                    <span className="text-[10px] font-semibold tracking-wider text-muted uppercase">Confirmed Event Date &amp; Slot</span>
                    <p className="mt-1 font-display text-xl font-bold text-forest">{formattedDate}</p>
                    <p className="mt-1 text-xs font-semibold text-gold-deep">
                      {selectedPackage.name}: {selectedPackage.timing}
                    </p>
                  </div>
                </div>

                {/* Package Inclusions Summary */}
                <div className="py-6 border-b border-gold/20">
                  <span className="text-[10px] font-semibold tracking-wider text-muted uppercase">
                    Included in Your Selected Package ({selectedPackage.name})
                  </span>
                  <div className="mt-3 grid gap-2 sm:grid-cols-2 text-xs text-forest">
                    {selectedPackage.inclusions.map((inc) => (
                      <div key={inc.title} className="flex items-center gap-2">
                        <Check className="size-3.5 text-gold-deep shrink-0" />
                        <span><strong>{inc.title}</strong> — {inc.detail}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Financial Summary */}
                <div className="py-6 border-b border-gold/20">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted">Total Package Price</span>
                    <span className="font-semibold text-forest">{selectedPackage.price}</span>
                  </div>
                  <div className="mt-2 flex items-center justify-between text-sm">
                    <span className="text-muted">GST</span>
                    <span className="font-semibold text-forest">{site.gst} (18% Extra — applicable on all packages &amp; services)</span>
                  </div>
                  <div className="mt-2 flex items-center justify-between text-sm">
                    <span className="text-muted">Security Deposit</span>
                    <span className="font-semibold text-forest">{site.securityDeposit} (Strictly No GST — Payable before event)</span>
                  </div>
                  <div className="mt-2 flex items-center justify-between text-sm">
                    <span className="text-muted">Advance Deposit Selected ({paymentTiers[paymentTier].label})</span>
                    <span className="font-bold text-gold-deep">{paymentTiers[paymentTier].amount}</span>
                  </div>
                  <div className="mt-2 flex items-center justify-between text-sm">
                    <span className="text-muted">Transfer Mode</span>
                    <span className="font-semibold text-forest">
                      {paymentMethod === "upi" ? `UPI (${site.bankDetails.upiId})` : "Direct Bank Wire (SBI)"}
                    </span>
                  </div>
                  {transactionRef && (
                    <div className="mt-2 flex items-center justify-between text-xs text-muted">
                      <span>Ref / UTR Number</span>
                      <span className="font-mono">{transactionRef}</span>
                    </div>
                  )}
                  <div className="mt-4 flex items-center justify-between border-t border-gold/15 pt-3">
                    <span className="font-bold text-forest">Booking Status</span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-800">
                      <CheckCircle2 className="size-3.5" />
                      REGISTERED / RESERVED
                    </span>
                  </div>
                </div>

                {/* Important Notes */}
                <div className="mt-6 rounded-2xl border border-gold/25 bg-cream/70 p-5 text-xs text-muted space-y-2">
                  <div className="flex items-start gap-2">
                    <ShieldAlert className="mt-0.5 size-4 shrink-0 text-gold-deep" />
                    <p className="text-justify">
                      <strong>Next Step:</strong> Please share your booking reference with mandapam management on WhatsApp (<strong>{site.phoneDisplay}</strong>) along with your payment screenshot. Our team will verify the transfer and send you the official signed booking confirmation agreement.
                    </p>
                  </div>
                  <p className="text-justify">
                    <strong>Cancellation Policy:</strong> {site.cancellationPolicy}
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <a
                    href={buildWhatsAppReceipt()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 py-3.5 text-xs font-bold text-white shadow-md transition hover:bg-[#20ba59]"
                  >
                    <Share2 className="size-4" />
                    Share Booking on WhatsApp ({site.phoneDisplay})
                  </a>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-gold/40 bg-white px-5 py-3.5 text-xs font-semibold text-forest hover:bg-gold/10"
                    >
                      <Download className="size-4 text-gold-deep" />
                      Print / Save Receipt
                    </button>
                    <a
                      href={site.phoneHref}
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-gold/40 bg-white px-5 py-3.5 text-xs font-semibold text-forest hover:bg-gold/10"
                    >
                      <Phone className="size-4 text-gold-deep" />
                      Call Management
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
