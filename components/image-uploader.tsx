"use client";

import { useRef, useState } from "react";
import { ImagePlus, Loader2, X } from "lucide-react";
import { shrink } from "@/components/job-forms";
import { cld } from "@/lib/place-utils";
import type { PlaceImage } from "@/lib/types";

// Uploads straight from the browser to Cloudinary (signed), so nothing goes through our server size limits.
export function ImageUploader({ min, onBusyChange }: { min: number; onBusyChange: (busy: boolean) => void }) {
  const [images, setImages] = useState<PlaceImage[]>([]);
  const [error, setError] = useState("");
  const pending = useRef(0);
  const [, force] = useState(0);

  async function uploadOne(file: File): Promise<PlaceImage> {
    const small = await shrink(file);
    const sigRes = await fetch("/api/cloudinary/sign", { method: "POST" });
    const sig = await sigRes.json();
    if (!sigRes.ok) throw new Error(sig.error ?? "Could not start the upload.");
    const fd = new FormData();
    fd.append("file", small);
    fd.append("api_key", sig.apiKey);
    fd.append("timestamp", String(sig.timestamp));
    fd.append("signature", sig.signature);
    fd.append("folder", sig.folder);
    const res = await fetch(`https://api.cloudinary.com/v1_1/${sig.cloudName}/image/upload`, { method: "POST", body: fd });
    const j = await res.json();
    if (!res.ok) throw new Error(j.error?.message ?? "Upload failed.");
    return { url: j.secure_url, publicId: j.public_id };
  }

  async function onPick(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    e.target.value = "";
    if (!files.length) return;
    setError("");
    pending.current += files.length;
    force((n) => n + 1);
    onBusyChange(true);
    await Promise.all(
      files.map(async (f) => {
        try {
          const img = await uploadOne(f);
          setImages((cur) => [...cur, img]);
        } catch (err) {
          setError(err instanceof Error ? err.message : "Upload failed.");
        } finally {
          pending.current -= 1;
          force((n) => n + 1);
          if (pending.current === 0) onBusyChange(false);
        }
      }),
    );
  }

  function remove(img: PlaceImage) {
    setImages((cur) => cur.filter((i) => i.publicId !== img.publicId));
    fetch("/api/cloudinary/destroy", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ publicId: img.publicId }) }).catch(() => {});
  }

  const uploading = pending.current > 0;
  return (
    <div className="space-y-3">
      <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-white/20 bg-black/30 p-4 text-sm text-muted transition-colors hover:bg-white/5">
        {uploading ? <Loader2 size={16} className="animate-spin" /> : <ImagePlus size={16} />}
        {uploading ? "Uploading…" : `Choose images (at least ${min})`}
        <input type="file" accept="image/*" multiple className="sr-only" onChange={onPick} />
      </label>
      {images.length > 0 && (
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
          {images.map((img) => (
            <div key={img.publicId} className="relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={cld(img.url, 240, 180)} alt="" className="h-20 w-full rounded-lg border border-white/10 object-cover" />
              <button type="button" onClick={() => remove(img)} aria-label="Remove image" className="absolute right-1 top-1 flex h-5 w-5 cursor-pointer items-center justify-center rounded-full bg-black/70 text-white">
                <X size={12} />
              </button>
              <input type="hidden" name="imgUrl" value={img.url} />
              <input type="hidden" name="imgId" value={img.publicId} />
            </div>
          ))}
        </div>
      )}
      <p className={`text-xs ${images.length >= min ? "text-emerald-400" : "text-muted"}`}>{images.length} of {min}+ images added</p>
      {error && <p className="text-sm text-red-400">{error}</p>}
    </div>
  );
}
