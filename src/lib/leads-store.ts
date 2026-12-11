import { promises as fs } from "node:fs";
import os from "node:os";
import path from "node:path";
import {
  allocateNextBookingId,
  type BookingAddOnItem,
  type StoredBooking,
} from "@/lib/bookings-store";
import { clampGuestCount } from "@/lib/site-data";

export type LeadStatus =
  | "otp_pending"
  | "logged_in"
  | "availability_checked"
  | "cart_active"
  | "payment_pending"
  | "completed";

export interface LeadRecord {
  loginId: string;
  name: string;
  phone: string;
  normalizedPhone: string;
  email: string;
  gstNumber?: string;
  transactionRef?: string;
  occasion: string;
  guests: string;
  otpCode?: string;
  otpExpiresAt?: string;
  otpVerified: boolean;
  status: LeadStatus;
  checkedDates: { date: string; availableCount: number; checkedAt: string }[];
  selectedDate: string;
  selectedSlotId: string;
  selectedAcOption: string;
  packageLabel: string;
  menuSelection: string;
  breakfastChoice: string;
  menuCustomizations?: Record<string, string>;
  cartAddOns: BookingAddOnItem[];
  estimatedTotalWithGst: number;
  missingFields: string[];
  bookingId?: string;
  specialRequests?: string;
  isReturningUser?: boolean;
  createdAt: string;
  updatedAt: string;
}

export type PublicLeadProfile = Omit<LeadRecord, "otpCode" | "otpExpiresAt">;

const REDIS_KEY = "budzet_kalyanam:leads";
const LOCAL_LEADS_FILE = path.join(process.cwd(), "data", "leads.json");
const TMP_LEADS_FILE = path.join(os.tmpdir(), "budzet-kalyanam-leads.json");

type GlobalLeadStore = typeof globalThis & {
  __budzetLeadsCache?: LeadRecord[];
  __budzetLeadsLock?: Promise<void>;
};

const g = globalThis as GlobalLeadStore;

