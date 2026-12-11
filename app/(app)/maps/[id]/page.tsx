import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, ExternalLink, Plus, Trash2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SubmitButton } from "@/components/submit-button";
import { DetailBar, PlaceDetail } from "@/components/place-detail";
import { deletePlace, markCompleted } from "@/actions/places";
import { oid } from "@/lib/jobs";
import { placesCol, toPlace } from "@/lib/places";
import { cld } from "@/lib/place-utils";

async function Detail({ params }: { params: Promise<{ id: string }> }) {
  const _id = oid((await params).id);
  const doc = _id && (await (await placesCol()).findOne({ _id }));
  if (!doc) notFound();
  const p = toPlace(doc);

  return (
    <>
      <DetailBar backHref={p.status === "applied" ? "/maps?tab=applied" : "/maps"} backLabel="Google Maps searches" help="place" />
      <div className="grid items-start gap-5 lg:grid-cols-[3fr_2fr]">
        <PlaceDetail
          name={p.name}
          mapsUrl={p.mapsUrl}
          description={p.description}
          images={p.images}
          contacts={p.contacts}
          actions={
            <>
              <form action={deletePlace}>
                <input type="hidden" name="id" value={p.id} />
                <SubmitButton variant="destructive" confirmMessage="Delete this restaurant and all its competitors?" pendingText="Deleting…"><Trash2 size={15} /> Delete it</SubmitButton>
              </form>
              {p.status !== "applied" && (
                <form action={markCompleted}>
                  <input type="hidden" name="id" value={p.id} />
                  <SubmitButton variant="success" pendingText="Saving…"><CheckCircle2 size={15} /> Mark as completed</SubmitButton>
                </form>
              )}
            </>
          }
        />

        <Card className="space-y-4 lg:sticky lg:top-6 lg:max-h-[calc(100dvh-5rem)] lg:overflow-y-auto">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-semibold">Competitors ({p.competitors.length})</h2>
            <Link href={`/maps/${p.id}/competitor/new`}><Button variant="glass" size="sm"><Plus size={14} /> Add competitor</Button></Link>
          </div>
          {p.competitors.length === 0 && <p className="text-sm text-muted">No competitors added yet.</p>}
          <div className="space-y-3">
            {p.competitors.map((c) => (
              <div key={c.id} className="relative space-y-2.5 rounded-xl border border-white/10 p-3 transition-colors hover:bg-white/5">
                {c.images[0] && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={cld(c.images[0].url, 600, 340)} alt={c.name} className="aspect-video w-full rounded-lg border border-white/10 object-cover" />
                )}
                <Link href={`/maps/${p.id}/competitor/${c.id}`} className="block text-sm font-medium after:absolute after:inset-0">{c.name}</Link>
                <a href={c.mapsUrl} target="_blank" rel="noreferrer" className="relative z-10 inline-flex items-center gap-1.5 text-xs text-accent hover:underline">
                  Google Maps link <ExternalLink size={11} />
                </a>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </>
  );
}

export default function PlacePage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<p className="text-sm text-muted">Loading…</p>}>
      <Detail params={params} />
    </Suspense>
  );
}
