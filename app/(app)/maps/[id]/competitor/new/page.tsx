import { Suspense } from "react";
import { notFound } from "next/navigation";
import { DetailBar } from "@/components/place-detail";
import { PlaceForm } from "@/components/place-form";
import { oid } from "@/lib/jobs";
import { placesCol, toPlace } from "@/lib/places";

async function Content({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const _id = oid(id);
  const doc = _id && (await (await placesCol()).findOne({ _id }));
  if (!doc) notFound();
  const p = toPlace(doc);
  return (
    <>
      <DetailBar backHref={`/maps/${p.id}`} backLabel={`Back to ${p.name}`} help="addCompetitor" />
      <h1 className="mb-6 text-2xl font-semibold tracking-tight">Add a competitor of {p.name}</h1>
      <PlaceForm endpoint={`/api/places/${p.id}/competitors`} kind="competitor" placeId={p.id} />
    </>
  );
}

export default function NewCompetitorPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<p className="text-sm text-muted">Loading…</p>}>
      <Content params={params} />
    </Suspense>
  );
}
