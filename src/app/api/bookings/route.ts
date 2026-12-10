import { NextRequest, NextResponse } from "next/server";
import {
  createBooking,
  listBookings,
  type AcOption,
  type BookingAddOnItem,
  type ScheduleSlotId,
} from "@/lib/bookings-store";
import { markLeadBookingCompleted } from "@/lib/leads-store";
import { dispatchBookingConfirmationNotifications } from "@/lib/notifications";
import {
  CHECKOUT_TERMS_AND_CONDITIONS,
  MAX_GUESTS,
  type PackageCode,
  type PackageDSession,
} from "@/lib/site-data";

function csvCell(value: string | number | undefined): string {
  const str = String(value ?? "");
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export async function GET(request: NextRequest) {
  const allBookings = await listBookings();
  const format = request.nextUrl.searchParams.get("format") ?? "json";
  const filterPhone = (request.nextUrl.searchParams.get("phone") ?? "")
    .replace(/\D/g, "")
    .slice(-10);
  const filterEmail = (request.nextUrl.searchParams.get("email") ?? "")
    .trim()
    .toLowerCase();

  const bookings =
    filterPhone || filterEmail
      ? allBookings.filter((b) => {
          const bPhone = (b.phone ?? "").replace(/\D/g, "").slice(-10);
          const bEmail = (b.email ?? "").trim().toLowerCase();
          return (
            (filterPhone.length >= 10 && bPhone === filterPhone) ||
            (Boolean(filterEmail) && bEmail === filterEmail)
          );
        })
      : allBookings;

  if (format === "csv") {
    const headers = [
      "Booking ID",
      "Login ID",
      "UTR / Transaction ID",
      "Customer Name",
      "Mobile Number",
      "Email ID",
      "GST Number",
      "Occasion",
      "No. of Guests",
      "Event Date",
      "Schedule Slot",
      "Package",
      "Meal Plan",
      "Breakfast Variety",
      "Add-Ons Summary",
      "Subtotal (Before GST)",
      "GST (18%)",
      "Refundable Deposit",
      "Total Amount (Incl. GST & Deposit)",
      "Special Requests",
      "Created At",
    ];

    const rows = bookings.map((b) =>
      [
        b.bookingId,
        b.loginId ?? "",
        b.transactionRef,
        b.customerName,
        b.phone,
        b.email,
        b.gstNumber ?? "",
        b.eventType,
        b.guests,
        b.date,
        b.scheduleLabel,
        b.packageName,
        b.menuSelection ?? "",
        b.breakfastChoice ?? "",
        (b.addOns ?? [])
          .map((a) => `${a.title} (${a.priceLabel})`)
          .join("; "),
        b.baseAmount,
        b.gstAmount,
        b.refundableDeposit ?? 100000,
        b.totalAmount,
        b.specialRequests,
        b.createdAt,
      ]
        .map(csvCell)
        .join(","),
    );

    const csv = [headers.join(","), ...rows].join("\n");
    return new NextResponse(csv, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": 'attachment; filename="budzet-kalyanam-bookings-db.csv"',
        "Cache-Control": "no-store",
      },
    });
  }

  return NextResponse.json(
    { total: bookings.length, bookings },
    { status: 200, headers: { "Cache-Control": "no-store" } },
  );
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

  const date = String(body.date ?? "");
  const slotId = String(body.slotId ?? "") as ScheduleSlotId;
  const acOption: AcOption = "with-ac";
  const packageName = String(body.packageName ?? "");
  const customerName = String(body.customerName ?? "").trim();
  const phone = String(body.phone ?? "").trim();

  if (!date || !slotId || !packageName || !customerName || !phone) {
    return NextResponse.json(
      { error: "Missing required booking fields." },
      { status: 400 },
    );
  }

  const today = new Date().toISOString().slice(0, 10);
  if (date < today) {
    return NextResponse.json(
      { error: "Cannot book a past date." },
      { status: 400 },
    );
  }

  const baseAmount = Number(body.baseAmount ?? 0);
  const gstAmount = Number(body.gstAmount ?? 0);
  const refundableDeposit =
    body.refundableDeposit !== undefined ? Number(body.refundableDeposit) : 100000;
  const totalAmount = Number(body.totalAmount ?? 0);
  const packageBaseAmount =
    body.packageBaseAmount !== undefined ? Number(body.packageBaseAmount) : undefined;
  const addOnsBaseAmount =
    body.addOnsBaseAmount !== undefined ? Number(body.addOnsBaseAmount) : 0;
  const rawAddOns = Array.isArray(body.addOns) ? body.addOns : [];
  const addOns: BookingAddOnItem[] = rawAddOns
    .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === "object"))
    .map((item) => ({
      id: String(item.id ?? ""),
      title: String(item.title ?? ""),
      quantity: item.quantity !== undefined ? Number(item.quantity) : undefined,
      priceLabel: String(item.priceLabel ?? ""),
      baseAmount: Number(item.baseAmount ?? 0),
    }))
    .filter((item) => item.id && item.title);

  const loginId =
    String(body.loginId ?? "").trim() ||
    request.cookies.get("bk_login_id")?.value ||
    undefined;
  const menuSelection =
    body.menuSelection !== undefined ? String(body.menuSelection) : undefined;
  const breakfastChoice =
    body.breakfastChoice !== undefined ? String(body.breakfastChoice) : undefined;
  const bookingId =
    body.bookingId !== undefined ? String(body.bookingId).trim() : undefined;
  const rawCustom =
    body.menuCustomizations && typeof body.menuCustomizations === "object"
      ? (body.menuCustomizations as Record<string, unknown>)
      : undefined;
  const menuCustomizations = rawCustom
    ? Object.fromEntries(
        Object.entries(rawCustom)
          .map(([k, v]) => [String(k).trim(), String(v ?? "").trim()])
          .filter(([k, v]) => k && v),
      )
    : undefined;

  const guestsRaw = String(body.guests ?? "300").trim();
  const guestsParsed = Number.parseInt(guestsRaw, 10);
  if (!Number.isFinite(guestsParsed) || guestsParsed < 1 || guestsParsed > MAX_GUESTS) {
    return NextResponse.json(
      { error: `Maximum guest capacity is ${MAX_GUESTS}. Please enter between 1 and ${MAX_GUESTS} guests.` },
      { status: 400 },
    );
  }

  const rawAcceptedTerms = Array.isArray(body.acceptedTerms)
    ? body.acceptedTerms.map((t) => String(t))
    : [];
  const missingTerms = CHECKOUT_TERMS_AND_CONDITIONS.filter(
    (term) => !rawAcceptedTerms.includes(term.id),
  );
  if (missingTerms.length > 0) {
    return NextResponse.json(
      {
        error:
          "All mandatory Terms & Conditions checkboxes must be accepted before booking.",
      },
      { status: 400 },
    );
  }

  const packageCode =
    body.packageCode && ["A", "B", "C", "D"].includes(String(body.packageCode))
      ? (String(body.packageCode) as PackageCode)
      : (slotId as PackageCode);
  const packageDSession =
    packageCode === "D" &&
    body.packageDSession &&
    ["morning", "evening", "24hrs"].includes(String(body.packageDSession))
      ? (String(body.packageDSession) as PackageDSession)
      : undefined;

  const result = await createBooking({
    bookingId,
    loginId,
    date,
    slotId,
    packageCode,
    packageDSession,
    acOption,
    packageName,
    packageBaseAmount,
    menuSelection,
    breakfastChoice,
    menuCustomizations,
    addOns,
    addOnsBaseAmount,
    customerName,
    phone,
    email: String(body.email ?? ""),
    gstNumber: body.gstNumber !== undefined ? String(body.gstNumber) : undefined,
    eventType: String(body.eventType ?? "Event"),
    guests: String(guestsParsed),
    paymentTier: String(body.paymentTier ?? "Order Summary (Incl. 18% GST & Refundable Deposit)"),
    baseAmount,
    gstAmount,
    refundableDeposit,
    totalAmount,
    paymentAmount: String(body.paymentAmount ?? "₹2,41,600"),
    paymentMethod: String(body.paymentMethod ?? "booking"),
    transactionRef: String(body.transactionRef ?? ""),
    specialRequests: String(body.specialRequests ?? ""),
    acceptedTerms: rawAcceptedTerms,
    termsAcceptedAt: new Date().toISOString(),
  });

  if (!result.ok) {
    return NextResponse.json(
      { error: result.error },
      { status: result.status, headers: { "Cache-Control": "no-store" } },
    );
  }

  await markLeadBookingCompleted(loginId, result.booking);

  const notifications = await dispatchBookingConfirmationNotifications(
    result.booking,
  );

  // Optional automated notification webhook (email / CRM / Google Sheets) after booking confirmation
  const bookingWebhook = process.env.BOOKING_WEBHOOK_URL;
  if (bookingWebhook) {
    try {
      await fetch(bookingWebhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(result.booking),
      });
    } catch {
      // Do not fail confirmed booking if optional webhook errors
    }
  }

  return NextResponse.json(
    {
      booking: result.booking,
      notifications,
      notificationSummary: notifications.summary,
    },
    { status: 201, headers: { "Cache-Control": "no-store" } },
  );
}
