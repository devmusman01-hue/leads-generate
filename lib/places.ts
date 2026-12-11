import type { Document } from "mongodb";
import { getDb } from "./db";
import { isOurImage } from "./cloudinary";
import { text } from "./job-files";
import type { Competitor, Place, PlaceContact, PlaceImage } from "./types";

export async function placesCol() {
  return (await getDb()).collection("places");
}

const iso = (v: unknown) => (v instanceof Date ? v.toISOString() : v ? new Date(String(v)).toISOString() : "");

export function toPlace(d: Document): Place {
  return {
    id: String(d._id),
    name: d.name ?? "",
    description: d.description ?? "",
    mapsUrl: d.mapsUrl ?? "",
    images: d.images ?? [],
    contacts: d.contacts ?? [],
    status: d.status === "applied" ? "applied" : "added",
    competitors: (d.competitors ?? []) as Competitor[],
    createdAt: iso(d.createdAt),
    completedAt: iso(d.completedAt),
  };
}

export type PlaceInput = { name: string; description: string; mapsUrl: string; images: PlaceImage[]; contacts: PlaceContact[] };

export function parsePlace(fd: FormData, minImages: number): { error: string } | { data: PlaceInput } {
  const name = text(fd, "name");
  const description = text(fd, "description");
  let mapsUrl = text(fd, "mapsUrl");
  if (!name) return { error: "The name is required." };
  if (!mapsUrl) return { error: "The Google Maps link is required." };
  if (!/^https?:\/\//i.test(mapsUrl)) mapsUrl = `https://${mapsUrl}`;
  if (!/google\.|goo\.gl|g\.co/i.test(mapsUrl)) return { error: "That does not look like a Google Maps link." };
  if (!description) return { error: "The description is required." };

  const urls = fd.getAll("imgUrl").map(String);
  const ids = fd.getAll("imgId").map(String);
  const images: PlaceImage[] = [];
  urls.forEach((url, i) => {
    const publicId = ids[i] ?? "";
    if (isOurImage(url, publicId)) images.push({ url, publicId });
  });
  if (images.length < minImages) return { error: `Add at least ${minImages} image${minImages > 1 ? "s" : ""}.` };

  const labels = fd.getAll("ctLabel").map(String);
  const values = fd.getAll("ctValue").map(String);
  const contacts: PlaceContact[] = [];
  labels.forEach((l, i) => {
    const label = l.trim();
    const value = (values[i] ?? "").trim();
    if (label && value) contacts.push({ label, value });
  });

  return { data: { name, description, mapsUrl, images, contacts } };
}
