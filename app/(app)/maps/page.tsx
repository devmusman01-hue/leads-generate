import { Suspense } from "react";
import Link from "next/link";
import { ExternalLink, MapPin, Plus } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AutoRefresh } from "@/components/auto-refresh";
import { placesCol, toPlace } from "@/lib/places";
import { cn } from "@/lib/utils";

type SP = { tab?: string };

async function List({ searchParams }: { searchParams: Promise<SP> }) {
  const tab = (await searchParams).tab === "applied" ? "applied" : "added";
  const col = await placesCol();
  const [docs, counts] = await Promise.all([
    col.find(tab === "applied" ? { status: "applied" } : { status: { $ne: "applied" } }).sort({ createdAt: -1 }).limit(200).toArray(),
    col.aggregate([{ $group: { _id: { $cond: [{ $eq: ["$status", "applied"] }, "applied", "added"] }, n: { $sum: 1 } } }]).toArray(),
  ]);
  const places = docs.map(toPlace);
  const count = (k: string) => counts.find((c) => c._id === k)?.n ?? 0;

  const chip = (active: boolean) =>
    cn("rounded-full border border-white/10 px-3.5 py-1.5 text-xs transition-colors hover:bg-white/10", active && "border-accent/60 bg-accent/20 text-foreground");

  return (
    <>
      <div className="mb-6 flex flex-wrap gap-2">
        <Link href="/maps" className={chip(tab === "added")}>Added ({count("added")})</Link>
        <Link href="/maps?tab=applied" className={chip(tab === "applied")}>Applied ({count("applied")})</Link>
      </div>

      <div className="grid items-start gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
        {places.length === 0 && <Card className="col-span-full text-sm text-muted">{tab === "applied" ? "Nothing completed yet." : "No restaurants yet."}</Card>}
        {places.map((p) => (
          <Card key={p.id} className="relative space-y-3 transition-colors hover:bg-white/10">
            <Link href={`/maps/${p.id}`} className="block font-medium after:absolute after:inset-0">{p.name}</Link>
            <p className="line-clamp-3 text-sm text-muted">{p.description}</p>
            <a href={p.mapsUrl} target="_blank" rel="noreferrer" className="relative z-10 inline-flex items-center gap-1.5 text-xs text-accent hover:underline">
              <MapPin size={13} /> Google Maps link <ExternalLink size={11} />
            </a>
          </Card>
        ))}
      </div>
    </>
  );
}

export default function MapsPage({ searchParams }: { searchParams: Promise<SP> }) {
  return (
    <>
      <PageHeader
        icon={MapPin}
        help="maps"
        title="Google Maps searches"
        subtitle="Restaurants without a website, found on Google Maps."
        actions={<Link href="/maps/add"><Button size="sm"><Plus size={14} /> Add restaurant</Button></Link>}
      />
      <AutoRefresh />
      <Suspense fallback={<p className="text-sm text-muted">Loading…</p>}>
        <List searchParams={searchParams} />
      </Suspense>
    </>
  );
}
