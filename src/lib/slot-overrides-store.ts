import { promises as fs } from "node:fs";
import os from "node:os";
import path from "node:path";
import type { ScheduleSlotId } from "@/lib/bookings-store";

export type SlotOverrideState = "disabled" | "enabled";

export interface SlotOverrideRecord {
  id: string; // `${date}#${slotId}`
  date: string; // YYYY-MM-DD
  slotId: ScheduleSlotId;
  state: SlotOverrideState;
  note?: string;
  updatedAt: string;
}

const REDIS_KEY = "budzet_kalyanam:slot_overrides";
const LOCAL_FILE = path.join(process.cwd(), "data", "slot-overrides.json");
const TMP_FILE = path.join(os.tmpdir(), "budzet-kalyanam-slot-overrides.json");

type GlobalOverrideStore = typeof globalThis & {
  __budzetSlotOverridesCache?: SlotOverrideRecord[];
  __budzetSlotOverridesLock?: Promise<void>;
};

const g = globalThis as GlobalOverrideStore;

async function withLock<T>(fn: () => Promise<T>): Promise<T> {
  const prev = g.__budzetSlotOverridesLock ?? Promise.resolve();
  let release!: () => void;
  const current = new Promise<void>((resolve) => {
    release = resolve;
  });
  g.__budzetSlotOverridesLock = prev.then(() => current);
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

async function readAllOverrides(): Promise<SlotOverrideRecord[]> {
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

  for (const filePath of [LOCAL_FILE, TMP_FILE]) {
    try {
      const raw = await fs.readFile(/*turbopackIgnore: true*/ filePath, "utf8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        g.__budzetSlotOverridesCache = parsed;
        return parsed;
      }
    } catch {
      // Ignore missing file
    }
  }

  return g.__budzetSlotOverridesCache ?? [];
}

async function writeAllOverrides(records: SlotOverrideRecord[]): Promise<void> {
  g.__budzetSlotOverridesCache = records;

  const kv = getKvConfig();
  if (kv) {
    const res = await fetch(`${kv.url}/set/${encodeURIComponent(REDIS_KEY)}`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${kv.token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(records),
    });
    if (res.ok) return;
  }

  const serialized = JSON.stringify(records, null, 2);
  for (const filePath of [LOCAL_FILE, TMP_FILE]) {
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

export async function listSlotOverrides(): Promise<SlotOverrideRecord[]> {
  const records = await readAllOverrides();
  return [...records].sort((a, b) => {
    if (a.date !== b.date) return a.date.localeCompare(b.date);
    return a.slotId.localeCompare(b.slotId);
  });
}

export async function getSlotOverridesForDate(
  date: string,
): Promise<Partial<Record<ScheduleSlotId, SlotOverrideRecord>>> {
  const records = await readAllOverrides();
  const map: Partial<Record<ScheduleSlotId, SlotOverrideRecord>> = {};
  for (const rec of records) {
    if (rec.date === date) {
      map[rec.slotId] = rec;
    }
  }
  return map;
}

export async function setDateOverridesBatch(input: {
  date: string;
  slotIds: ScheduleSlotId[];
  state: SlotOverrideState | "auto";
  note?: string;
}): Promise<SlotOverrideRecord[]> {
  return withLock(async () => {
    const existing = await readAllOverrides();
    const targetIds = new Set(input.slotIds.map((s) => `${input.date}#${s}`));
    const filtered = existing.filter((r) => !targetIds.has(r.id));

    if (input.state !== "auto") {
      const now = new Date().toISOString();
      const trimmedNote = input.note?.trim() || undefined;
      for (const slotId of input.slotIds) {
        filtered.push({
          id: `${input.date}#${slotId}`,
          date: input.date,
          slotId,
          state: input.state,
          note: trimmedNote,
          updatedAt: now,
        });
      }
    }

    await writeAllOverrides(filtered);
    return [...filtered].sort((a, b) => {
      if (a.date !== b.date) return a.date.localeCompare(b.date);
      return a.slotId.localeCompare(b.slotId);
    });
  });
}
