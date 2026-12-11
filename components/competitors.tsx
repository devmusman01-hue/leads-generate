import { ExternalLink, Globe, Mail, MapPin, MessageCircle, Phone, Trash2, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SubmitButton } from "@/components/submit-button";
import { CompetitorForm } from "@/components/competitor-form";
import { deleteCompetitor } from "@/actions/leads";
import type { Competitor, Lead } from "@/lib/types";

function CompetitorCard({ leadId, c }: { leadId: string; c: Competitor }) {
  const wa = c.whatsapp.replace(/\D/g, "");
  return (
    <div className="space-y-3 rounded-xl border border-white/10 p-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-sm font-medium">{c.name}</p>
          {c.category && <p className="text-xs text-muted">{c.category}</p>}
        </div>
        {c.hasWebsite ? (
          <a href={c.website} target="_blank" rel="noreferrer">
            <Badge className="border-emerald-400/30 bg-emerald-400/10 text-emerald-300"><Globe size={11} className="mr-1" /> Has website <ExternalLink size={10} className="ml-1" /></Badge>
          </a>
        ) : (
          <Badge className="border-amber-400/30 bg-amber-400/10 text-amber-300">No website</Badge>
        )}
      </div>
      {c.address && <p className="flex items-start gap-2 text-xs"><MapPin size={13} className="mt-0.5 shrink-0 text-accent" /> <span className="break-words">{c.address}</span></p>}
      <div className="flex flex-wrap gap-2">
        {c.mapsUrl && <a href={c.mapsUrl} target="_blank" rel="noreferrer"><Button variant="outline" size="sm" type="button"><ExternalLink size={13} /> Maps</Button></a>}
        {c.phone && <a href={`tel:${c.phone}`}><Button variant="outline" size="sm" type="button"><Phone size={13} /> {c.phone}</Button></a>}
        {wa && <a href={`https://wa.me/${wa}`} target="_blank" rel="noreferrer"><Button variant="outline" size="sm" type="button"><MessageCircle size={13} /> {c.whatsapp}</Button></a>}
        {c.email && <a href={`mailto:${c.email}`}><Button variant="outline" size="sm" type="button"><Mail size={13} /> {c.email}</Button></a>}
      </div>
      {c.social.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {c.social.map((s, i) => (
            <a key={i} href={s.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 rounded-full border border-white/10 px-3 py-1 text-xs text-accent hover:bg-white/10">{s.label} <ExternalLink size={11} /></a>
          ))}
        </div>
      )}
      {c.notes && <p className="whitespace-pre-wrap break-words text-xs text-muted">{c.notes}</p>}
      <details className="text-sm">
        <summary className="cursor-pointer text-xs font-medium">Edit competitor</summary>
        <CompetitorForm leadId={leadId} competitor={c} />
      </details>
      <form action={deleteCompetitor} className="flex justify-end">
        <input type="hidden" name="id" value={leadId} />
        <input type="hidden" name="cid" value={c.id} />
        <SubmitButton variant="destructive" size="sm"><Trash2 size={13} /> Remove</SubmitButton>
      </form>
    </div>
  );
}

export function Competitors({ lead }: { lead: Lead }) {
  const n = lead.competitors.length;
  const noSite = lead.competitors.filter((c) => !c.hasWebsite).length;
  return (
    <details className="rounded-xl border border-white/10 p-4 text-sm">
      <summary className="flex cursor-pointer flex-wrap items-center gap-2 text-xs font-medium">
        <Users size={14} /> Competitors ({n})
        {n === 0 ? <span className="font-normal text-amber-300">· none recorded yet</span> : <span className="font-normal text-muted">· {noSite} without a website</span>}
      </summary>
      <div className="mt-4 space-y-4">
        {lead.competitors.map((c) => <CompetitorCard key={c.id} leadId={lead.id} c={c} />)}
        <details className="rounded-xl border border-dashed border-white/15 p-4">
          <summary className="cursor-pointer text-xs font-medium">+ Add a competitor</summary>
          <CompetitorForm leadId={lead.id} />
        </details>
      </div>
    </details>
  );
}
