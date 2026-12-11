import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Trash2 } from "lucide-react";
import { SubmitButton } from "@/components/submit-button";
import { DetailBar, PlaceDetail } from "@/components/place-detail";
import { deleteCompetitor } from "@/actions/places";
import { oid } from "@/lib/jobs";
import { placesCol, toPlace } from "@/lib/places";

async function Content({ params }: { params: Promise<{ id: string; cid: string }> }) {
  const { id, cid } = await params;
  const _id = oid(id);
  const doc = _id && (await (await placesCol()).findOne({ _id }));
  if (!doc) notFound();
  const p = toPlace(doc);
  const c = p.competitors.find((x) => x.id === cid);
  if (!c) notFound();

  return (
    <>
      <DetailBar backHref={`/maps/${p.id}`} backLabel={`Back to ${p.name}`} help="competitor" />
      <h1 className="mb-6 text-xl font-semibold tracking-tight text-muted sm:text-2xl">
        Competitor of <span className="text-foreground">{p.name}</span>
      </h1>
      <PlaceDetail
        name={c.name}
        mapsUrl={c.mapsUrl}
        description={c.description}
        images={c.images}
        contacts={c.contacts}
        actions={
          <form action={deleteCompetitor}>
            <input type="hidden" name="id" value={p.id} />
            <input type="hidden" name="cid" value={c.id} />
            <SubmitButton variant="destructive" confirmMessage="Delete this competitor?" pendingText="Deleting…"><Trash2 size={15} /> Delete it</SubmitButton>
          </form>
        }
      />
    </>
  );
}

export default function CompetitorPage({ params }: { params: Promise<{ id: string; cid: string }> }) {
  return (
    <Suspense fallback={<p className="text-sm text-muted">Loading…</p>}>
      <Content params={params} />
    </Suspense>
  );
}
