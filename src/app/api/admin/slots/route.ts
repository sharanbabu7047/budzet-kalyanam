import { NextRequest, NextResponse } from "next/server";
import {
  getSlotAvailabilityStatusForDate,
  isValidDateString,
  type ScheduleSlotId,
} from "@/lib/bookings-store";
import {
  listSlotOverrides,
  setDateOverridesBatch,
  type SlotOverrideState,
} from "@/lib/slot-overrides-store";

export async function GET(request: NextRequest) {
  const dateParam = request.nextUrl.searchParams.get("date") ?? "";
  const targetDate = isValidDateString(dateParam) ? dateParam : "";

  const [overrides, dateStatuses] = await Promise.all([
    listSlotOverrides(),
    targetDate ? getSlotAvailabilityStatusForDate(targetDate) : Promise.resolve([]),
  ]);

  return NextResponse.json(
    { date: targetDate || null, overrides, dateStatuses },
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

  const date = String(body.date ?? "").trim();
  const rawSlot = String(body.slotId ?? "").toUpperCase();
  const state = String(body.state ?? "").toLowerCase() as SlotOverrideState | "auto";
  const note = body.note !== undefined ? String(body.note) : undefined;

  if (!isValidDateString(date)) {
    return NextResponse.json(
      { error: "Please select a valid date in YYYY-MM-DD format." },
      { status: 400 },
    );
  }

  if (!["disabled", "enabled", "auto"].includes(state)) {
    return NextResponse.json(
      { error: "Invalid slot state. Expected disabled, enabled, or auto." },
      { status: 400 },
    );
  }

  const slotIds: ScheduleSlotId[] =
    rawSlot === "ALL"
      ? ["A", "B", "C"]
      : ["A", "B", "C"].includes(rawSlot)
        ? [rawSlot as ScheduleSlotId]
        : [];

  if (slotIds.length === 0) {
    return NextResponse.json(
      { error: "Invalid slotId. Expected A, B, C, or ALL." },
      { status: 400 },
    );
  }

  const overrides = await setDateOverridesBatch({
    date,
    slotIds,
    state,
    note,
  });
  const dateStatuses = await getSlotAvailabilityStatusForDate(date);

  return NextResponse.json(
    { ok: true, date, overrides, dateStatuses },
    { status: 200, headers: { "Cache-Control": "no-store" } },
  );
}
