import { promises as fs } from "node:fs";
import os from "node:os";
import path from "node:path";
import { clampGuestCount, type PackageCode, type PackageDSession } from "@/lib/site-data";
import { getSlotOverridesForDate } from "@/lib/slot-overrides-store";

export type ScheduleSlotId = "A" | "B" | "C";
export type AcOption = "without-ac" | "with-ac";

export interface PackageOption {
  acOption: AcOption;
  label: string;
  basePrice: number;
  priceDisplay: string;
}

export interface SlotDefinition {
  id: ScheduleSlotId;
  code: string;
  packageCode: string;
  label: string;
  timing: string;
  duration: string;
  options: PackageOption[];
}

export const SLOT_DEFINITIONS: SlotDefinition[] = [
  {
    id: "A",
    code: "Schedule A",
    packageCode: "Package A",
    label: "Schedule A: 6am - 2pm -(8 hours)",
    timing: "6am - 2pm -(8 hours)",
    duration: "8 Hours",
    options: [
      {
        acOption: "with-ac",
        label: "Package A — With A/C Package (₹1,20,000 + GST)",
        basePrice: 120000,
        priceDisplay: "₹1,20,000 + GST",
      },
    ],
  },
  {
    id: "B",
    code: "Schedule B",
    packageCode: "Package B",
    label: "Schedule B: 3pm - 10pm- (8 hours)",
    timing: "3pm - 10pm- (8 hours)",
    duration: "8 Hours",
    options: [
      {
        acOption: "with-ac",
        label: "Package B — With A/C Package (₹1,20,000 + GST)",
        basePrice: 120000,
        priceDisplay: "₹1,20,000 + GST",
      },
    ],
  },
  {
    id: "C",
    code: "Schedule C",
    packageCode: "Package C",
    label: "Schedule C: 3pm - 2pm(nextday)- (24 hrs)",
    timing: "3pm - 2pm(nextday)- (24 hrs)",
    duration: "24 Hours",
    options: [
      {
        acOption: "with-ac",
        label: "Package C — With A/C Package (₹2,40,000 + GST)",
        basePrice: 240000,
        priceDisplay: "₹2,40,000 + GST",
      },
    ],
  },
];

export interface BookingAddOnItem {
  id: string;
  title: string;
  quantity?: number;
  priceLabel: string;
  baseAmount: number;
}

export interface StoredBooking {
  bookingId: string;
  orderSeq?: number;
  loginId?: string;
  date: string; // YYYY-MM-DD
  slotId: ScheduleSlotId;
  packageCode?: PackageCode;
  packageDSession?: PackageDSession;
  acOption: AcOption;
  scheduleLabel: string;
  packageName: string;
  packageBaseAmount?: number;
  menuSelection?: string;
  breakfastChoice?: string;
  menuCustomizations?: Record<string, string>;
  addOns?: BookingAddOnItem[];
  addOnsBaseAmount?: number;
  customerName: string;
  phone: string;
  email: string;
  gstNumber?: string;
  eventType: string;
  guests: string;
  paymentTier: string;
  baseAmount: number;
  gstAmount: number;
  refundableDeposit?: number;
  totalAmount: number;
  paymentAmount: string;
  paymentMethod: string;
  transactionRef: string;
  specialRequests: string;
  acceptedTerms?: string[];
  termsAcceptedAt?: string;
  createdAt: string;
}

const REDIS_KEY = "budzet_kalyanam:bookings";
const REDIS_SEQ_KEY = "budzet_kalyanam:order_seq";
const LOCAL_DATA_FILE = path.join(process.cwd(), "data", "bookings.json");
const TMP_DATA_FILE = path.join(os.tmpdir(), "budzet-kalyanam-bookings.json");
const LOCAL_SEQ_FILE = path.join(process.cwd(), "data", "order-sequence.json");
const TMP_SEQ_FILE = path.join(os.tmpdir(), "budzet-kalyanam-order-sequence.json");

type GlobalStore = typeof globalThis & {
  __budzetBookingsCache?: StoredBooking[];
  __budzetOrderSeqCache?: number;
  __budzetBookingsLock?: Promise<void>;
};

const g = globalThis as GlobalStore;

