import type { Document } from "mongodb";
import { getDb } from "./db";
import type { InboxItem } from "./types";

export async function inboxCol() {
  return (await getDb()).collection("inbox_items");
}

export function toItem(d: Document): InboxItem {
  const iso = (v: unknown) => (v instanceof Date ? v.toISOString() : new Date(String(v ?? Date.now())).toISOString());
  return {
    id: String(d._id),
    channel: d.channel ?? "",
    text: d.text ?? "",
    files: d.files ?? [],
    status: d.status,
    jobId: d.jobId ?? "",
    reason: d.reason ?? "",
    createdAt: iso(d.createdAt),
    updatedAt: iso(d.updatedAt),
  };
}

export function firstUrl(text: string) {
  return text.match(/https?:\/\/[^\s)>\]]+/)?.[0] ?? "";
}

export function matches(text: string, words: string[]) {
  const t = text.toLowerCase();
  return words.filter((w) => w.trim() && t.includes(w.trim().toLowerCase()));
}
