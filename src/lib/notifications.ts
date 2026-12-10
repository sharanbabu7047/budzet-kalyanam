import type { StoredBooking } from "@/lib/bookings-store";
import type { PublicLeadProfile } from "@/lib/leads-store";
import { site } from "@/lib/site-data";

export interface StoredInquiry {
  inquiryId: string;
  customerName: string;
  phone: string;
  email: string;
  eventDate: string;
  eventType: string;
  guests: string;
  cateringChoice: string;
  additionalFood: string;
  specialRequests: string;
  createdAt: string;
  notificationSummary?: string;
}

export interface ChannelDispatchResult {
  channel: "email" | "whatsapp" | "sms";
  recipient: string;
  status: "sent" | "queued_local" | "skipped_no_recipient" | "error";
  detail: string;
}

export interface DualNotificationReport {
  customer: {
    email: ChannelDispatchResult;
    whatsapp: ChannelDispatchResult;
    sms: ChannelDispatchResult;
  };
  owner: {
    email: ChannelDispatchResult;
    whatsapp: ChannelDispatchResult;
    sms: ChannelDispatchResult;
  };
  summary: string;
}

function normalizePhoneDigits10(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  return digits.length > 10 ? digits.slice(-10) : digits;
}

function toE164India(raw: string): string {
  const trimmed = raw.trim();
  if (trimmed.startsWith("+")) return trimmed;
  const digits = raw.replace(/\D/g, "");
  if (digits.startsWith("91") && digits.length === 12) return `+${digits}`;
  return `+91${normalizePhoneDigits10(raw)}`;
}

function toWaDigits(raw: string): string {
  const e164 = toE164India(raw);
  return e164.replace(/\D/g, "");
}

function formatInr(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export async function sendSmsText(
  phoneRaw: string,
  messageText: string,
): Promise<ChannelDispatchResult> {
  const trimmed = phoneRaw.trim();
  const digits10 = normalizePhoneDigits10(trimmed);
  if (digits10.length < 10) {
    return {
      channel: "sms",
      recipient: trimmed,
      status: "skipped_no_recipient",
      detail: "No valid 10-digit mobile number provided.",
    };
  }
  const e164 = toE164India(trimmed);

  // 1. Fast2SMS (India)
  const fast2smsKey = process.env.FAST2SMS_API_KEY;
  if (fast2smsKey) {
    try {
      const res = await fetch("https://www.fast2sms.com/dev/bulkV2", {
        method: "POST",
        headers: {
          authorization: fast2smsKey,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          route: "q",
          message: messageText,
          language: "english",
          flash: 0,
          numbers: digits10,
        }),
      });
      if (res.ok) {
        return { channel: "sms", recipient: e164, status: "sent", detail: "Sent via Fast2SMS." };
      }
      const errBody = await res.text();
      return {
        channel: "sms",
        recipient: e164,
        status: "error",
        detail: `Fast2SMS error: ${errBody || res.status}`,
      };
    } catch {
      return { channel: "sms", recipient: e164, status: "error", detail: "Fast2SMS network error." };
    }
  }

  // 2. Twilio SMS REST API
  const twilioSid = process.env.TWILIO_ACCOUNT_SID;
  const twilioToken = process.env.TWILIO_AUTH_TOKEN;
  const twilioFrom = process.env.TWILIO_FROM_NUMBER;
  if (twilioSid && twilioToken && twilioFrom) {
    try {
      const auth = Buffer.from(`${twilioSid}:${twilioToken}`).toString("base64");
      const params = new URLSearchParams({
        To: e164,
        From: twilioFrom,
        Body: messageText,
      });
      const res = await fetch(
        `https://api.twilio.com/2010-04-01/Accounts/${encodeURIComponent(twilioSid)}/Messages.json`,
        {
          method: "POST",
          headers: {
            Authorization: `Basic ${auth}`,
            "Content-Type": "application/x-www-form-urlencoded",
          },
          body: params.toString(),
        },
      );
      if (res.ok) {
        return { channel: "sms", recipient: e164, status: "sent", detail: "Sent via Twilio SMS." };
      }
      const errBody = await res.text();
      return {
        channel: "sms",
        recipient: e164,
        status: "error",
        detail: `Twilio SMS error: ${errBody || res.status}`,
      };
    } catch {
      return { channel: "sms", recipient: e164, status: "error", detail: "Twilio SMS network error." };
    }
  }

  // 3. Generic SMS Webhook
  const smsWebhook = process.env.SMS_WEBHOOK_URL;
  if (smsWebhook) {
    try {
      const res = await fetch(smsWebhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: digits10, e164, message: messageText }),
      });
      if (res.ok) {
        return { channel: "sms", recipient: e164, status: "sent", detail: "Sent via SMS webhook." };
      }
      return {
        channel: "sms",
        recipient: e164,
        status: "error",
        detail: `SMS webhook returned ${res.status}.`,
      };
    } catch {
      return { channel: "sms", recipient: e164, status: "error", detail: "SMS webhook network error." };
    }
  }

  console.info(`[SMS QUEUED - TRIAL] To: ${e164} | ${messageText}`);
  return {
    channel: "sms",
    recipient: e164,
    status: "queued_local",
    detail: "Queued in server log (configure SMS keys in .env.local to transmit live).",
  };
}