/** Serializes concurrent writes within the Node process. */
async function withLock<T>(fn: () => Promise<T>): Promise<T> {
  const prev = g.__budzetBookingsLock ?? Promise.resolve();
  let release!: () => void;
  const current = new Promise<void>((resolve) => {
    release = resolve;
  });
  g.__budzetBookingsLock = prev.then(() => current);
  await prev;
  try {
    return await fn();
  } finally {
    release();
  }
}

function getKvConfig(): { url: string; token: string } | null {
  const url =
    process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token =
    process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (url && token) {
    return { url: url.replace(/\/+$/, ""), token };
  }
  return null;
}

async function readAllBookings(): Promise<StoredBooking[]> {
  const kv = getKvConfig();
  if (kv) {
    const res = await fetch(`${kv.url}/get/${encodeURIComponent(REDIS_KEY)}`, {
      headers: { Authorization: `Bearer ${kv.token}` },
      cache: "no-store",
    });
    if (res.ok) {
      const json = (await res.json()) as { result?: string | null };
      if (!json.result) return [];
      const parsed = JSON.parse(json.result);
      return Array.isArray(parsed) ? parsed : [];
    }
  }

  for (const filePath of [LOCAL_DATA_FILE, TMP_DATA_FILE]) {
    try {
      const raw = await fs.readFile(/*turbopackIgnore: true*/ filePath, "utf8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        g.__budzetBookingsCache = parsed;
        return parsed;
      }
    } catch {
      // File may not exist yet or path may not be readable
    }
  }

  return g.__budzetBookingsCache ?? [];
}

