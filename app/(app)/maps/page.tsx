import { Suspense } from "react";
import Link from "next/link";
import { Clock, ExternalLink, Mail, MapPin, MessageCircle, Phone, Plus, Trash2 } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select } from "@/components/ui/input";
import { SubmitButton } from "@/components/submit-button";
import { AutoRefresh } from "@/components/auto-refresh";
import { LeadForm } from "@/components/lead-form";
import { Competitors } from "@/components/competitors";
import { deleteLead, setLeadStatus } from "@/actions/leads";
import { leadsCol, toLead } from "@/lib/leads";
import { DAYS, LEAD_STATUSES, LEAD_STATUS_META, fmtTime } from "@/lib/lead-meta";
import { cn, timeAgo } from "@/lib/utils";
import type { Lead } from "@/lib/types";

type SP = { status?: string; platform?: string; category?: string; keyword?: string; q?: string };

function href(sp: SP, patch: Partial<SP>) {
  const m = { ...sp, ...patch };
  const qs = new URLSearchParams(Object.entries(m).filter(([, v]) => v) as [string, string][]).toString();
  return `/maps${qs ? `?${qs}` : ""}`;
}

function Hours({ lead }: { lead: Lead }) {
  const off = lead.hours.filter((h) => h.closed).map((h) => DAYS.find((d) => d.key === h.day)!.short);
  const anySet = lead.hours.some((h) => h.closed || h.open || h.close);
  return (
    <details className="text-sm">
      <summary className="flex cursor-pointer flex-wrap items-center gap-2 text-xs text-muted hover:text-foreground">
        <Clock size={13} /> Opening hours
        {off.length > 0 && <span className="text-red-300">· Off: {off.join(", ")}</span>}
        {!anySet && <span>· not set</span>}
      </summary>
      <div className="mt-3 space-y-1 text-xs">
        {lead.hours.map((h) => (
          <div key={h.day} className="grid grid-cols-[3rem_1fr] gap-2">
            <span className="text-muted">{DAYS.find((d) => d.key === h.day)!.short}</span>
            <span className={h.closed ? "text-red-300" : ""}>
              {h.closed ? "Closed" : h.open && h.close ? `${fmtTime(h.open)} – ${fmtTime(h.close)}` : <span className="text-muted">—</span>}
            </span>
          </div>
        ))}
        {lead.hoursNote && <p className="pt-1 text-muted">Note: {lead.hoursNote}</p>}
        {lead.daysOff && <p className="text-muted">Other days off: {lead.daysOff}</p>}
      </div>
    </details>
  );
}