export async function sendWhatsAppText(
  phoneRaw: string,
  messageText: string,
  dataPayload?: unknown,
): Promise<ChannelDispatchResult> {
  const trimmed = phoneRaw.trim();
  const digits = toWaDigits(trimmed);
  if (digits.length < 10) {
    return {
      channel: "whatsapp",
      recipient: trimmed,
      status: "skipped_no_recipient",
      detail: "No valid WhatsApp mobile number provided.",
    };
  }
  const e164 = toE164India(trimmed);

  // 1. Meta WhatsApp Cloud API
  const waToken = process.env.WHATSAPP_CLOUD_TOKEN;
  const waPhoneId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  if (waToken && waPhoneId) {
    try {
      const res = await fetch(
        `https://graph.facebook.com/v20.0/${encodeURIComponent(waPhoneId)}/messages`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${waToken}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            messaging_product: "whatsapp",
            to: digits,
            type: "text",
            text: { body: messageText },
          }),
        },
      );
      if (res.ok) {
        return {
          channel: "whatsapp",
          recipient: e164,
          status: "sent",
          detail: "Sent via WhatsApp Cloud API.",
        };
      }
      const errBody = await res.text();
      return {
        channel: "whatsapp",
        recipient: e164,
        status: "error",
        detail: `WhatsApp Cloud error: ${errBody || res.status}`,
      };
    } catch {
      return {
        channel: "whatsapp",
        recipient: e164,
        status: "error",
        detail: "WhatsApp Cloud network error.",
      };
    }
  }

  // 2. Twilio WhatsApp
  const twilioSid = process.env.TWILIO_ACCOUNT_SID;
  const twilioToken = process.env.TWILIO_AUTH_TOKEN;
  const twilioWaFrom = process.env.TWILIO_WHATSAPP_FROM;
  if (twilioSid && twilioToken && twilioWaFrom) {
    try {
      const auth = Buffer.from(`${twilioSid}:${twilioToken}`).toString("base64");
      const params = new URLSearchParams({
        To: `whatsapp:${e164}`,
        From: twilioWaFrom.startsWith("whatsapp:")
          ? twilioWaFrom
          : `whatsapp:${twilioWaFrom}`,
        Body: messageText,
      });
      const res = await fetch(
        `https://api.twilio.com/2010-04-01/Accounts/${encodeURIComponent(twilioSid)}/Messages.json`,
        {
          method: "POST",
          headers: {
            Authorization: `Basic ${auth}`,
            "Content-Type": "application/x-www-form-urlencoded",
          },
          body: params.toString(),
        },
      );
      if (res.ok) {
        return {
          channel: "whatsapp",
          recipient: e164,
          status: "sent",
          detail: "Sent via Twilio WhatsApp.",
        };
      }
    } catch {
      // Fall through to queued log error
    }
  }

  // 3. Generic WhatsApp Webhook
  const waWebhook = process.env.WHATSAPP_WEBHOOK_URL;
  if (waWebhook) {
    try {
      const res = await fetch(waWebhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phone: normalizePhoneDigits10(trimmed),
          e164,
          whatsappNumber: digits,
          message: messageText,
          data: dataPayload,
        }),
      });
      if (res.ok) {
        return {
          channel: "whatsapp",
          recipient: e164,
          status: "sent",
          detail: "Sent via WhatsApp webhook.",
        };
      }
      return {
        channel: "whatsapp",
        recipient: e164,
        status: "error",
        detail: `WhatsApp webhook returned ${res.status}.`,
      };
    } catch {
      return {
        channel: "whatsapp",
        recipient: e164,
        status: "error",
        detail: "WhatsApp webhook network error.",
      };
    }
  }

  console.info(`[WHATSAPP QUEUED - TRIAL] To: ${e164} | ${messageText}`);
  return {
    channel: "whatsapp",
    recipient: e164,
    status: "queued_local",
    detail: "Queued in server log (configure WhatsApp Cloud API or WHATSAPP_WEBHOOK_URL to transmit live).",
  };
}

