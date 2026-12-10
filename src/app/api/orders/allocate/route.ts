import { NextResponse } from "next/server";
import { allocateNextBookingId } from "@/lib/bookings-store";

export async function POST() {
  const allocated = await allocateNextBookingId();
  return NextResponse.json(
    { ok: true, ...allocated },
    { status: 200, headers: { "Cache-Control": "no-store" } },
  );
}
