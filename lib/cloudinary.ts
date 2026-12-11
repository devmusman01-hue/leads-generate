import crypto from "node:crypto";

const FOLDER = "leads-generate";

function cfg() {
  // Tolerate stray spaces, line breaks or quotes pasted into the env values.
  const clean = (v?: string) => v?.trim().replace(/^["']|["']$/g, "").trim();
  const cloudName = clean(process.env.CLOUDINARY_CLOUD_NAME);
  const apiKey = clean(process.env.CLOUDINARY_API_KEY);
  const apiSecret = clean(process.env.CLOUDINARY_API_SECRET);
  if (!cloudName || !apiKey || !apiSecret) {
    throw new Error("Cloudinary is not configured. Add CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY and CLOUDINARY_API_SECRET.");
  }
  return { cloudName, apiKey, apiSecret };
}

const sign = (params: Record<string, string | number>, secret: string) =>
  crypto
    .createHash("sha1")
    .update(
      Object.keys(params)
        .sort()
        .map((k) => `${k}=${params[k]}`)
        .join("&") + secret,
    )
    .digest("hex");

// The browser uploads straight to Cloudinary using this one-time signature.
export function signUpload() {
  const { cloudName, apiKey, apiSecret } = cfg();
  const timestamp = Math.floor(Date.now() / 1000);
  return { cloudName, apiKey, timestamp, folder: FOLDER, signature: sign({ folder: FOLDER, timestamp }, apiSecret) };
}

export function isOurImage(url: string, publicId: string) {
  const cloud = process.env.CLOUDINARY_CLOUD_NAME?.trim().replace(/^["']|["']$/g, "");
  return !!cloud && !!publicId && url.startsWith(`https://res.cloudinary.com/${cloud}/`);
}

export async function destroyImage(publicId: string): Promise<boolean> {
  const c = cfg();
  const timestamp = Math.floor(Date.now() / 1000);
  const params = { invalidate: "true", public_id: publicId, timestamp };
  const body = new URLSearchParams({ public_id: publicId, timestamp: String(timestamp), invalidate: "true", api_key: c.apiKey, signature: sign(params, c.apiSecret) });
  const res = await fetch(`https://api.cloudinary.com/v1_1/${c.cloudName}/image/destroy`, { method: "POST", body });
  const j = await res.json().catch(() => ({}));
  return j.result === "ok" || j.result === "not found";
}

// Best effort: a failed delete must never block removing the record.
export async function destroyImages(publicIds: string[]) {
  await Promise.all(publicIds.filter(Boolean).map((id) => destroyImage(id).catch(() => false)));
}

export type Asset = {
  publicId: string;
  url: string;
  bytes: number;
  width: number;
  height: number;
  format: string;
  createdAt: string;
};

// Every image in the Cloudinary account, newest first (Admin Search API).
export async function listAssets(cursor?: string, max = 36): Promise<{ assets: Asset[]; total: number; nextCursor: string }> {
  const { cloudName, apiKey, apiSecret } = cfg();
  const res = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/resources/search`, {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(`${apiKey}:${apiSecret}`).toString("base64")}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ expression: "resource_type:image", sort_by: [{ created_at: "desc" }], max_results: max, ...(cursor ? { next_cursor: cursor } : {}) }),
    cache: "no-store",
  });
  const j = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(j.error?.message ?? `Cloudinary returned HTTP ${res.status}`);
  const assets: Asset[] = (j.resources ?? []).map((r: Record<string, unknown>) => ({
    publicId: String(r.public_id),
    url: String(r.secure_url),
    bytes: Number(r.bytes ?? 0),
    width: Number(r.width ?? 0),
    height: Number(r.height ?? 0),
    format: String(r.format ?? ""),
    createdAt: String(r.created_at ?? ""),
  }));
  return { assets, total: Number(j.total_count ?? assets.length), nextCursor: String(j.next_cursor ?? "") };
}
