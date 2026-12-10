import { NextRequest, NextResponse } from "next/server";
import {
  normalizePhone,
  requestOtpForLead,
  verifyOtpForLead,
} from "@/lib/leads-store";
import { dispatchLeadQueryAlert } from "@/lib/notifications";
import { MAX_GUESTS } from "@/lib/site-data";

async function sendSmsOtp(
  phoneRaw: string,
  otpCode: string,
  loginId: string,
): Promise<{ ok: true } | { ok: false; configured: boolean; error: string }> {
  const digits10 = normalizePhone(phoneRaw);
  const e164 = phoneRaw.trim().startsWith("+")
    ? phoneRaw.trim()
    : `+91${digits10}`;
  const messageText = `Your Budzet Kalyanam verification OTP is ${otpCode}. Valid for 10 minutes. Login ID: ${loginId}`;

  // 1. Fast2SMS (India OTP route)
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
          route: "otp",
          variables_values: otpCode,
          numbers: digits10,
        }),
      });
      if (res.ok) return { ok: true };
      const errBody = await res.text();
      return {
        ok: false,
        configured: true,
        error: `Fast2SMS delivery failed: ${errBody || res.status}`,
      };
    } catch {
      return { ok: false, configured: true, error: "Fast2SMS network error." };
    }
  }

  // 2. MSG91 OTP API
  const msg91Key = process.env.MSG91_AUTH_KEY;
  const msg91TemplateId = process.env.MSG91_TEMPLATE_ID;
  if (msg91Key && msg91TemplateId) {
    try {
      const url = new URL("https://control.msg91.com/api/v5/otp");
      url.searchParams.set("template_id", msg91TemplateId);
      url.searchParams.set("mobile", e164.replace(/^\+/, ""));
      url.searchParams.set("otp", otpCode);
      const res = await fetch(url.toString(), {
        method: "POST",
        headers: { authkey: msg91Key },
      });
      if (res.ok) return { ok: true };
      const errBody = await res.text();
      return {
        ok: false,
        configured: true,
        error: `MSG91 delivery failed: ${errBody || res.status}`,
      };
    } catch {
      return { ok: false, configured: true, error: "MSG91 network error." };
    }
  }

  // 3. Twilio REST API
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
      if (res.ok) return { ok: true };
      const errBody = await res.text();
      return {
        ok: false,
        configured: true,
        error: `Twilio SMS failed: ${errBody || res.status}`,
      };
    } catch {
      return { ok: false, configured: true, error: "Twilio network error." };
    }
  }

  // 4. Generic SMS Webhook
  const smsWebhook = process.env.SMS_WEBHOOK_URL;
  if (smsWebhook) {
    try {
      const res = await fetch(smsWebhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phone: digits10,
          e164,
          otp: otpCode,
          loginId,
          message: messageText,
        }),
      });
      if (res.ok) return { ok: true };
      return {
        ok: false,
        configured: true,
        error: `SMS webhook returned status ${res.status}.`,
      };
    } catch {
      return { ok: false, configured: true, error: "SMS webhook network error." };
    }
  }

  return {
    ok: false,
    configured: false,
    error:
      "SMS OTP gateway is not configured in .env.local. Set FAST2SMS_API_KEY, MSG91_AUTH_KEY + MSG91_TEMPLATE_ID, TWILIO_* credentials, or SMS_WEBHOOK_URL to send OTP to the mobile number.",
  };
}

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 },
    );
  }

  const action = String(body.action ?? "");

  if (action === "request") {
    const name = String(body.name ?? "").trim();
    const phone = String(body.phone ?? "").trim();
    const email = String(body.email ?? "").trim();
    const occasion = String(body.occasion ?? "").trim();
    const guests = String(body.guests ?? "").trim();

    if (!name || normalizePhone(phone).length < 10 || !email || !occasion || !guests) {
      return NextResponse.json(
        {
          error:
            "Please enter your Name, a valid 10-digit Phone number, Email ID, Occasion, and Number of Guests.",
        },
        { status: 400 },
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid Email ID." },
        { status: 400 },
      );
    }

    const guestNum = Number.parseInt(guests, 10);
    if (!Number.isFinite(guestNum) || guestNum < 1 || guestNum > MAX_GUESTS) {
      return NextResponse.json(
        {
          error: `Maximum guest capacity is ${MAX_GUESTS}. Please enter between 1 and ${MAX_GUESTS} guests.`,
        },
        { status: 400 },
      );
    }

    const preferredBookingId = body.bookingId
      ? String(body.bookingId).trim()
      : undefined;

    const requireOtp = process.env.REQUIRE_OTP_VERIFICATION === "true";
    const hasSmsProvider = Boolean(
      process.env.FAST2SMS_API_KEY ||
        (process.env.MSG91_AUTH_KEY && process.env.MSG91_TEMPLATE_ID) ||
        (process.env.TWILIO_ACCOUNT_SID &&
          process.env.TWILIO_AUTH_TOKEN &&
          process.env.TWILIO_FROM_NUMBER) ||
        process.env.SMS_WEBHOOK_URL,
    );
    const trialBypass =
      process.env.TRIAL_BYPASS_OTP === "true" || (!requireOtp && !hasSmsProvider);

    const { lead, otpCode } = await requestOtpForLead({
      name,
      phone,
      email,
      occasion,
      guests,
      preferredBookingId,
      autoVerify: trialBypass,
    });

    if (trialBypass) {
      await dispatchLeadQueryAlert(lead).catch(() => {});
      const response = NextResponse.json(
        {
          ok: true,
          bypassed: true,
          loginId: lead.loginId,
          lead,
        },
        { status: 200, headers: { "Cache-Control": "no-store" } },
      );
      response.cookies.set("bk_login_id", lead.loginId, {
        httpOnly: false,
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 30,
      });
      return response;
    }

    const smsResult = await sendSmsOtp(lead.phone, otpCode, lead.loginId);
    if (!smsResult.ok) {
      if (!smsResult.configured) {
        console.info(
          `[OTP GENERATED] Booking/Login ID: ${lead.loginId} | Mobile: ${lead.phone} | OTP: ${otpCode}`,
        );
        return NextResponse.json(
          {
            ok: true,
            loginId: lead.loginId,
            smsDelivered: false,
          },
          { status: 200, headers: { "Cache-Control": "no-store" } },
        );
      }

      return NextResponse.json(
        {
          ok: false,
          loginId: lead.loginId,
          error: smsResult.error,
        },
        {
          status: 502,
          headers: { "Cache-Control": "no-store" },
        },
      );
    }

    return NextResponse.json(
      {
        ok: true,
        loginId: lead.loginId,
        smsDelivered: true,
      },
      { status: 200, headers: { "Cache-Control": "no-store" } },
    );
  }

  if (action === "verify") {
    const phone = String(body.phone ?? "").trim();
    const otp = String(body.otp ?? "").trim();

    if (!phone || !otp) {
      return NextResponse.json(
        { error: "Phone number and 6-digit OTP are required." },
        { status: 400 },
      );
    }

    const result = await verifyOtpForLead({ phone, otp });
    if (!result.ok) {
      return NextResponse.json(
        { error: result.error },
        { status: 401, headers: { "Cache-Control": "no-store" } },
      );
    }

    await dispatchLeadQueryAlert(result.lead).catch(() => {});
    const response = NextResponse.json(
      { ok: true, lead: result.lead },
      { status: 200, headers: { "Cache-Control": "no-store" } },
    );
    response.cookies.set("bk_login_id", result.lead.loginId, {
      httpOnly: false,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 30,
    });
    return response;
  }

  if (action === "logout") {
    const response = NextResponse.json(
      { ok: true },
      { status: 200, headers: { "Cache-Control": "no-store" } },
    );
    response.cookies.delete("bk_login_id");
    return response;
  }

  return NextResponse.json(
    { error: "Unsupported OTP action." },
    { status: 400 },
  );
}
