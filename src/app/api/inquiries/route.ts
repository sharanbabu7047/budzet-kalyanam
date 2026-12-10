import { NextRequest, NextResponse } from "next/server";
import { createInquiry, listInquiries } from "@/lib/inquiries-store";
import { dispatchInquiryNotifications } from "@/lib/notifications";
import { MAX_GUESTS } from "@/lib/site-data";

export async function GET() {
  const inquiries = await listInquiries();
  return NextResponse.json(
    { total: inquiries.length, inquiries },
    { status: 200, headers: { "Cache-Control": "no-store" } },
  );
}

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { error: "Invalid inquiry request payload." },
      { status: 400 },
    );
  }

  const customerName = String(body.customerName ?? "").trim();
  const phone = String(body.phone ?? "").trim();
  const email = String(body.email ?? "").trim();
  const eventDate = String(body.eventDate ?? "").trim();
  const eventType = String(body.eventType ?? "").trim();
  const guestsRaw = String(body.guests ?? "").trim();

  if (!customerName || !phone || !eventDate || !eventType || !guestsRaw) {
    return NextResponse.json(
      {
        error:
          "Please provide Customer Name, Phone, Event Date, Event Type, and Number of Guests.",
      },
      { status: 400 },
    );
  }

  const guestsNum = Number.parseInt(guestsRaw, 10);
  if (!Number.isFinite(guestsNum) || guestsNum < 1 || guestsNum > MAX_GUESTS) {
    return NextResponse.json(
      {
        error: `Maximum guest capacity is ${MAX_GUESTS}. Please enter between 1 and ${MAX_GUESTS} guests.`,
      },
      { status: 400 },
    );
  }

  const inquiry = await createInquiry({
    customerName,
    phone,
    email,
    eventDate,
    eventType,
    guests: String(guestsNum),
    cateringChoice: String(body.cateringChoice ?? ""),
    additionalFood: String(body.additionalFood ?? ""),
    specialRequests: String(body.specialRequests ?? ""),
  });

  const notifications = await dispatchInquiryNotifications(inquiry);

  return NextResponse.json(
    {
      ok: true,
      inquiry: {
        ...inquiry,
        notificationSummary: notifications.summary,
      },
      notifications,
    },
    { status: 201, headers: { "Cache-Control": "no-store" } },
  );
}