export async function sendEmailMessage(input: {
  to: string;
  subject: string;
  text: string;
  dataPayload?: unknown;
}): Promise<ChannelDispatchResult> {
  const recipient = input.to.trim();
  if (!recipient || !recipient.includes("@")) {
    return {
      channel: "email",
      recipient,
      status: "skipped_no_recipient",
      detail: "No email address provided.",
    };
  }

  // 1. Resend API
  const resendKey = process.env.RESEND_API_KEY;
  const emailFrom =
    process.env.EMAIL_FROM || `${site.shortName} <bookings@budzetkalyanam.in>`;
  if (resendKey) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: emailFrom,
          to: [recipient],
          subject: input.subject,
          text: input.text,
        }),
      });
      if (res.ok) {
        return {
          channel: "email",
          recipient,
          status: "sent",
          detail: "Sent via Resend Email API.",
        };
      }
      const errBody = await res.text();
      return {
        channel: "email",
        recipient,
        status: "error",
        detail: `Resend email error: ${errBody || res.status}`,
      };
    } catch {
      return {
        channel: "email",
        recipient,
        status: "error",
        detail: "Resend email network error.",
      };
    }
  }

  // 2. Generic Email Webhook
  const emailWebhook = process.env.EMAIL_WEBHOOK_URL;
  if (emailWebhook) {
    try {
      const res = await fetch(emailWebhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          from: emailFrom,
          to: recipient,
          subject: input.subject,
          text: input.text,
          data: input.dataPayload,
        }),
      });
      if (res.ok) {
        return {
          channel: "email",
          recipient,
          status: "sent",
          detail: "Sent via Email webhook.",
        };
      }
      return {
        channel: "email",
        recipient,
        status: "error",
        detail: `Email webhook returned ${res.status}.`,
      };
    } catch {
      return {
        channel: "email",
        recipient,
        status: "error",
        detail: "Email webhook network error.",
      };
    }
  }

  console.info(
    `[EMAIL QUEUED - TRIAL] To: ${recipient} | Subject: ${input.subject}\n${input.text}`,
  );
  return {
    channel: "email",
    recipient,
    status: "queued_local",
    detail: "Queued locally (configure RESEND_API_KEY or EMAIL_WEBHOOK_URL in .env.local for live delivery).",
  };
}

function getOwnerTargets() {
  return {
    email: process.env.OWNER_NOTIFY_EMAIL || site.email,
    phone: process.env.OWNER_NOTIFY_PHONE || site.whatsappNumber,
    whatsapp: process.env.OWNER_WHATSAPP_NUMBER || site.whatsappNumber,
  };
}

function summarizeReport(
  customer: DualNotificationReport["customer"],
  owner: DualNotificationReport["owner"],
): string {
  const custLive = [customer.email, customer.whatsapp, customer.sms].filter(
    (c) => c.status === "sent",
  ).length;
  const ownerLive = [owner.email, owner.whatsapp, owner.sms].filter(
    (c) => c.status === "sent",
  ).length;

  if (custLive > 0 || ownerLive > 0) {
    return `Dispatched live (${custLive} customer / ${ownerLive} management channels) & saved in DB.`;
  }
  return "Customer Thank-You & Management Query alerts (Email, WhatsApp, SMS + DB) logged & ready for live gateway keys in .env.local.";
}

