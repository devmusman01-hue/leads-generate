import type { Document } from "mongodb";
import { getDb } from "./db";
import { DAYS } from "./lead-meta";
import { parseFields, parseLinks, text } from "./job-files";
import type { Lead, LeadHours } from "./types";

export async function leadsCol() {
  return (await getDb()).collection("leads");
}

export function toLead(d: Document): Lead {
  const iso = (v: unknown) => (v instanceof Date ? v.toISOString() : new Date(String(v ?? Date.now())).toISOString());
  const saved: LeadHours[] = d.hours ?? [];
  return {
    id: String(d._id),
    name: d.name ?? "",
    category: d.category ?? "",
    platform: d.platform ?? "google maps",
    city: d.city ?? "",
    address: d.address ?? "",
    mapsUrl: d.mapsUrl ?? "",
    phone: d.phone ?? "",
    whatsapp: d.whatsapp ?? "",
    email: d.email ?? "",
    social: d.social ?? [],
    contacts: d.contacts ?? [],
    hours: DAYS.map((x) => saved.find((h) => h.day === x.key) ?? { day: x.key, closed: false, open: "", close: "" }),
    hoursNote: d.hoursNote ?? "",
    daysOff: d.daysOff ?? "",
    notes: d.notes ?? "",
    status: d.status ?? "new",
    createdAt: iso(d.createdAt),
    updatedAt: iso(d.updatedAt),
  };
}

export type LeadInput = {
  name: string;
  category: string;
  platform: string;
  city: string;
  address: string;
  mapsUrl: string;
  phone: string;
  whatsapp: string;
  email: string;
  social: { label: string; url: string }[];
  contacts: { label: string; value: string }[];
  hours: LeadHours[];
  hoursNote: string;
  daysOff: string;
  notes: string;
  noWebsite: true;
  dupeKey: string;
};

export function parseLead(fd: FormData): { error: string } | { data: LeadInput } {
  const name = text(fd, "name");
  let mapsUrl = text(fd, "mapsUrl");
  if (!name) return { error: "Business name is required." };
  if (!mapsUrl) return { error: "The Google Maps link is required." };
  if (!/^https?:\/\//i.test(mapsUrl)) mapsUrl = `https://${mapsUrl}`;
  if (!/google\.|goo\.gl|g\.co/i.test(mapsUrl)) return { error: "That does not look like a Google Maps link." };
  if (fd.get("noWebsite") !== "on") return { error: "Confirm that you checked and this business has no website." };

  const address = text(fd, "address");
  const hours: LeadHours[] = DAYS.map((d) => {
    const closed = fd.get(`closed_${d.key}`) === "on";
    return { day: d.key, closed, open: closed ? "" : text(fd, `open_${d.key}`), close: closed ? "" : text(fd, `close_${d.key}`) };
  });

  return {
    data: {
      name,
      category: text(fd, "category"),
      platform: text(fd, "platform").toLowerCase() || "google maps",
      city: text(fd, "city"),
      address,
      mapsUrl,
      phone: text(fd, "phone"),
      whatsapp: text(fd, "whatsapp"),
      email: text(fd, "email"),
      social: parseLinks(fd),
      contacts: parseFields(fd),
      hours,
      hoursNote: text(fd, "hoursNote"),
      daysOff: text(fd, "daysOff"),
      notes: text(fd, "notes"),
      noWebsite: true,
      dupeKey: address ? `${name}|${address}`.toLowerCase() : "",
    },
  };
}
