import { NextRequest, NextResponse } from "next/server";
import {
  getSlotAvailabilityStatusForDate,
  isValidDateString,
} from "@/lib/bookings-store";
import { getVerifiedLead, recordLeadDateCheck } from "@/lib/leads-store";

export async function GET(request: NextRequest) {
  const loginId =
    request.nextUrl.searchParams.get("loginId") ||
    request.headers.get("x-login-id") ||
    request.cookies.get("bk_login_id")?.value ||
    "";

  const lead = await getVerifiedLead(loginId);
  if (!lead) {
    return NextResponse.json(
      { error: "Please complete OTP login before checking date availability." },
      { status: 401, headers: { "Cache-Control": "no-store" } },
    );
  }

  const date = request.nextUrl.searchParams.get("date") ?? "";

  if (!isValidDateString(date)) {
    return NextResponse.json(
      { error: "Please provide a valid date in YYYY-MM-DD format." },
      { status: 400, headers: { "Cache-Control": "no-store" } },
    );
  }

  const slotStatuses = await getSlotAvailabilityStatusForDate(date);
  const availableSlots = slotStatuses.filter((slot) => slot.available);

  await recordLeadDateCheck(lead.loginId, date, availableSlots.length);

  return NextResponse.json(
    { date, availableSlots, slotStatuses },
    { status: 200, headers: { "Cache-Control": "no-store" } },
  );
}