export async function dispatchInquiryNotifications(
  inquiry: StoredInquiry,
): Promise<DualNotificationReport> {
  const ownerTargets = getOwnerTargets();

  const customerText = [
    `Thank you for choosing ${site.name}!`,
    "",
    `Dear ${inquiry.customerName},`,
    `We have received your booking inquiry (${inquiry.inquiryId}). Our team will get back to you shortly.`,
    "",
    `Event Date: ${inquiry.eventDate}`,
    `Occasion: ${inquiry.eventType}`,
    `Guests: ${inquiry.guests}`,
    inquiry.cateringChoice ? `Catering: ${inquiry.cateringChoice}` : "",
    inquiry.additionalFood ? `Add-Ons Requested: ${inquiry.additionalFood}` : "",
    inquiry.specialRequests ? `Notes: ${inquiry.specialRequests}` : "",
    "",
    `For immediate assistance, call ${site.phoneDisplay}.`,
    `— ${site.name} Team`,
  ]
    .filter(Boolean)
    .join("\n");

  const customerShortMsg = `Thank you for choosing ${site.shortName}! Inquiry ${inquiry.inquiryId} received for ${inquiry.eventDate} (${inquiry.guests} guests). Call ${site.phoneDisplay} for details.`;

  const ownerText = [
    `NEW BOOKING QUERY RECEIVED — ${inquiry.inquiryId}`,
    `Customer: ${inquiry.customerName}`,
    `Phone: ${inquiry.phone}`,
    `Email: ${inquiry.email || "—"}`,
    `Event Date: ${inquiry.eventDate}`,
    `Occasion: ${inquiry.eventType}`,
    `Guests: ${inquiry.guests}`,
    `Catering: ${inquiry.cateringChoice || "—"}`,
    `Add-Ons: ${inquiry.additionalFood || "—"}`,
    `Special Notes: ${inquiry.specialRequests || "—"}`,
    `Saved in DB: data/inquiries.json (/enquiries)`,
  ].join("\n");

  const [custEmail, custWa, custSms, ownEmail, ownWa, ownSms] = await Promise.all([
    sendEmailMessage({
      to: inquiry.email,
      subject: `Thank you for choosing ${site.shortName} — We received your inquiry (${inquiry.inquiryId})`,
      text: customerText,
      dataPayload: inquiry,
    }),
    sendWhatsAppText(inquiry.phone, customerText, inquiry),
    sendSmsText(inquiry.phone, customerShortMsg),
    sendEmailMessage({
      to: ownerTargets.email,
      subject: `[Query Received] ${inquiry.customerName} (${inquiry.phone}) — ${inquiry.eventDate}`,
      text: ownerText,
      dataPayload: inquiry,
    }),
    sendWhatsAppText(ownerTargets.whatsapp, ownerText, inquiry),
    sendSmsText(
      ownerTargets.phone,
      `Query ${inquiry.inquiryId}: ${inquiry.customerName} (${inquiry.phone}) for ${inquiry.eventDate}, ${inquiry.guests} guests.`,
    ),
  ]);

  const customer = { email: custEmail, whatsapp: custWa, sms: custSms };
  const owner = { email: ownEmail, whatsapp: ownWa, sms: ownSms };
  return { customer, owner, summary: summarizeReport(customer, owner) };
}