async function withLock<T>(fn: () => Promise<T>): Promise<T> {
  const prev = g.__budzetLeadsLock ?? Promise.resolve();
  let release!: () => void;
  const current = new Promise<void>((resolve) => {
    release = resolve;
  });
  g.__budzetLeadsLock = prev.then(() => current);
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

async function readAllLeads(): Promise<LeadRecord[]> {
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

  for (const filePath of [LOCAL_LEADS_FILE, TMP_LEADS_FILE]) {
    try {
      const raw = await fs.readFile(/*turbopackIgnore: true*/ filePath, "utf8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        g.__budzetLeadsCache = parsed;
        return parsed;
      }
    } catch {
      // Try next storage path
    }
  }

  return g.__budzetLeadsCache ?? [];
}

async function writeAllLeads(leads: LeadRecord[]): Promise<void> {
  g.__budzetLeadsCache = leads;

  const kv = getKvConfig();
  if (kv) {
    const res = await fetch(`${kv.url}/set/${encodeURIComponent(REDIS_KEY)}`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${kv.token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(leads),
    });
    if (res.ok) return;
  }

  const serialized = JSON.stringify(leads, null, 2);
  for (const filePath of [LOCAL_LEADS_FILE, TMP_LEADS_FILE]) {
    try {
      await fs.mkdir(/*turbopackIgnore: true*/ path.dirname(filePath), {
        recursive: true,
      });
      await fs.writeFile(/*turbopackIgnore: true*/ filePath, serialized, "utf8");
      return;
    } catch {
      // Try fallback location
    }
  }
}

export function normalizePhone(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  return digits.length >= 10 ? digits.slice(-10) : digits;
}

export function computeMissingFields(lead: LeadRecord): string[] {
  const missing: string[] = [];
  if (!lead.name.trim()) missing.push("Name");
  if (!lead.normalizedPhone) missing.push("Phone");
  if (!lead.occasion.trim()) missing.push("Occasion");
  if (!lead.guests.trim()) missing.push("No. of Guests");
  if (!lead.otpVerified) missing.push("OTP Verification");
  if (!lead.selectedDate) missing.push("Event Date");
  if (!lead.selectedSlotId) missing.push("Schedule Slot");
  if (!lead.packageLabel) missing.push("Package Selection");
  if (lead.status !== "completed") missing.push("Transaction / Payment Pending");
  return missing;
}

export function sanitizePublicLead(lead: LeadRecord): PublicLeadProfile {
  const { otpCode: _otp, otpExpiresAt: _exp, ...rest } = lead;
  void _otp;
  void _exp;
  return rest;
}

export async function requestOtpForLead(input: {
  name: string;
  phone: string;
  email?: string;
  occasion: string;
  guests: string;
  preferredBookingId?: string;
  autoVerify?: boolean;
  fixedOtp?: string;
}): Promise<{ lead: PublicLeadProfile; otpCode: string }> {
  const normalizedPhone = normalizePhone(input.phone);
  const otpCode =
    input.fixedOtp ?? String(Math.floor(100000 + Math.random() * 900000));
  const now = new Date().toISOString();
  const otpExpiresAt = new Date(Date.now() + 10 * 60 * 1000).toISOString();

  const existingLeads = await readAllLeads();
  const match = existingLeads.find((l) => l.normalizedPhone === normalizedPhone);
  const needsFreshSeriesId =
    !match || match.status === "completed" || !match.loginId.startsWith("SSR-");
  const allocatedSeriesId = needsFreshSeriesId
    ? input.preferredBookingId?.startsWith("SSR-")
      ? input.preferredBookingId
      : (await allocateNextBookingId()).bookingId
    : match.loginId;

  return withLock(async () => {
    const leads = await readAllLeads();
    const idx = leads.findIndex((l) => l.normalizedPhone === normalizedPhone);

    if (idx >= 0) {
      const existing = leads[idx];
      const unifiedId =
        existing.status === "completed" || !existing.loginId.startsWith("SSR-")
          ? allocatedSeriesId
          : existing.loginId;
      const updated: LeadRecord = {
        ...existing,
        loginId: unifiedId,
        bookingId: unifiedId,
        name: input.name.trim(),
        phone: input.phone.trim(),
        email: (input.email ?? existing.email).trim(),
        occasion: input.occasion.trim(),
        guests: String(clampGuestCount(input.guests)),
        otpCode: input.autoVerify ? undefined : otpCode,
        otpExpiresAt: input.autoVerify ? undefined : otpExpiresAt,
        otpVerified: input.autoVerify ? true : existing.otpVerified,
        isReturningUser: true,
        status: input.autoVerify
          ? existing.status === "otp_pending" || existing.status === "completed"
            ? "logged_in"
            : existing.status
          : existing.status,
        updatedAt: now,
      };
      updated.missingFields = computeMissingFields(updated);
      leads[idx] = updated;
      await writeAllLeads(leads);
      return { lead: sanitizePublicLead(updated), otpCode };
    }

    const created: LeadRecord = {
      loginId: allocatedSeriesId,
      bookingId: allocatedSeriesId,
      name: input.name.trim(),
      phone: input.phone.trim(),
      normalizedPhone,
      email: (input.email ?? "").trim(),
      occasion: input.occasion.trim(),
      guests: String(clampGuestCount(input.guests)),
      otpCode: input.autoVerify ? undefined : otpCode,
      otpExpiresAt: input.autoVerify ? undefined : otpExpiresAt,
      otpVerified: Boolean(input.autoVerify),
      isReturningUser: false,
      status: input.autoVerify ? "logged_in" : "otp_pending",
      checkedDates: [],
      selectedDate: "",
      selectedSlotId: "",
      selectedAcOption: "",
      packageLabel: "",
      menuSelection: "",
      breakfastChoice: "",
      cartAddOns: [],
      estimatedTotalWithGst: 0,
      missingFields: [],
      createdAt: now,
      updatedAt: now,
    };
    created.missingFields = computeMissingFields(created);
    leads.push(created);
    await writeAllLeads(leads);
    return { lead: sanitizePublicLead(created), otpCode };
  });
}

export async function verifyOtpForLead(input: {
  phone: string;
  otp: string;
}): Promise<{ ok: true; lead: PublicLeadProfile } | { ok: false; error: string }> {
  const normalizedPhone = normalizePhone(input.phone);
  const enteredOtp = input.otp.trim();

  return withLock(async () => {
    const leads = await readAllLeads();
    const idx = leads.findIndex((l) => l.normalizedPhone === normalizedPhone);
    if (idx < 0) {
      return { ok: false, error: "Account not found. Please request an OTP first." };
    }

    const existing = leads[idx];
    if (!existing.otpCode || existing.otpCode !== enteredOtp) {
      return { ok: false, error: "Invalid OTP. Please check the 6-digit code and try again." };
    }

    if (existing.otpExpiresAt && new Date(existing.otpExpiresAt).getTime() < Date.now()) {
      return { ok: false, error: "OTP expired. Please request a new OTP." };
    }

    const updated: LeadRecord = {
      ...existing,
      otpVerified: true,
      otpCode: undefined,
      otpExpiresAt: undefined,
      status: existing.status === "otp_pending" ? "logged_in" : existing.status,
      updatedAt: new Date().toISOString(),
    };
    updated.missingFields = computeMissingFields(updated);
    leads[idx] = updated;
    await writeAllLeads(leads);
    return { ok: true, lead: sanitizePublicLead(updated) };
  });
}

export async function getVerifiedLead(
  loginId: string | null | undefined,
): Promise<PublicLeadProfile | null> {
  if (!loginId) return null;
  const leads = await readAllLeads();
  const match = leads.find((l) => l.loginId === loginId && l.otpVerified);
  return match ? sanitizePublicLead(match) : null;
}

export async function recordLeadDateCheck(
  loginId: string,
  date: string,
  availableCount: number,
): Promise<void> {
  if (!loginId) return;
  await withLock(async () => {
    const leads = await readAllLeads();
    const idx = leads.findIndex((l) => l.loginId === loginId);
    if (idx < 0) return;

    const existing = leads[idx];
    const now = new Date().toISOString();
    const filteredDates = existing.checkedDates.filter((d) => d.date !== date);
    const updated: LeadRecord = {
      ...existing,
      checkedDates: [...filteredDates, { date, availableCount, checkedAt: now }],
      selectedDate: date,
      status:
        existing.status === "logged_in" || existing.status === "otp_pending"
          ? "availability_checked"
          : existing.status,
      updatedAt: now,
    };
    updated.missingFields = computeMissingFields(updated);
    leads[idx] = updated;
    await writeAllLeads(leads);
  });
}

export async function updateLeadCartProgress(input: {
  loginId: string;
  bookingId?: string;
  occasion?: string;
  guests?: string;
  specialRequests?: string;
  selectedDate?: string;
  selectedSlotId?: string;
  selectedAcOption?: string;
  packageLabel?: string;
  menuSelection?: string;
  breakfastChoice?: string;
  menuCustomizations?: Record<string, string>;
  cartAddOns?: BookingAddOnItem[];
  estimatedTotalWithGst?: number;
  status?: LeadStatus;
}): Promise<PublicLeadProfile | null> {
  if (!input.loginId) return null;

  return withLock(async () => {
    const leads = await readAllLeads();
    const idx = leads.findIndex((l) => l.loginId === input.loginId);
    if (idx < 0) return null;

    const existing = leads[idx];
    const nextStatus =
      existing.status === "completed"
        ? "completed"
        : input.status ?? (existing.status === "logged_in" ? "cart_active" : existing.status);

    const updated: LeadRecord = {
      ...existing,
      bookingId: input.bookingId || existing.bookingId,
      occasion: input.occasion ?? existing.occasion,
      guests:
        input.guests !== undefined
          ? String(clampGuestCount(input.guests))
          : existing.guests,
      specialRequests: input.specialRequests ?? existing.specialRequests,
      selectedDate: input.selectedDate ?? existing.selectedDate,
      selectedSlotId: input.selectedSlotId ?? existing.selectedSlotId,
      selectedAcOption: input.selectedAcOption ?? existing.selectedAcOption,
      packageLabel: input.packageLabel ?? existing.packageLabel,
      menuSelection: input.menuSelection ?? existing.menuSelection,
      breakfastChoice: input.breakfastChoice ?? existing.breakfastChoice,
      menuCustomizations: input.menuCustomizations ?? existing.menuCustomizations,
      cartAddOns: input.cartAddOns ?? existing.cartAddOns,
      estimatedTotalWithGst: input.estimatedTotalWithGst ?? existing.estimatedTotalWithGst,
      status: nextStatus,
      updatedAt: new Date().toISOString(),
    };
    updated.missingFields = computeMissingFields(updated);
    leads[idx] = updated;
    await writeAllLeads(leads);
    return sanitizePublicLead(updated);
  });
}

export async function markLeadBookingCompleted(
  loginId: string | undefined,
  booking: StoredBooking,
): Promise<void> {
  if (!loginId) return;
  await withLock(async () => {
    const leads = await readAllLeads();
    const idx = leads.findIndex((l) => l.loginId === loginId);
    if (idx < 0) return;

    const existing = leads[idx];
    const updated: LeadRecord = {
      ...existing,
      loginId: booking.bookingId,
      selectedDate: booking.date,
      selectedSlotId: booking.slotId,
      selectedAcOption: booking.acOption,
      packageLabel: booking.packageName,
      menuSelection: booking.menuSelection ?? existing.menuSelection,
      breakfastChoice: booking.breakfastChoice ?? existing.breakfastChoice,
      menuCustomizations: booking.menuCustomizations ?? existing.menuCustomizations,
      cartAddOns: booking.addOns ?? existing.cartAddOns,
      email: booking.email || existing.email,
      gstNumber: booking.gstNumber || existing.gstNumber,
      transactionRef: booking.transactionRef || existing.transactionRef,
      specialRequests: booking.specialRequests || existing.specialRequests,
      estimatedTotalWithGst: booking.totalAmount,
      bookingId: booking.bookingId,
      status: "completed",
      updatedAt: new Date().toISOString(),
    };
    updated.missingFields = computeMissingFields(updated);
    leads[idx] = updated;
    await writeAllLeads(leads);
  });
}

export async function listLeads(): Promise<PublicLeadProfile[]> {
  const leads = await readAllLeads();
  return [...leads]
    .sort((a, b) => (b.updatedAt > a.updatedAt ? 1 : -1))
    .map(sanitizePublicLead);
}
