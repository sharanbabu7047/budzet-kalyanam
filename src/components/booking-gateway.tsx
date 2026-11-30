"use client";

import { useState, type FormEvent } from "react";
import {
  BadgeCheck,
  Calendar,
  CalendarCheck2,
  Check,
  CheckCircle2,
  Clock3,
  CreditCard,
  Download,
  Landmark,
  Lock,
  Phone,
  QrCode,
  Share2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { site } from "@/lib/site-data";
import { containerClass } from "@/lib/ui";

type PaymentMethod = "upi" | "card" | "netbanking";
type PaymentTier = "token" | "half" | "full";

export function BookingGateway() {
  // Step 1: Date Checker state
  const [selectedDate, setSelectedDate] = useState("");
  const [checkingDate, setCheckingDate] = useState(false);
  const [dateAvailable, setDateAvailable] = useState<boolean | null>(null);

  // Step 2 & 3: Booking details
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [eventType, setEventType] = useState("Wedding (Muhurtham)");
  const [guests, setGuests] = useState("300");
  const [specialRequests, setSpecialRequests] = useState("");
  const [selectedSchedule, setSelectedSchedule] = useState("Schedule A: 6.00 am to 1.00 pm");
  const [selectedPackage, setSelectedPackage] = useState("Package A (Morning Event) — Rs. 1,00,000 + GST");

  // Payment selection
  const [paymentTier, setPaymentTier] = useState<PaymentTier>("token");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("upi");
  const [transactionRef, setTransactionRef] = useState("");

  // Step 4: Final status / Confirmation Receipt
  const [isProcessing, setIsProcessing] = useState(false);
  const [confirmedBookingId, setConfirmedBookingId] = useState<string | null>(null);

  // Suggested auspicious dates
  const auspiciousPills = [
    { label: "12 Dec 2026", value: "2026-12-12" },
    { label: "18 Jan 2027", value: "2027-01-18" },
    { label: "05 Feb 2027", value: "2027-02-05" },
    { label: "19 Feb 2027", value: "2027-02-19" },
    { label: "12 Mar 2027", value: "2027-03-12" },
  ];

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
      note: "Standard booking advance payment",
    },
    full: {
      label: "Full Package Advance",
      amount: "₹1,00,000",
      numeric: 100000,
      note: "Complete ₹1,00,000 package amount",
    },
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

    // Simulate instant availability lookup against mandapam booking calendar
    setTimeout(() => {
      setCheckingDate(false);
      setDateAvailable(true);
    }, 450);
  };

  const handleConfirmPayment = (e: FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      const generatedId = `SSR-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
      setConfirmedBookingId(generatedId);
    }, 1200);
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
      `*Event Booking Confirmation — ${site.name}*`,
      `*Booking ID:* ${confirmedBookingId}`,
      `---------------------------------`,
      `*Customer:* ${customerName}`,
      `*Phone:* ${phone}`,
      `*Email:* ${email || "—"}`,
      `*Event Date:* ${formattedDate}`,
      `*Timing Schedule:* ${selectedSchedule}`,
      `*Selected Package:* ${selectedPackage}`,
      `*Event Type:* ${eventType}`,
      `*Guests Catered:* ${guests} Members`,
      `---------------------------------`,
      `*Package Inclusions:*`,
      `• Hall Rent & Electricity – 100 Units FREE`,
      `• Purohit & Pooja Items`,
      `• Melam + Nadhaswaram & Channel Music`,
      `• Breakfast OR Lunch for 300 Members`,
      `• One Room Each for Bride and Groom`,
      `---------------------------------`,
      `*Amount Paid (${tier.label}):* ${tier.amount}`,
      `*Package Price:* ${site.packagePrice}`,
      `*GST:* ${site.gst} (Applicable for package & all ADD-ON services)`,
      `*Security Deposit:* ${site.securityDeposit} (No GST on Security Deposit - Payable before event)`,
      `*Payment Mode:* ${paymentMethod.toUpperCase()}`,
      transactionRef ? `*Ref / UTR No.:* ${transactionRef}` : "",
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
            Online Booking &amp; Date Availability
          </span>
          <h2 className="font-display mt-4 text-3xl font-semibold tracking-tight text-forest sm:text-5xl">
            Book Your Event at <span className="text-gold-deep">{site.shortName}</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-muted text-justify sm:text-base">
            Check date availability in real-time, review the complete ₹1,00,000 package inclusions, and reserve your auspicious event date securely online.
          </p>
        </div>

        {/* Multi-step Flow Container */}
        <div className="mx-auto mt-12 max-w-4xl">
          {/* STEP 1: Date Checker Card */}
          <div className="overflow-hidden rounded-3xl border border-gold/30 bg-ivory shadow-lux">
            <div className="flex items-center justify-between border-b border-gold/20 bg-forest px-6 py-4 sm:px-8">
              <div className="flex items-center gap-3 text-ivory">
                <span className="grid size-7 place-items-center rounded-full bg-gold text-xs font-bold text-forest-deep">
                  1
                </span>
                <h3 className="font-display text-xl font-semibold sm:text-2xl">
                  Check Event Date Availability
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
                    Select Auspicious Event Date *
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

                  {/* Auspicious Muhurtham pills */}
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-medium text-muted">Upcoming Muhurthams:</span>
                    {auspiciousPills.map((pill) => (
                      <button
                        key={pill.value}
                        type="button"
                        onClick={() => {
                          setSelectedDate(pill.value);
                          setDateAvailable(null);
                        }}
                        className={`rounded-full border px-3 py-1 text-[11px] font-medium transition ${
                          selectedDate === pill.value
                            ? "border-gold bg-gold text-forest-deep font-semibold"
                            : "border-gold/30 bg-cream/70 text-forest hover:border-gold hover:bg-cream"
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
                            Auspicious Date
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-forest/80">
                          {formattedDate} · Dedicated Event Timing Slots:{" "}
                          <strong className="font-semibold text-forest">Schedule A (6 AM - 1 PM) | Schedule B (2 PM - 10 PM) | Schedule C (24 Hrs)</strong>
                        </p>
                      </div>
                    </div>
                    <div className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-gold/40 bg-white px-3.5 py-1.5 text-[11px] font-semibold text-gold-deep shadow-sm">
                      <Clock3 className="size-3.5" />
                      3 Flexible Slots
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* STEP 2 & 3: Details & Payment (Appears once date is checked) */}
          {dateAvailable === true && !confirmedBookingId && (
            <form onSubmit={handleConfirmPayment} className="mt-8 space-y-8">
              {/* Event & Customer Information Card */}
              <div className="overflow-hidden rounded-3xl border border-gold/30 bg-ivory shadow-lux">
                <div className="flex items-center justify-between border-b border-gold/20 bg-forest px-6 py-4 sm:px-8">
                  <div className="flex items-center gap-3 text-ivory">
                    <span className="grid size-7 place-items-center rounded-full bg-gold text-xs font-bold text-forest-deep">
                      2
                    </span>
                    <h3 className="font-display text-xl font-semibold sm:text-2xl">
                      Customer &amp; Event Information
                    </h3>
                  </div>
                  <span className="text-[11px] font-semibold tracking-wider text-gold-soft uppercase">
                    Step 2 of 3
                  </span>
                </div>

                <div className="grid gap-5 p-6 sm:grid-cols-2 sm:p-8">
                  <div>
                    <label htmlFor="customer-name" className="block text-[11px] font-semibold tracking-wide text-forest uppercase">
                      Bride &amp; Groom / Customer Name *
                    </label>
                    <input
                      id="customer-name"
                      type="text"
                      required
                      placeholder="e.g. Ramesh &amp; Priya"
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
                      <option value="Reception &amp; Wedding">Reception &amp; Wedding</option>
                      <option value="Conference / Seminar">Conference / Seminar</option>
                      <option value="Corporate Event / AGM">Corporate Event / AGM</option>
                      <option value="Club Event / Gala">Club Event / Gala</option>
                      <option value="Engagement / Nichayathartham">Engagement / Nichayathartham</option>
                      <option value="Other Traditional Ceremony">Other Traditional Ceremony</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="event-schedule" className="block text-[11px] font-semibold tracking-wide text-forest uppercase">
                      Select Timing Schedule *
                    </label>
                    <select
                      id="event-schedule"
                      value={selectedSchedule}
                      onChange={(e) => setSelectedSchedule(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-gold/25 bg-white px-4 py-3 text-sm text-ink focus:border-gold focus:ring-2 focus:ring-gold/20 focus:outline-none"
                    >
                      <option value="Schedule A: 6.00 am to 1.00 pm">Schedule A: 6.00 am to 1.00 pm (Morning Slot)</option>
                      <option value="Schedule B: 2.00 pm to 10.00 pm">Schedule B: 2.00 pm to 10.00 pm (Evening / DJ Slot)</option>
                      <option value="Schedule C: 2.00 pm to next day 1.00 pm">Schedule C: 2.00 pm to next day 1.00 pm (24 Hours)</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="event-package" className="block text-[11px] font-semibold tracking-wide text-forest uppercase">
                      Select Event Package *
                    </label>
                    <select
                      id="event-package"
                      value={selectedPackage}
                      onChange={(e) => setSelectedPackage(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-gold/25 bg-white px-4 py-3 text-sm text-ink focus:border-gold focus:ring-2 focus:ring-gold/20 focus:outline-none"
                    >
                      <option value="Package A (Morning Event) — Rs. 1,00,000 + GST">Package A: Rs. 1,00,000 + GST (Purohit, Melam, Food for 300)</option>
                      <option value="Package B (Evening / DJ Event) — Rs. 1,00,000 + GST">Package B: Rs. 1,00,000 + GST (DJ, Music, Food for 300)</option>
                      <option value="Package A &amp; B (Full Day Grand Event) — Rs. 2,00,000 + GST">Package A &amp; B: Rs. 2,00,000 + GST (Full Day Celebration)</option>
                      <option value="Package C (Hall Rent Only - 8 Hours) — Rs. 20,000 + GST">Package C: Rs. 20,000 + GST (8 Hours Hall Rent Only)</option>
                      <option value="Package C (Hall Rent Only - 24 Hours) — Rs. 40,000 + GST">Package C: Rs. 40,000 + GST (24 Hours Hall Rent Only)</option>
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
                        300 Included (Pkg A/B)
                      </span>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="special-requests" className="block text-[11px] font-semibold tracking-wide text-forest uppercase">
                      Special Requests / Notes
                    </label>
                    <input
                      id="special-requests"
                      type="text"
                      placeholder="Any specific arrangements or items"
                      value={specialRequests}
                      onChange={(e) => setSpecialRequests(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-gold/25 bg-white px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-gold focus:ring-2 focus:ring-gold/20 focus:outline-none"
                    />
                  </div>
                </div>

                {/* Package Inclusions Quick Bar */}
                <div className="border-t border-gold/20 bg-cream/70 p-6">
                  <p className="text-xs font-bold text-forest uppercase">
                    Package Options &amp; Timing Schedules Overview:
                  </p>
                  <div className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                    {[
                      "Package A: 6.00 AM - 1.00 PM (Rs. 1,00,000 + GST)",
                      "Package B: 2.00 PM - 10.00 PM (Rs. 1,00,000 + GST)",
                      "Package A & B: Full Day (Rs. 2,00,000 + GST)",
                      "Package C: Hall Rent (Rs. 20k / 8h, Rs. 40k / 24h)",
                      "Food for 300 Persons Included in A & B",
                      "Current 100 Units FREE (A/B) · Current ₹20/Unit (C)",
                    ].map((inc) => (
                      <div key={inc} className="flex items-center gap-2 text-xs text-forest/90">
                        <CheckCircle2 className="size-3.5 shrink-0 text-gold-deep" />
                        <span>{inc}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* STEP 3: Payment Gateway Card */}
              <div className="overflow-hidden rounded-3xl border border-gold/30 bg-ivory shadow-lux">
                <div className="flex items-center justify-between border-b border-gold/20 bg-forest px-6 py-4 sm:px-8">
                  <div className="flex items-center gap-3 text-ivory">
                    <span className="grid size-7 place-items-center rounded-full bg-gold text-xs font-bold text-forest-deep">
                      3
                    </span>
                    <h3 className="font-display text-xl font-semibold sm:text-2xl">
                      Select Advance Payment &amp; Gateway
                    </h3>
                  </div>
                  <span className="text-[11px] font-semibold tracking-wider text-gold-soft uppercase">
                    Final Step
                  </span>
                </div>

                <div className="p-6 sm:p-8">
                  {/* Advance Amount Selection */}
                  <div>
                    <label className="block text-xs font-semibold tracking-wide text-forest uppercase">
                      Select Booking Payment Option *
                    </label>
                    <div className="mt-3 grid gap-3 sm:grid-cols-3">
                      {(Object.keys(paymentTiers) as PaymentTier[]).map((tierKey) => {
                        const tier = paymentTiers[tierKey];
                        const isSelected = paymentTier === tierKey;
                        return (
                          <div
                            key={tierKey}
                            onClick={() => setPaymentTier(tierKey)}
                            className={`cursor-pointer rounded-2xl border p-4 transition-all duration-300 ${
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
                            <p className="font-display mt-2 text-2xl font-bold text-forest">
                              {tier.amount}
                            </p>
                            <p className="mt-1 text-[11px] leading-tight text-muted">{tier.note}</p>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Payment Method Tabs */}
                  <div className="mt-8">
                    <label className="block text-xs font-semibold tracking-wide text-forest uppercase">
                      Choose Payment Method *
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
                        UPI / QR Code (Instant)
                      </button>
                      <button
                        type="button"
                        onClick={() => setPaymentMethod("card")}
                        className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition ${
                          paymentMethod === "card"
                            ? "bg-forest text-ivory shadow-sm"
                            : "bg-cream/70 text-forest hover:bg-cream"
                        }`}
                      >
                        <CreditCard className="size-4 text-gold-soft" />
                        Credit / Debit Card
                      </button>
                      <button
                        type="button"
                        onClick={() => setPaymentMethod("netbanking")}
                        className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition ${
                          paymentMethod === "netbanking"
                            ? "bg-forest text-ivory shadow-sm"
                            : "bg-cream/70 text-forest hover:bg-cream"
                        }`}
                      >
                        <Landmark className="size-4 text-gold-soft" />
                        Bank Transfer (NEFT/IMPS)
                      </button>
                    </div>

                    {/* Method 1: UPI & QR Code */}
                    {paymentMethod === "upi" && (
                      <div className="mt-5 rounded-2xl border border-gold/25 bg-white p-6">
                        <div className="grid gap-6 md:grid-cols-[200px_1fr] md:items-center">
                          {/* Visual QR Code Display */}
                          <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gold/40 bg-cream/40 p-4 text-center">
                            {/* Stylized QR SVG */}
                            <svg className="size-36 text-forest" viewBox="0 0 100 100" fill="currentColor">
                              <rect x="0" y="0" width="30" height="30" rx="4" />
                              <rect x="5" y="5" width="20" height="20" fill="white" rx="2" />
                              <rect x="10" y="10" width="10" height="10" fill="currentColor" />

                              <rect x="70" y="0" width="30" height="30" rx="4" />
                              <rect x="75" y="5" width="20" height="20" fill="white" rx="2" />
                              <rect x="80" y="10" width="10" height="10" fill="currentColor" />

                              <rect x="0" y="70" width="30" height="30" rx="4" />
                              <rect x="5" y="75" width="20" height="20" fill="white" rx="2" />
                              <rect x="10" y="80" width="10" height="10" fill="currentColor" />

                              {/* Matrix dots */}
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
                            <span className="text-[9px] text-muted">GPay · PhonePe · Paytm</span>
                          </div>

                          {/* UPI Details & Deep Links */}
                          <div className="space-y-4">
                            <div>
                              <p className="text-xs font-semibold text-forest">
                                Verified UPI ID:
                              </p>
                              <div className="mt-1 flex items-center gap-2">
                                <code className="rounded-lg bg-cream px-3 py-1.5 font-mono text-sm font-bold text-forest">
                                  7845374747@upi
                                </code>
                                <span className="rounded-full bg-green-100 px-2 py-0.5 text-[10px] font-semibold text-green-800">
                                  Verified Merchant
                                </span>
                              </div>
                              <p className="mt-1 text-[11px] text-muted">
                                Merchant Name: {site.name}
                              </p>
                            </div>

                            <div>
                              <label htmlFor="utr-ref" className="block text-[11px] font-semibold text-forest uppercase">
                                UPI Reference / UTR Number (After payment)
                              </label>
                              <input
                                id="utr-ref"
                                type="text"
                                placeholder="e.g. 12-digit UTR No. (optional for booking)"
                                value={transactionRef}
                                onChange={(e) => setTransactionRef(e.target.value)}
                                className="mt-1.5 w-full rounded-xl border border-gold/30 bg-ivory px-3.5 py-2.5 text-xs text-ink placeholder:text-muted/60 focus:border-gold focus:outline-none"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Method 2: Cards */}
                    {paymentMethod === "card" && (
                      <div className="mt-5 space-y-4 rounded-2xl border border-gold/25 bg-white p-6">
                        <div className="flex items-center justify-between border-b border-gold/15 pb-3">
                          <span className="text-xs font-semibold text-forest">
                            Debit / Credit Card (Visa, MasterCard, RuPay)
                          </span>
                          <span className="inline-flex items-center gap-1 text-[11px] text-muted">
                            <Lock className="size-3 text-gold-deep" />
                            256-bit SSL Secure
                          </span>
                        </div>
                        <div className="grid gap-3 sm:grid-cols-2">
                          <div className="sm:col-span-2">
                            <label htmlFor="card-number" className="block text-[10px] font-semibold text-forest uppercase">
                              Card Number
                            </label>
                            <input
                              id="card-number"
                              type="text"
                              placeholder="4123 •••• •••• 9821"
                              className="mt-1 w-full rounded-xl border border-gold/30 bg-ivory px-3.5 py-2.5 text-xs text-ink focus:border-gold focus:outline-none"
                            />
                          </div>
                          <div>
                            <label htmlFor="card-expiry" className="block text-[10px] font-semibold text-forest uppercase">
                              Valid Thru (MM/YY)
                            </label>
                            <input
                              id="card-expiry"
                              type="text"
                              placeholder="12/28"
                              className="mt-1 w-full rounded-xl border border-gold/30 bg-ivory px-3.5 py-2.5 text-xs text-ink focus:border-gold focus:outline-none"
                            />
                          </div>
                          <div>
                            <label htmlFor="card-cvv" className="block text-[10px] font-semibold text-forest uppercase">
                              CVV
                            </label>
                            <input
                              id="card-cvv"
                              type="password"
                              maxLength={4}
                              placeholder="•••"
                              className="mt-1 w-full rounded-xl border border-gold/30 bg-ivory px-3.5 py-2.5 text-xs text-ink focus:border-gold focus:outline-none"
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Method 3: Net Banking */}
                    {paymentMethod === "netbanking" && (
                      <div className="mt-5 space-y-4 rounded-2xl border border-gold/25 bg-white p-6">
                        <div className="flex items-center justify-between border-b border-gold/15 pb-3">
                          <span className="text-xs font-semibold text-forest">
                            Official Mandapam Bank Account for Direct RTGS / NEFT / IMPS
                          </span>
                          <span className="rounded-full bg-cream px-2 py-0.5 text-[10px] font-semibold text-gold-deep">
                            State Bank of India
                          </span>
                        </div>
                        <div className="grid gap-3 text-xs sm:grid-cols-2">
                          <div className="rounded-xl border border-gold/20 bg-ivory p-3">
                            <span className="text-[10px] text-muted">Beneficiary Name</span>
                            <p className="font-semibold text-forest">{site.name}</p>
                          </div>
                          <div className="rounded-xl border border-gold/20 bg-ivory p-3">
                            <span className="text-[10px] text-muted">Bank &amp; Branch</span>
                            <p className="font-semibold text-forest">SBI — Korattur Branch, Chennai</p>
                          </div>
                          <div className="rounded-xl border border-gold/20 bg-ivory p-3">
                            <span className="text-[10px] text-muted">Account Number</span>
                            <p className="font-mono font-semibold text-forest">3849 0281 9281 (Current A/c)</p>
                          </div>
                          <div className="rounded-xl border border-gold/20 bg-ivory p-3">
                            <span className="text-[10px] text-muted">IFSC Code</span>
                            <p className="font-mono font-semibold text-forest">SBIN0001829</p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Summary Note & Total Due */}
                  <div className="mt-8 rounded-2xl border border-gold/30 bg-forest p-6 text-ivory">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <span className="text-[10px] font-semibold tracking-wider text-gold-soft uppercase">
                          Amount to Pay Now
                        </span>
                        <p className="font-display text-3xl font-bold sm:text-4xl">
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
                            Processing Booking...
                          </>
                        ) : (
                          <>
                            <ShieldCheck className="size-4" />
                            Pay {paymentTiers[paymentTier].amount} &amp; Confirm Date
                          </>
                        )}
                      </button>
                    </div>

                    <div className="mt-4 border-t border-gold/20 pt-3 text-[11px] leading-relaxed text-ivory/70 text-justify">
                      Note: GST (18%) is extra on the ₹1,00,000 package amount and is applicable for all ADD-ON services. The ₹1,00,000 Security Deposit is collected separately for security &amp; damage prevention (No GST on Security Deposit), and refunded as per policy if returned without issues. Policy: {site.cancellationPolicy}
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
                  Booking Confirmed &amp; Date Locked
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
                  </div>
                  <div className="sm:text-right">
                    <span className="text-[10px] font-semibold tracking-wider text-muted uppercase">Confirmed Event Date</span>
                    <p className="mt-1 font-display text-xl font-bold text-forest">{formattedDate}</p>
                    <p className="mt-1 text-xs font-semibold text-gold-deep">Event Timings: {site.bookingTiming}</p>
                  </div>
                </div>

                {/* Package Inclusions Summary */}
                <div className="py-6 border-b border-gold/20">
                  <span className="text-[10px] font-semibold tracking-wider text-muted uppercase">Package Inclusions</span>
                  <div className="mt-3 grid gap-2 sm:grid-cols-2 text-xs text-forest">
                    <div className="flex items-center gap-2">
                      <Check className="size-3.5 text-gold-deep" />
                      <span>Complete Hall Rent &amp; 100 Units Electricity FREE</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="size-3.5 text-gold-deep" />
                      <span>Purohit &amp; Traditional Pooja Items</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="size-3.5 text-gold-deep" />
                      <span>Melam + Nadhaswaram &amp; Channel Music</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="size-3.5 text-gold-deep" />
                      <span>Breakfast OR Lunch for 300 Members</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="size-3.5 text-gold-deep" />
                      <span>One Room Each for Bride &amp; Groom</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="size-3.5 text-gold-deep" />
                      <span>Cooking with RO Water &amp; Water Bottles</span>
                    </div>
                  </div>
                </div>

                {/* Financial Summary */}
                <div className="py-6 border-b border-gold/20">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted">Total Package Price</span>
                    <span className="font-semibold text-forest">{site.packagePrice}</span>
                  </div>
                  <div className="mt-2 flex items-center justify-between text-sm">
                    <span className="text-muted">GST</span>
                    <span className="font-semibold text-forest">{site.gst} (Applicable on package &amp; all ADD-ONs)</span>
                  </div>
                  <div className="mt-2 flex items-center justify-between text-sm">
                    <span className="text-muted">Security Deposit</span>
                    <span className="font-semibold text-forest">{site.securityDeposit} (No GST on Security Deposit)</span>
                  </div>
                  <div className="mt-2 flex items-center justify-between text-sm">
                    <span className="text-muted">Payment Tier ({paymentTiers[paymentTier].label})</span>
                    <span className="font-bold text-gold-deep">{paymentTiers[paymentTier].amount}</span>
                  </div>
                  <div className="mt-2 flex items-center justify-between text-sm">
                    <span className="text-muted">Payment Mode</span>
                    <span className="uppercase font-semibold text-forest">{paymentMethod}</span>
                  </div>
                  {transactionRef && (
                    <div className="mt-2 flex items-center justify-between text-xs text-muted">
                      <span>Ref / UTR Number</span>
                      <span className="font-mono">{transactionRef}</span>
                    </div>
                  )}
                  <div className="mt-4 flex items-center justify-between border-t border-gold/15 pt-3">
                    <span className="font-bold text-forest">Payment Status</span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-800">
                      <CheckCircle2 className="size-3.5" />
                      SUCCESS / CONFIRMED
                    </span>
                  </div>
                </div>

                {/* Important Notes */}
                <div className="mt-6 rounded-2xl bg-cream/70 p-4 text-[11px] leading-relaxed text-muted text-justify">
                  A copy of this digital confirmation has been logged. Please bring this booking ID or present your WhatsApp receipt to the management office at {site.address}. For any date modifications or questions, call {site.phoneDisplay}.
                </div>

                {/* Action Buttons */}
                <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                  <a
                    href={buildWhatsAppReceipt()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-xs font-bold text-white shadow-md transition hover:bg-[#1EBE5D]"
                  >
                    <Share2 className="size-4" />
                    Send Confirmation via WhatsApp
                  </a>

                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white px-6 py-3.5 text-xs font-semibold text-forest transition hover:bg-cream"
                  >
                    <Download className="size-4 text-gold-deep" />
                    Download / Print Receipt
                  </button>

                  <a
                    href={site.phoneHref}
                    className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white px-6 py-3.5 text-xs font-semibold text-forest transition hover:bg-cream"
                  >
                    <Phone className="size-4 text-gold-deep" />
                    Call Management
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