export async function dispatchBookingConfirmationNotifications(
  booking: StoredBooking,
): Promise<DualNotificationReport> {
  const ownerTargets = getOwnerTargets();
  const customMenuLines =
    booking.menuCustomizations && Object.keys(booking.menuCustomizations).length > 0
      ? Object.entries(booking.menuCustomizations)
          .map(([k, v]) => `  - ${k}: ${v}`)
          .join("\n")
      : "";
  const addOnsLines =
    booking.addOns && booking.addOns.length > 0
      ? booking.addOns.map((a) => `  - ${a.title} (${a.priceLabel})`).join("\n")
      : "";

  const customerText = [
    `Thank you for choosing ${site.name}!`,
    "",
    `Dear ${booking.customerName},`,
    `Your booking is CONFIRMED & LOCKED.`,
    "",
    `Booking / Login ID: ${booking.bookingId}`,
    `Transaction / UTR ID: ${booking.transactionRef}`,
    `Event Date: ${booking.date}`,
    `Schedule: ${booking.scheduleLabel}`,
    `Package: ${booking.packageName}`,
    `Occasion: ${booking.eventType} · ${booking.guests} Guests`,
    booking.menuSelection ? `Meal Plan: ${booking.menuSelection}` : "",
    booking.breakfastChoice ? `Breakfast Variety: ${booking.breakfastChoice}` : "",
    customMenuLines ? `Selected Menu Choices:\n${customMenuLines}` : "",
    addOnsLines ? `Selected Add-Ons:\n${addOnsLines}` : "",
    booking.specialRequests ? `Special Notes: ${booking.specialRequests}` : "",
    "",
    `Subtotal (Before GST): ${formatInr(booking.baseAmount)}`,
    `GST (18%): ${formatInr(booking.gstAmount)}`,
    `Refundable Deposit: ${formatInr(booking.refundableDeposit ?? 100000)}`,
    `Grand Total: ${booking.paymentAmount}`,
    "",
    `Support: ${site.phoneDisplay}`,
  ]
    .filter(Boolean)
    .join("\n");

  const customerSms = `Thank you for choosing ${site.shortName}! Booking ${booking.bookingId} CONFIRMED for ${booking.date}. UTR: ${booking.transactionRef}. Total: ${booking.paymentAmount}.`;

  const ownerText = [
    `BOOKING CONFIRMED & DB UPDATED — ${booking.bookingId}`,
    `UTR / Txn ID: ${booking.transactionRef}`,
    `Customer: ${booking.customerName} | Phone: ${booking.phone} | Email: ${booking.email || "—"}`,
    booking.gstNumber ? `GSTIN: ${booking.gstNumber}` : "",
    `Date: ${booking.date} | ${booking.scheduleLabel}`,
    `Package: ${booking.packageName}`,
    `Occasion: ${booking.eventType} · Guests: ${booking.guests}`,
    booking.menuSelection ? `Meal Plan: ${booking.menuSelection}` : "",
    customMenuLines ? `Menu Picks:\n${customMenuLines}` : "",
    addOnsLines ? `Add-Ons:\n${addOnsLines}` : "",
    booking.specialRequests ? `Special Notes: ${booking.specialRequests}` : "",
    `Grand Total: ${booking.paymentAmount}`,
    `View full DB record at /enquiries`,
  ]
    .filter(Boolean)
    .join("\n");

  const ownerSms = `Confirmed ${booking.bookingId} (${booking.date}) by ${booking.customerName} ${booking.phone}. UTR ${booking.transactionRef}. Total ${booking.paymentAmount}.`;

  const [custEmail, custWa, custSms, ownEmail, ownWa, ownSms] = await Promise.all([
    sendEmailMessage({
      to: booking.email,
      subject: `Thank you for choosing ${site.shortName} — Booking Confirmed (${booking.bookingId})`,
      text: customerText,
      dataPayload: booking,
    }),
    sendWhatsAppText(booking.phone, customerText, booking),
    sendSmsText(booking.phone, customerSms),
    sendEmailMessage({
      to: ownerTargets.email,
      subject: `[Booking Confirmed] ${booking.bookingId} · UTR ${booking.transactionRef} · ${booking.customerName}`,
      text: ownerText,
      dataPayload: booking,
    }),
    sendWhatsAppText(ownerTargets.whatsapp, ownerText, booking),
    sendSmsText(ownerTargets.phone, ownerSms),
  ]);

  const customer = { email: custEmail, whatsapp: custWa, sms: custSms };
  const owner = { email: ownEmail, whatsapp: ownWa, sms: ownSms };
  return { customer, owner, summary: summarizeReport(customer, owner) };
}

export async function dispatchLeadQueryAlert(
  lead: PublicLeadProfile,
): Promise<void> {
  const ownerTargets = getOwnerTargets();
  const alertText = [
    `NEW AVAILABILITY QUERY LOGGED — ${lead.loginId}`,
    `Name: ${lead.name}`,
    `Mobile: ${lead.phone}`,
    lead.email ? `Email: ${lead.email}` : "",
    `Occasion: ${lead.occasion}`,
    `Guests: ${lead.guests}`,
    `Status: ${lead.status}`,
  ]
    .filter(Boolean)
    .join("\n");

  await Promise.all([
    sendEmailMessage({
      to: ownerTargets.email,
      subject: `[Enquiry Started] ${lead.loginId} · ${lead.name} (${lead.phone})`,
      text: alertText,
      dataPayload: lead,
    }),
    sendWhatsAppText(ownerTargets.whatsapp, alertText, lead),
    sendSmsText(
      ownerTargets.phone,
      `Query ${lead.loginId}: ${lead.name} (${lead.phone}), ${lead.occasion}, ${lead.guests} guests.`,
    ),
  ]);
}
