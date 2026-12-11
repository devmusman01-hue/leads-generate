import { Suspense } from "react";
import Link from "next/link";
import { ExternalLink, Images, Trash2 } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SubmitButton } from "@/components/submit-button";
import { deleteAsset } from "@/actions/assets";
import { listAssets, type Asset } from "@/lib/cloudinary";
import { placesCol, toPlace } from "@/lib/places";
import { cld } from "@/lib/place-utils";

type SP = { cursor?: string; error?: string };

const size = (b: number) => (b >= 1048576 ? `${(b / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(b / 1024))} KB`);

async function usageMap() {
  const docs = await (await placesCol()).find({}, { projection: { name: 1, images: 1, competitors: 1, status: 1, mapsUrl: 1, description: 1, contacts: 1, createdAt: 1 } }).toArray();
  const map = new Map<string, { label: string; href: string }>();
  for (const d of docs) {
    const p = toPlace(d);
    p.images.forEach((i) => map.set(i.publicId, { label: `Restaurant: ${p.name}`, href: `/maps/${p.id}` }));
    p.competitors.forEach((c) => c.images.forEach((i) => map.set(i.publicId, { label: `Competitor of ${p.name}: ${c.name}`, href: `/maps/${p.id}/competitor/${c.id}` })));
  }
  return map;
}

async function Assets({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  let data: { assets: Asset[]; total: number; nextCursor: string };
  try {
    data = await listAssets(sp.cursor || undefined);
  } catch (e) {
    return (
      <Card className="space-y-2 text-sm">
        <p className="font-medium text-red-400">Could not load images from Cloudinary.</p>
        <p className="text-muted">{e instanceof Error ? e.message : "Unknown error"}</p>
        <p className="text-xs text-muted">Check CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY and CLOUDINARY_API_SECRET in your environment variables.</p>
      </Card>
    );
  }
  const usage = await usageMap();

  return (
    <>
      {sp.error && <Card className="mb-5 text-sm text-red-400">Could not delete that image from Cloudinary. Try again.</Card>}
      <p className="mb-5 text-sm text-muted">
        {data.total} image{data.total === 1 ? "" : "s"} in Cloudinary. Deleting an image removes it from Cloudinary and from any restaurant or competitor that uses it.
      </p>

      {data.assets.length === 0 && <Card className="text-sm text-muted">No images yet.</Card>}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-6">
        {data.assets.map((a) => {
          const u = usage.get(a.publicId);
          return (
            <Card key={a.publicId} className="space-y-3 p-3 sm:p-3">
              <a href={a.url} target="_blank" rel="noreferrer" className="block">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={cld(a.url, 500, 360)} alt={a.publicId} loading="lazy" className="aspect-[4/3] w-full rounded-lg border border-white/10 object-cover" />
              </a>
              <div className="space-y-1.5">
                <p className="truncate text-xs font-medium" title={a.publicId}>{a.publicId}</p>
                <p className="text-[11px] text-muted">{a.width}×{a.height} · {a.format.toUpperCase()} · {size(a.bytes)}</p>
                <p className="text-[11px] text-muted">{a.createdAt ? new Date(a.createdAt).toLocaleDateString() : ""}</p>
                {u ? (
                  <Link href={u.href}><Badge className="max-w-full border-emerald-400/30 bg-emerald-400/10 text-emerald-300"><span className="truncate">{u.label}</span></Badge></Link>
                ) : (
                  <Badge className="border-white/15 text-muted">Not used anywhere</Badge>
                )}
              </div>
              <div className="flex gap-2">
                <a href={a.url} target="_blank" rel="noreferrer" className="flex-1">
                  <span className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-xl border border-white/15 text-xs hover:bg-white/5"><ExternalLink size={13} /> View</span>
                </a>
                <form action={deleteAsset} className="flex-1">
                  <input type="hidden" name="publicId" value={a.publicId} />
                  <SubmitButton variant="destructive" size="sm" className="w-full" pendingText="…" confirmMessage={u ? `This image is used by "${u.label}". Delete it anyway?` : "Delete this image from Cloudinary?"}>
                    <Trash2 size={13} /> Delete
                  </SubmitButton>
                </form>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="mt-6 flex items-center gap-4 text-sm">
        {sp.cursor && <Link href="/assets" className="text-accent hover:underline">← First page</Link>}
        {data.nextCursor && <Link href={`/assets?cursor=${encodeURIComponent(data.nextCursor)}`} className="text-accent hover:underline">Next page →</Link>}
      </div>
    </>
  );
}

export default function AssetsPage({ searchParams }: { searchParams: Promise<SP> }) {
  return (
    <>
      <PageHeader icon={Images} help="assets" title="Asset management" subtitle="Every image stored in Cloudinary. See where each is used, and delete the ones you don't need." />
      <Suspense fallback={<p className="text-sm text-muted">Loading images…</p>}>
        <Assets searchParams={searchParams} />
      </Suspense>
    </>
  );
}