async function writeAllBookings(bookings: StoredBooking[]): Promise<void> {
  g.__budzetBookingsCache = bookings;

  const kv = getKvConfig();
  if (kv) {
    const payload = JSON.stringify(bookings);
    const res = await fetch(`${kv.url}/set/${encodeURIComponent(REDIS_KEY)}`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${kv.token}`,
        "Content-Type": "application/json",
      },
      body: payload,
    });
    if (res.ok) return;
  }

  const serialized = JSON.stringify(bookings, null, 2);
  for (const filePath of [LOCAL_DATA_FILE, TMP_DATA_FILE]) {
    try {
      await fs.mkdir(/*turbopackIgnore: true*/ path.dirname(filePath), {
        recursive: true,
      });
      await fs.writeFile(/*turbopackIgnore: true*/ filePath, serialized, "utf8");
      return;
    } catch {
      // Try next writable location (e.g. /tmp on read-only serverless fs)
    }
  }
}

async function readNextSeqNumber(): Promise<number> {
  const kv = getKvConfig();
  if (kv) {
    const res = await fetch(`${kv.url}/get/${encodeURIComponent(REDIS_SEQ_KEY)}`, {
      headers: { Authorization: `Bearer ${kv.token}` },
      cache: "no-store",
    });
    if (res.ok) {
      const json = (await res.json()) as { result?: string | null };
      const parsed = Number(json.result ?? 0);
      if (Number.isFinite(parsed) && parsed > 0) return parsed;
    }
  }

  for (const filePath of [LOCAL_SEQ_FILE, TMP_SEQ_FILE]) {
    try {
      const raw = await fs.readFile(/*turbopackIgnore: true*/ filePath, "utf8");
      const parsed = JSON.parse(raw) as { lastSeq?: number };
      if (typeof parsed.lastSeq === "number" && parsed.lastSeq >= 0) {
        g.__budzetOrderSeqCache = parsed.lastSeq;
        return parsed.lastSeq;
      }
    } catch {
      // Try next counter path
    }
  }

  return g.__budzetOrderSeqCache ?? 0;
}

async function writeSeqNumber(seq: number): Promise<void> {
  g.__budzetOrderSeqCache = seq;

  const kv = getKvConfig();
  if (kv) {
    const res = await fetch(`${kv.url}/set/${encodeURIComponent(REDIS_SEQ_KEY)}`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${kv.token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(String(seq)),
    });
    if (res.ok) return;
  }

  const serialized = JSON.stringify({ lastSeq: seq }, null, 2);
  for (const filePath of [LOCAL_SEQ_FILE, TMP_SEQ_FILE]) {
    try {
      await fs.mkdir(/*turbopackIgnore: true*/ path.dirname(filePath), {
        recursive: true,
      });
      await fs.writeFile(/*turbopackIgnore: true*/ filePath, serialized, "utf8");
      return;
    } catch {
      // Try fallback writable location
    }
  }
}

function formatSeriesBookingId(seq: number): string {
  const year = new Date().getFullYear();
  return `SSR-${year}-${String(seq).padStart(4, "0")}`;
}

/** Allocates the next strictly sequential Booking / Order ID in series (SSR-YYYY-0001, 0002...). */
export async function allocateNextBookingId(): Promise<{
  bookingId: string;
  orderSeq: number;
}> {
  return withLock(async () => {
    const current = await readNextSeqNumber();
    const nextSeq = current + 1;
    await writeSeqNumber(nextSeq);
    return {
      bookingId: formatSeriesBookingId(nextSeq),
      orderSeq: nextSeq,
    };
  });
}

/** Adds `days` to a YYYY-MM-DD date string in UTC to avoid DST drift. */
function addDays(dateStr: string, days: number): string {
  const [y, m, d] = dateStr.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + days));
  return dt.toISOString().slice(0, 10);
}

/**
 * Maps a booking slot on `date` to the physical half-day hall blocks it occupies:
 * - A: date#MORNING (6am - 2pm - 8 hours)
 * - B: date#EVENING (3pm - 10pm - 8 hours)
 * - C: date#EVENING + nextDate#MORNING (3pm - 2pm next day - 24 hrs)
 */
export function getRequiredBlocks(date: string, slotId: ScheduleSlotId): string[] {
  switch (slotId) {
    case "A":
      return [`${date}#MORNING`];
    case "B":
      return [`${date}#EVENING`];
    case "C":
      return [`${date}#EVENING`, `${addDays(date, 1)}#MORNING`];
  }
}

function getOccupiedBlockSet(bookings: StoredBooking[]): Set<string> {
  const occupied = new Set<string>();
  for (const b of bookings) {
    for (const block of getRequiredBlocks(b.date, b.slotId)) {
      occupied.add(block);
    }
  }
  return occupied;
}

export function isValidDateString(date: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
  const [y, m, d] = date.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return (
    dt.getUTCFullYear() === y &&
    dt.getUTCMonth() === m - 1 &&
    dt.getUTCDate() === d
  );
}

export interface SlotAvailabilityStatus extends SlotDefinition {
  available: boolean;
  source?: "open" | "booked" | "manual_disabled" | "manual_enabled";
  adminNote?: string;
}

/** Returns ONLY the schedule slots that remain available on `date` (respecting bookings + manual overrides). */
export async function getAvailableSlotsForDate(
  date: string,
): Promise<SlotDefinition[]> {
  const statuses = await getSlotAvailabilityStatusForDate(date);
  return statuses.filter((slot) => slot.available);
}

/** Returns ALL schedule slots annotated with green/red availability status for `date`. */
export async function getSlotAvailabilityStatusForDate(
  date: string,
): Promise<SlotAvailabilityStatus[]> {
  if (!isValidDateString(date)) return [];
  const [bookings, overrides] = await Promise.all([
    readAllBookings(),
    getSlotOverridesForDate(date),
  ]);
  const occupied = getOccupiedBlockSet(bookings);

  return SLOT_DEFINITIONS.map((slot) => {
    const override = overrides[slot.id];
    if (override?.state === "disabled") {
      return {
        ...slot,
        available: false,
        source: "manual_disabled",
        adminNote: override.note,
      };
    }
    if (override?.state === "enabled") {
      return {
        ...slot,
        available: true,
        source: "manual_enabled",
        adminNote: override.note,
      };
    }
    const isOpen = getRequiredBlocks(date, slot.id).every(
      (block) => !occupied.has(block),
    );
    return {
      ...slot,
      available: isOpen,
      source: isOpen ? "open" : "booked",
    };
  });
}

export interface CreateBookingInput {
  bookingId?: string;
  loginId?: string;
  date: string;
  slotId: ScheduleSlotId;
  packageCode?: PackageCode;
  packageDSession?: PackageDSession;
  acOption: AcOption;
  packageName: string;
  packageBaseAmount?: number;
  menuSelection?: string;
  breakfastChoice?: string;
  menuCustomizations?: Record<string, string>;
  addOns?: BookingAddOnItem[];
  addOnsBaseAmount?: number;
  customerName: string;
  phone: string;
  email?: string;
  gstNumber?: string;
  eventType: string;
  guests: string;
  paymentTier: string;
  baseAmount: number;
  gstAmount: number;
  refundableDeposit?: number;
  totalAmount: number;
  paymentAmount: string;
  paymentMethod: string;
  transactionRef?: string;
  specialRequests?: string;
  acceptedTerms?: string[];
  termsAcceptedAt?: string;
}

export type CreateBookingResult =
  | { ok: true; booking: StoredBooking }
  | { ok: false; status: number; error: string };

/** Atomically checks availability and persists a new booking if no conflict exists. */
export async function createBooking(
  input: CreateBookingInput,
): Promise<CreateBookingResult> {
  if (!isValidDateString(input.date)) {
    return { ok: false, status: 400, error: "Invalid event date." };
  }

  const slotDef = SLOT_DEFINITIONS.find((s) => s.id === input.slotId);
  if (!slotDef) {
    return { ok: false, status: 400, error: "Invalid schedule slot." };
  }

  return withLock(async () => {
    const [bookings, overrides] = await Promise.all([
      readAllBookings(),
      getSlotOverridesForDate(input.date),
    ]);
    const slotOverride = overrides[input.slotId];
    if (slotOverride?.state === "disabled") {
      return {
        ok: false,
        status: 409,
        error: "This slot is currently disabled by management. Please choose another available slot or date.",
      };
    }

    const occupied = getOccupiedBlockSet(bookings);
    const needed = getRequiredBlocks(input.date, input.slotId);

    if (slotOverride?.state !== "enabled" && needed.some((block) => occupied.has(block))) {
      return {
        ok: false,
        status: 409,
        error: "Selected slot is already booked. Please choose another available slot or date.",
      };
    }

    let finalBookingId = input.bookingId?.trim();
    let finalSeq: number | undefined;
    const duplicateExists =
      finalBookingId && bookings.some((b) => b.bookingId === finalBookingId);

    if (!finalBookingId || duplicateExists) {
      const current = await readNextSeqNumber();
      finalSeq = current + 1;
      await writeSeqNumber(finalSeq);
      finalBookingId = formatSeriesBookingId(finalSeq);
    }

    const seqMatch = finalBookingId.match(/(\d+)$/);
    const seqDigits = seqMatch ? seqMatch[1].padStart(4, "0") : "0001";
    const ymd = new Date().toISOString().slice(0, 10).replace(/-/g, "");
    const rand4 = Math.floor(1000 + Math.random() * 9000);
    const autoUtr = `UTR${ymd}${seqDigits}${rand4}`;

    const booking: StoredBooking = {
      bookingId: finalBookingId,
      orderSeq: finalSeq,
      loginId: input.loginId?.trim() || undefined,
      date: input.date,
      slotId: input.slotId,
      packageCode: input.packageCode,
      packageDSession: input.packageDSession,
      acOption: input.acOption,
      scheduleLabel: slotDef.label,
      packageName: input.packageName,
      packageBaseAmount: input.packageBaseAmount,
      menuSelection: input.menuSelection?.trim() || undefined,
      breakfastChoice: input.breakfastChoice?.trim() || undefined,
      menuCustomizations: input.menuCustomizations,
      addOns: input.addOns ?? [],
      addOnsBaseAmount: input.addOnsBaseAmount ?? 0,
      customerName: input.customerName.trim(),
      phone: input.phone.trim(),
      email: (input.email ?? "").trim(),
      gstNumber: input.gstNumber?.trim().toUpperCase() || undefined,
      eventType: input.eventType,
      guests: String(clampGuestCount(input.guests)),
      paymentTier: input.paymentTier,
      baseAmount: input.baseAmount,
      gstAmount: input.gstAmount,
      refundableDeposit: input.refundableDeposit,
      totalAmount: input.totalAmount,
      paymentAmount: input.paymentAmount,
      paymentMethod: input.paymentMethod,
      transactionRef: (input.transactionRef ?? "").trim() || autoUtr,
      specialRequests: (input.specialRequests ?? "").trim(),
      acceptedTerms: input.acceptedTerms,
      termsAcceptedAt: input.termsAcceptedAt,
      createdAt: new Date().toISOString(),
    };

    bookings.push(booking);
    await writeAllBookings(bookings);
    return { ok: true, booking };
  });
}

/** Returns all confirmed bookings sorted newest-first. */
export async function listBookings(): Promise<StoredBooking[]> {
  const bookings = await readAllBookings();
  return [...bookings].sort((a, b) => (b.createdAt > a.createdAt ? 1 : -1));
}