async function Leads({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  const col = await leadsCol();
  const filter: Record<string, unknown> = {};
  if ((LEAD_STATUSES as readonly string[]).includes(sp.status ?? "")) filter.status = sp.status;
  if (sp.platform) filter.platform = sp.platform;
  if (sp.category) filter.category = sp.category;
  if (sp.keyword) filter.keyword = sp.keyword;
  if (sp.q) {
    const rx = { $regex: sp.q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), $options: "i" };
    filter.$or = [{ name: rx }, { address: rx }, { city: rx }, { phone: rx }, { keyword: rx }];
  }
  const [docs, platforms, categories, keywordGroups] = await Promise.all([
    col.find(filter).sort({ createdAt: -1 }).limit(200).toArray(),
    col.distinct("platform"),
    col.distinct("category"),
    col.aggregate([{ $match: { keyword: { $nin: ["", null] } } }, { $group: { _id: "$keyword", n: { $sum: 1 } } }, { $sort: { n: -1 } }]).toArray(),
  ]);
  const keywords = keywordGroups.map((k) => ({ word: String(k._id), n: k.n as number }));
  const leads = docs.map(toLead);
  const cats = (categories as string[]).filter(Boolean);

  const chip = (active: boolean) =>
    cn("rounded-full border border-white/10 px-3.5 py-1.5 text-xs transition-colors hover:bg-white/10", active && "border-accent/60 bg-accent/20 text-foreground");

  return (
    <>
      <div className="mb-6 space-y-4">
        <div className="flex flex-wrap gap-2">
          <Link href={href(sp, { status: undefined })} className={chip(!sp.status)}>All</Link>
          {LEAD_STATUSES.map((s) => (
            <Link key={s} href={href(sp, { status: s })} className={chip(sp.status === s)}>{LEAD_STATUS_META[s].label}</Link>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-muted">Platform:</span>
          <Link href={href(sp, { platform: undefined })} className={chip(!sp.platform)}>All</Link>
          {(platforms as string[]).filter(Boolean).map((p) => (
            <Link key={p} href={href(sp, { platform: p })} className={cn(chip(sp.platform === p), "capitalize")}>{p}</Link>
          ))}
        </div>
        {keywords.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-muted">Keyword:</span>
            <Link href={href(sp, { keyword: undefined })} className={chip(!sp.keyword)}>All</Link>
            {keywords.map((k) => (
              <Link key={k.word} href={href(sp, { keyword: k.word })} className={chip(sp.keyword === k.word)}>{k.word} ({k.n})</Link>
            ))}
          </div>
        )}
        {cats.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-muted">Category:</span>
            <Link href={href(sp, { category: undefined })} className={chip(!sp.category)}>All</Link>
            {cats.map((c) => (
              <Link key={c} href={href(sp, { category: c })} className={cn(chip(sp.category === c), "capitalize")}>{c}</Link>
            ))}
          </div>
        )}
        <form className="flex flex-col gap-2 sm:flex-row" action="/maps">
          {sp.status && <input type="hidden" name="status" value={sp.status} />}
          {sp.platform && <input type="hidden" name="platform" value={sp.platform} />}
          {sp.category && <input type="hidden" name="category" value={sp.category} />}
          {sp.keyword && <input type="hidden" name="keyword" value={sp.keyword} />}
          <input name="q" defaultValue={sp.q} placeholder="Search name, address, city, phone or keyword…" className="h-10 w-full rounded-xl border border-white/10 bg-black/40 px-3.5 text-sm outline-none focus:border-accent/70 sm:w-80" />
          <Button variant="glass">Search</Button>
        </form>
      </div>

      <div className="grid items-start gap-4 lg:grid-cols-2 2xl:grid-cols-3">
        {leads.length === 0 && <Card className="col-span-full text-sm text-muted">No businesses match.</Card>}
        {leads.map((l) => {
          const wa = l.whatsapp.replace(/\D/g, "");
          return (
            <Card key={l.id} className="space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-medium">{l.name}</p>
                  <p className="mt-0.5 text-xs text-muted">{[l.category, l.city].filter(Boolean).join(" · ") || "—"} · {timeAgo(l.createdAt)}</p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge className="border-white/15 capitalize text-muted">{l.platform}</Badge>
                  <Badge className={LEAD_STATUS_META[l.status].cls}>{LEAD_STATUS_META[l.status].label}</Badge>
                </div>
              </div>

              {l.keyword && <p className="text-xs text-muted">Search keyword: <Link href={href({}, { keyword: l.keyword })} className="text-accent hover:underline">{l.keyword}</Link></p>}

              {l.address && <p className="flex items-start gap-2 text-sm"><MapPin size={15} className="mt-0.5 shrink-0 text-accent" /> <span className="break-words">{l.address}</span></p>}

              <div className="flex flex-wrap gap-2 text-xs">
                <a href={l.mapsUrl} target="_blank" rel="noreferrer"><Button variant="outline" size="sm" type="button"><ExternalLink size={14} /> Google Maps</Button></a>
                {l.phone && <a href={`tel:${l.phone}`}><Button variant="outline" size="sm" type="button"><Phone size={14} /> {l.phone}</Button></a>}
                {wa && <a href={`https://wa.me/${wa}`} target="_blank" rel="noreferrer"><Button variant="outline" size="sm" type="button"><MessageCircle size={14} /> {l.whatsapp}</Button></a>}
                {l.email && <a href={`mailto:${l.email}`}><Button variant="outline" size="sm" type="button"><Mail size={14} /> {l.email}</Button></a>}
              </div>

              {l.contacts.length > 0 && (
                <dl className="grid gap-x-4 gap-y-1 text-xs sm:grid-cols-[auto_1fr]">
                  {l.contacts.map((c, i) => <div key={i} className="contents"><dt className="text-muted">{c.label}</dt><dd className="break-words">{c.value}</dd></div>)}
                </dl>
              )}

              {l.social.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {l.social.map((s, i) => (
                    <a key={i} href={s.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 rounded-full border border-white/10 px-3 py-1 text-xs text-accent hover:bg-white/10">
                      {s.label} <ExternalLink size={11} />
                    </a>
                  ))}
                </div>
              )}

              <Hours lead={l} />

              <Competitors lead={l} />

              {l.notes && <p className="whitespace-pre-wrap break-words text-xs text-muted">{l.notes}</p>}

              <form action={setLeadStatus} className="flex gap-2">
                <input type="hidden" name="id" value={l.id} />
                <Select name="status" defaultValue={l.status} aria-label="Outreach status">
                  {LEAD_STATUSES.map((s) => <option key={s} value={s}>{LEAD_STATUS_META[s].label}</option>)}
                </Select>
                <SubmitButton variant="glass" size="sm" pendingText="…" className="shrink-0">Update</SubmitButton>
              </form>

              <details className="rounded-xl border border-white/10 p-4 text-sm">
                <summary className="cursor-pointer text-xs font-medium">Edit details</summary>
                <div className="mt-4">
                  <LeadForm lead={l} compact categories={cats} platforms={(platforms as string[]).filter(Boolean)} keywords={keywords.map((k) => k.word)} />
                </div>
              </details>

              <form action={deleteLead} className="flex justify-end">
                <input type="hidden" name="id" value={l.id} />
                <SubmitButton variant="destructive" size="sm"><Trash2 size={14} /> Delete</SubmitButton>
              </form>
            </Card>
          );
        })}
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
        subtitle="Local businesses without a website, found on Google Maps."
        actions={<Link href="/maps/add"><Button size="sm"><Plus size={14} /> Add business</Button></Link>}
      />
      <AutoRefresh />
      <Suspense fallback={<p className="text-sm text-muted">Loading…</p>}>
        <Leads searchParams={searchParams} />
      </Suspense>
    </>
  );
}
