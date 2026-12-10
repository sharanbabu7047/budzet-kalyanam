import { promises as fs } from "node:fs";
import os from "node:os";
import path from "node:path";
import type { StoredInquiry } from "@/lib/notifications";
import { clampGuestCount } from "@/lib/site-data";

const REDIS_INQUIRIES_KEY = "budzet_kalyanam:inquiries";
const LOCAL_INQUIRIES_FILE = path.join(process.cwd(), "data", "inquiries.json");
const TMP_INQUIRIES_FILE = path.join(os.tmpdir(), "budzet-kalyanam-inquiries.json");

type GlobalInquiryStore = typeof globalThis & {
  __budzetInquiriesCache?: StoredInquiry[];
  __budzetInquiriesLock?: Promise<void>;
};

const g = globalThis as GlobalInquiryStore;

async function withLock<T>(fn: () => Promise<T>): Promise<T> {
  const prev = g.__budzetInquiriesLock ?? Promise.resolve();
  let release!: () => void;
  const current = new Promise<void>((resolve) => {
    release = resolve;
  });
  g.__budzetInquiriesLock = prev.then(() => current);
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

async function readAllInquiries(): Promise<StoredInquiry[]> {
  const kv = getKvConfig();
  if (kv) {
    const res = await fetch(
      `${kv.url}/get/${encodeURIComponent(REDIS_INQUIRIES_KEY)}`,
      {
        headers: { Authorization: `Bearer ${kv.token}` },
        cache: "no-store",
      },
    );
    if (res.ok) {
      const json = (await res.json()) as { result?: string | null };
      if (!json.result) return [];
      const parsed = JSON.parse(json.result);
      return Array.isArray(parsed) ? parsed : [];
    }
  }

  for (const filePath of [LOCAL_INQUIRIES_FILE, TMP_INQUIRIES_FILE]) {
    try {
      const raw = await fs.readFile(/*turbopackIgnore: true*/ filePath, "utf8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        g.__budzetInquiriesCache = parsed;
        return parsed;
      }
    } catch {
      // Ignore missing file
    }
  }

  return g.__budzetInquiriesCache ?? [];
}

async function writeAllInquiries(inquiries: StoredInquiry[]): Promise<void> {
  g.__budzetInquiriesCache = inquiries;

  const kv = getKvConfig();
  if (kv) {
    const res = await fetch(
      `${kv.url}/set/${encodeURIComponent(REDIS_INQUIRIES_KEY)}`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${kv.token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(inquiries),
      },
    );
    if (res.ok) return;
  }

  const serialized = JSON.stringify(inquiries, null, 2);
  for (const filePath of [LOCAL_INQUIRIES_FILE, TMP_INQUIRIES_FILE]) {
    try {
      await fs.mkdir(/*turbopackIgnore: true*/ path.dirname(filePath), {
        recursive: true,
      });
      await fs.writeFile(/*turbopackIgnore: true*/ filePath, serialized, "utf8");
      return;
    } catch {
      // Try next writable directory
    }
  }
}

export async function createInquiry(input: {
  customerName: string;
  phone: string;
  email?: string;
  eventDate: string;
  eventType: string;
  guests: string;
  cateringChoice?: string;
  additionalFood?: string;
  specialRequests?: string;
}): Promise<StoredInquiry> {
  return withLock(async () => {
    const existing = await readAllInquiries();
    const nextSeq = existing.length + 1;
    const year = new Date().getFullYear();
    const inquiryId = `INQ-${year}-${String(nextSeq).padStart(4, "0")}`;

    const record: StoredInquiry = {
      inquiryId,
      customerName: input.customerName.trim(),
      phone: input.phone.trim(),
      email: (input.email ?? "").trim(),
      eventDate: input.eventDate.trim(),
      eventType: input.eventType.trim(),
      guests: String(clampGuestCount(input.guests)),
      cateringChoice: (input.cateringChoice ?? "").trim(),
      additionalFood: (input.additionalFood ?? "").trim(),
      specialRequests: (input.specialRequests ?? "").trim(),
      createdAt: new Date().toISOString(),
    };

    existing.push(record);
    await writeAllInquiries(existing);
    return record;
  });
}

export async function listInquiries(): Promise<StoredInquiry[]> {
  const inquiries = await readAllInquiries();
  return [...inquiries].sort((a, b) => (b.createdAt > a.createdAt ? 1 : -1));
}
