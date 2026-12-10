import { NextRequest, NextResponse } from "next/server";
import type { BookingAddOnItem } from "@/lib/bookings-store";
import {
  listLeads,
  updateLeadCartProgress,
  type LeadStatus,
} from "@/lib/leads-store";
import { clampGuestCount } from "@/lib/site-data";

function csvCell(value: string | number | undefined): string {
  const str = String(value ?? "");
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export async function GET(request: NextRequest) {
  const leads = await listLeads();
  const filter = request.nextUrl.searchParams.get("filter") ?? "all";
  const format = request.nextUrl.searchParams.get("format") ?? "json";

  const filtered =
    filter === "incomplete"
      ? leads.filter((l) => l.status !== "completed" || l.missingFields.length > 0)
      : filter === "completed"
        ? leads.filter((l) => l.status === "completed")
        : leads;

  if (format === "csv") {
    const headers = [
      "Login ID",
      "Name",
      "Phone",
      "Occasion",
      "Guests",
      "OTP Verified",
      "Status",
      "Selected Date",
      "Slot",
      "Package",
      "Menu",
      "Breakfast Variety",
      "Estimated Total (Incl. GST)",
      "Missing / Pending Fields",
      "Booking ID",
      "Updated At",
    ];
    const rows = filtered.map((l) =>
      [
        l.loginId,
        l.name,
        l.phone,
        l.occasion,
        l.guests,
        l.otpVerified ? "Yes" : "No",
        l.status,
        l.selectedDate,
        l.selectedSlotId,
        l.packageLabel,
        l.menuSelection,
        l.breakfastChoice,
        l.estimatedTotalWithGst,
        l.missingFields.join("; "),
        l.bookingId ?? "",
        l.updatedAt,
      ]
        .map(csvCell)
        .join(","),
    );
    const csv = [headers.join(","), ...rows].join("\n");
    return new NextResponse(csv, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": 'attachment; filename="budzet-kalyanam-leads-db.csv"',
        "Cache-Control": "no-store",
      },
    });
  }

  return NextResponse.json(
    {
      total: leads.length,
      incompleteCount: leads.filter((l) => l.status !== "completed").length,
      completedCount: leads.filter((l) => l.status === "completed").length,
      leads: filtered,
    },
    { status: 200, headers: { "Cache-Control": "no-store" } },
  );
}

export async function PATCH(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid payload." }, { status: 400 });
  }

  const loginId =
    String(body.loginId ?? "").trim() ||
    request.cookies.get("bk_login_id")?.value ||
    "";

  if (!loginId) {
    return NextResponse.json({ error: "Login ID required." }, { status: 401 });
  }

  const rawAddOns = Array.isArray(body.cartAddOns) ? body.cartAddOns : undefined;
  const cartAddOns: BookingAddOnItem[] | undefined = rawAddOns
    ? rawAddOns
        .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === "object"))
        .map((item) => ({
          id: String(item.id ?? ""),
          title: String(item.title ?? ""),
          quantity: item.quantity !== undefined ? Number(item.quantity) : undefined,
          priceLabel: String(item.priceLabel ?? ""),
          baseAmount: Number(item.baseAmount ?? 0),
        }))
        .filter((item) => item.id && item.title)
    : undefined;

  const rawCustomizations =
    body.menuCustomizations && typeof body.menuCustomizations === "object"
      ? (body.menuCustomizations as Record<string, unknown>)
      : undefined;
  const menuCustomizations = rawCustomizations
    ? Object.fromEntries(
        Object.entries(rawCustomizations)
          .map(([k, v]) => [String(k).trim(), String(v ?? "").trim()])
          .filter(([k, v]) => k && v),
      )
    : undefined;

  const updated = await updateLeadCartProgress({
    loginId,
    bookingId:
      body.bookingId !== undefined ? String(body.bookingId) : undefined,
    occasion:
      body.occasion !== undefined ? String(body.occasion) : undefined,
    guests:
      body.guests !== undefined ? String(clampGuestCount(body.guests)) : undefined,
    specialRequests:
      body.specialRequests !== undefined ? String(body.specialRequests) : undefined,
    selectedDate:
      body.selectedDate !== undefined ? String(body.selectedDate) : undefined,
    selectedSlotId:
      body.selectedSlotId !== undefined ? String(body.selectedSlotId) : undefined,
    selectedAcOption:
      body.selectedAcOption !== undefined ? String(body.selectedAcOption) : undefined,
    packageLabel:
      body.packageLabel !== undefined ? String(body.packageLabel) : undefined,
    menuSelection:
      body.menuSelection !== undefined ? String(body.menuSelection) : undefined,
    breakfastChoice:
      body.breakfastChoice !== undefined ? String(body.breakfastChoice) : undefined,
    menuCustomizations,
    cartAddOns,
    estimatedTotalWithGst:
      body.estimatedTotalWithGst !== undefined
        ? Number(body.estimatedTotalWithGst)
        : undefined,
    status: body.status !== undefined ? (String(body.status) as LeadStatus) : undefined,
  });

  if (!updated) {
    return NextResponse.json({ error: "Lead not found." }, { status: 404 });
  }

  return NextResponse.json(
    { ok: true, lead: updated },
    { status: 200, headers: { "Cache-Control": "no-store" } },
  );
}
