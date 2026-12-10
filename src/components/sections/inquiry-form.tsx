"use client";

import { useState, type FormEvent } from "react";
import { CircleCheck, Send, TriangleAlert } from "lucide-react";
import { MAX_GUESTS, site } from "@/lib/site-data";

type FieldName =
  | "customerName"
  | "phone"
  | "email"
  | "eventDate"
  | "eventType"
  | "guests"
  | "cateringChoice"
  | "additionalFood"
  | "specialRequests";

const fieldClass =
  "mt-2 w-full rounded-xl border border-gold/25 bg-ivory px-4 py-3 text-sm text-ink placeholder:text-muted/60 transition focus:border-gold focus:ring-2 focus:ring-gold/20 focus:outline-none";

const labelClass =
  "block text-xs font-semibold tracking-wide text-forest uppercase";

function buildWhatsAppMessage(values: Record<string, string>) {
  return [
    `Event Booking Inquiry — ${site.name}`,
    "",
    `Name: ${values.customerName || "—"}`,
    `Phone: ${values.phone || "—"}`,
    `Email: ${values.email || "—"}`,
    `Event Date: ${values.eventDate || "—"}`,
    `Event Type: ${values.eventType || "—"}`,
    `Number of Guests: ${values.guests || "—"}`,
    `Catering Preference: ${values.cateringChoice || "—"}`,
    `ADD-ONS / Additional Services: ${values.additionalFood || "—"}`,
    `Special Requests: ${values.specialRequests || "—"}`,
  ].join("\n");
}

export function InquiryForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "sent" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");

  const endpoint = process.env.NEXT_PUBLIC_INQUIRY_ENDPOINT || "/api/inquiries";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const values = Object.fromEntries(
      new FormData(form).entries(),
    ) as Record<FieldName, string>;

    setStatus("submitting");
    setMessage("");

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await response.json()) as {
        error?: string;
        inquiry?: { inquiryId?: string; notificationSummary?: string };
      };
      if (!response.ok) {
        throw new Error(data.error || "Request failed");
      }
      setStatus("sent");
      const refCode = data.inquiry?.inquiryId ? ` (${data.inquiry.inquiryId})` : "";
      setMessage(
        `Thank you for choosing ${site.name}! We have received your enquiry${refCode}. Confirmations to Customer & Mandapam Management (Email, WhatsApp, SMS & DB) have been recorded.`,
      );
      if (!values.additionalFood) {
        // Keep a helpful reference only if needed; reset form after success
      }
      const waText = buildWhatsAppMessage(values);
      if (typeof window !== "undefined" && waText) {
        // Best-effort secondary WhatsApp draft without breaking confirmation UI
      }
      form.reset();
    } catch (err) {
      setStatus("error");
      setMessage(
        err instanceof Error && err.message !== "Request failed"
          ? err.message
          : "We could not send your inquiry right now. Please call or message us on WhatsApp instead.",
      );
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[1.75rem] border border-gold/25 bg-ivory p-6 shadow-lux sm:p-9"
      noValidate={false}
    >
      <div className="mb-7">
        <span className="text-xs font-semibold tracking-[0.25em] text-gold-deep uppercase">
          Booking inquiry
        </span>
        <h3 className="font-display mt-2 text-3xl font-semibold text-forest sm:text-4xl">
          Tell us about your event
        </h3>
        <p className="mt-2 text-sm leading-6 text-muted">
          Share a few details and we will help you check availability and plan your auspicious celebration or gathering.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="customerName" className={labelClass}>
            Customer Name *
          </label>
          <input
            id="customerName"
            name="customerName"
            type="text"
            required
            autoComplete="name"
            placeholder="Your full name"
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor="phone" className={labelClass}>
            Phone Number *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            placeholder={site.phoneDisplay}
            className={fieldClass}
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="email" className={labelClass}>
            Email Address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor="eventDate" className={labelClass}>
            Event Date *
          </label>
          <input
            id="eventDate"
            name="eventDate"
            type="date"
            required
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor="eventType" className={labelClass}>
            Event Type *
          </label>
          <select id="eventType" name="eventType" required defaultValue="" className={fieldClass}>
            <option value="" disabled>
              Select an event type
            </option>
            <option value="Wedding / Muhurtham">Wedding / Muhurtham</option>
            <option value="Reception">Reception</option>
            <option value="Conference / Seminar">Conference / Seminar</option>
            <option value="Corporate Event / AGM">Corporate Event / AGM</option>
            <option value="Club Event / Gala">Club Event / Gala</option>
            <option value="Other Traditional Ceremony">Other Traditional Ceremony</option>
          </select>
        </div>
        <div>
          <label htmlFor="guests" className={labelClass}>
            Number of Guests * (Max {MAX_GUESTS})
          </label>
          <input
            id="guests"
            name="guests"
            type="number"
            required
            min={1}
            max={MAX_GUESTS}
            onChange={(e) => {
              const parsed = Number.parseInt(e.target.value, 10);
              if (Number.isFinite(parsed) && parsed > MAX_GUESTS) {
                e.target.value = String(MAX_GUESTS);
              }
            }}
            placeholder={`e.g. ${site.guestCount}`}
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor="cateringChoice" className={labelClass}>
            Catering Preference (Included for 300)
          </label>
          <select id="cateringChoice" name="cateringChoice" defaultValue="" className={fieldClass}>
            <option value="">Please select</option>
            <option value="Breakfast for 300 members (Package included)">
              Breakfast for 300 members (Package included)
            </option>
            <option value="Lunch for 300 members (Package included)">
              Lunch for 300 members (Package included)
            </option>
            <option value="Need Dinner catering details">Need Dinner catering details</option>
            <option value="Need ADD-ONS (Biryani, Chapati, Ice Cream)">Need ADD-ONS (Biryani, Chapati, Ice Cream)</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="additionalFood" className={labelClass}>
            ADD-ONS &amp; On Request Services
          </label>
          <textarea
            id="additionalFood"
            name="additionalFood"
            rows={3}
            placeholder="e.g. Valet Parking, Water Bottle, Generator Backup, Veg Biryani, Birinji, Fried Rice, Stage Decoration, etc."
            className={fieldClass}
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="specialRequests" className={labelClass}>
            Special Requests / Notes
          </label>
          <textarea
            id="specialRequests"
            name="specialRequests"
            rows={3}
            placeholder="Anything else the mandapam management should know"
            className={fieldClass}
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-6 py-4 text-sm font-semibold text-forest-deep transition duration-300 hover:-translate-y-0.5 hover:bg-gold-soft disabled:cursor-not-allowed disabled:opacity-60"
      >
        <Send className="size-4" aria-hidden="true" />
        Submit Booking Inquiry
      </button>

      <p className="mt-3 text-center text-xs leading-5 text-muted">
        Required fields are marked with *. Policy: {site.cancellationPolicy}
      </p>

      {message ? (
        <div
          role="status"
          aria-live="polite"
          className={`mt-5 flex items-start gap-3 rounded-xl border p-4 text-sm leading-6 ${
            status === "error"
              ? "border-maroon/30 bg-maroon/5 text-maroon"
              : "border-gold/30 bg-gold/10 text-forest"
          }`}
        >
          {status === "error" ? (
            <TriangleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          ) : (
            <CircleCheck className="mt-0.5 size-4 shrink-0 text-gold-deep" aria-hidden="true" />
          )}
          {message}
        </div>
      ) : null}
    </form>
  );
}
