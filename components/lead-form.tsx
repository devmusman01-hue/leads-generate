"use client";

import { useState } from "react";
import { Check, Loader2, Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input, Textarea } from "@/components/ui/input";
import { Label, useSubmit } from "@/components/job-forms";
import { DAYS, SOCIAL_SUGGESTIONS } from "@/lib/lead-meta";
import type { Lead, LeadHours } from "@/lib/types";

export type Pair = { id: number; a: string; b: string };

export function PairRows({
  rows,
  setRows,
  names,
  placeholders,
  suggestions,
}: {
  rows: Pair[];
  setRows: (r: Pair[]) => void;
  names: [string, string];
  placeholders: [string, string];
  suggestions?: string[];
}) {
  const nextId = () => (rows.at(-1)?.id ?? 0) + 1;
  const add = (a = "") => setRows([...rows, { id: nextId(), a, b: "" }]);
  return (
    <div className="space-y-2">
      {rows.map((r) => (
        <div key={r.id} className="flex gap-2">
          <Input name={names[0]} defaultValue={r.a} placeholder={placeholders[0]} className="w-2/5" />
          <Input name={names[1]} defaultValue={r.b} placeholder={placeholders[1]} />
          <Button type="button" variant="ghost" size="icon" onClick={() => setRows(rows.filter((x) => x.id !== r.id))} aria-label="Remove"><X size={14} /></Button>
        </div>
      ))}
      <div className="flex flex-wrap gap-2">
        <Button type="button" variant="glass" size="sm" onClick={() => add()}><Plus size={14} /> Add row</Button>
        {suggestions?.map((s) => (
          <button key={s} type="button" onClick={() => add(s)} className="cursor-pointer rounded-full border border-white/10 px-3 py-1 text-xs text-muted transition-colors hover:bg-white/10 hover:text-foreground">+ {s}</button>
        ))}
      </div>
    </div>
  );
}

const emptyHours = (): LeadHours[] => DAYS.map((d) => ({ day: d.key, closed: false, open: "", close: "" }));
const toRows = (items: [string, string][]): Pair[] => items.map(([a, b], i) => ({ id: i + 1, a, b }));

export function LeadForm({
  lead,
  categories,
  platforms,
  keywords,
  compact = false,
}: {
  lead?: Lead;
  categories: string[];
  platforms: string[];
  keywords: string[];
  compact?: boolean;
}) {
  const [hours, setHours] = useState<LeadHours[]>(lead?.hours ?? emptyHours());
  const [social, setSocial] = useState<Pair[]>(toRows((lead?.social ?? []).map((s) => [s.label, s.url])));
  const [contacts, setContacts] = useState<Pair[]>(toRows((lead?.contacts ?? []).map((c) => [c.label, c.value])));
  const [ok, setOk] = useState("");
  const [formKey, setFormKey] = useState(0);

  const { busy, error, submit } = useSubmit(lead ? `/api/leads/${lead.id}` : "/api/leads", [], () => {
    if (lead) {
      setOk("Saved.");
    } else {
      setHours(emptyHours());
      setSocial([]);
      setContacts([]);
      setFormKey((k) => k + 1); // remounts the form so every field is cleared
      setOk("Business added.");
    }
  });

  const setDay = (i: number, patch: Partial<LeadHours>) => setHours((h) => h.map((x, j) => (j === i ? { ...x, ...patch } : x)));
  const copyMonday = () => setHours((h) => h.map((x) => ({ ...x, closed: h[0].closed, open: h[0].open, close: h[0].close })));

  const col = compact ? "grid gap-5" : "grid items-start gap-5 xl:grid-cols-2";

  return (
    <form key={formKey} onSubmit={(e) => { setOk(""); return submit(e); }} className={col}>
      <div className="space-y-5">
        <Card className="space-y-4">
          <p className="text-sm font-semibold">Business</p>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-1.5 sm:col-span-2">
              <Label hint="The exact keyword/search you used on Google Maps to find this business (e.g. restaurants in Multan).">Search keyword *</Label>
              <Input name="keyword" defaultValue={lead?.keyword} list="lead-keywords" placeholder="e.g. restaurants in Multan" required />
              <datalist id="lead-keywords">{keywords.map((k) => <option key={k} value={k} />)}</datalist>
            </div>
            <Input name="name" defaultValue={lead?.name} placeholder="Business name *" required />
            <Input name="category" defaultValue={lead?.category} list="lead-categories" placeholder="Category (restaurant, cafe…)" />
            <datalist id="lead-categories">{categories.map((c) => <option key={c} value={c} />)}</datalist>
            <Input name="platform" defaultValue={lead?.platform ?? "google maps"} list="lead-platforms" placeholder="Platform (google maps, facebook…)" />
            <datalist id="lead-platforms">{platforms.map((p) => <option key={p} value={p} />)}</datalist>
            <Input name="city" defaultValue={lead?.city} placeholder="City / area" />
            <Textarea name="address" defaultValue={lead?.address} placeholder="Full address" className="min-h-20 sm:col-span-2" />
            <Input name="mapsUrl" defaultValue={lead?.mapsUrl} placeholder="Google Maps link *" required className="sm:col-span-2" />
          </div>
        </Card>

        <Card className="space-y-4">
          <p className="text-sm font-semibold">Contact details</p>
          <div className="grid gap-3 sm:grid-cols-2">
            <Input name="phone" defaultValue={lead?.phone} placeholder="Phone" />
            <Input name="whatsapp" defaultValue={lead?.whatsapp} placeholder="WhatsApp number" />
            <Input name="email" defaultValue={lead?.email} placeholder="Email" className="sm:col-span-2" />
          </div>
          <div className="space-y-1.5">
            <Label hint="Any other contact: owner name, manager phone, second number…">More contacts</Label>
            <PairRows rows={contacts} setRows={setContacts} names={["cfKey", "cfValue"]} placeholders={["Label (e.g. Owner)", "Value"]} />
          </div>
        </Card>

        <Card className="space-y-4">
          <p className="text-sm font-semibold">Notes & confirmation</p>
          <Textarea name="notes" defaultValue={lead?.notes} placeholder="Anything useful: popular dishes, what they could use, how you found them…" />
          <label className="flex cursor-pointer items-start gap-2.5 text-sm">
            <input type="checkbox" name="noWebsite" defaultChecked={!!lead} required className="mt-1 h-4 w-4 accent-[var(--accent)]" />
            <span>I checked: this business has <span className="font-medium">no website</span> of its own.</span>
          </label>
        </Card>
      </div>

      <div className="space-y-5">
        <Card className="space-y-4">
          <div>
            <p className="text-sm font-semibold">Social media</p>
            <p className="mt-1 text-xs text-muted">Pages and profiles of the business (links).</p>
          </div>
          <PairRows rows={social} setRows={setSocial} names={["lnLabel", "lnUrl"]} placeholders={["Platform (e.g. Instagram)", "https://…"]} suggestions={SOCIAL_SUGGESTIONS} />
        </Card>

        <Card className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-sm font-semibold">Opening hours</p>
              <p className="mt-1 text-xs text-muted">Set open and close time per day, or tick Closed for days off.</p>
            </div>
            <Button type="button" variant="glass" size="sm" onClick={copyMonday}>Same as Monday</Button>
          </div>
          <div className="space-y-2">
            {DAYS.map((d, i) => (
              <div key={d.key} className="grid grid-cols-[4.5rem_1fr_1fr_auto] items-center gap-2">
                <span className="text-sm text-muted">{d.short}</span>
                <Input type="time" name={`open_${d.key}`} value={hours[i].closed ? "" : hours[i].open} disabled={hours[i].closed} onChange={(e) => setDay(i, { open: e.target.value })} aria-label={`${d.label} opens`} />
                <Input type="time" name={`close_${d.key}`} value={hours[i].closed ? "" : hours[i].close} disabled={hours[i].closed} onChange={(e) => setDay(i, { close: e.target.value })} aria-label={`${d.label} closes`} />
                <label className="flex cursor-pointer items-center gap-1.5 text-xs text-muted">
                  <input type="checkbox" name={`closed_${d.key}`} checked={hours[i].closed} onChange={(e) => setDay(i, { closed: e.target.checked })} className="h-4 w-4 accent-[var(--accent)]" /> Closed
                </label>
              </div>
            ))}
          </div>
          <Input name="hoursNote" defaultValue={lead?.hoursNote} placeholder="Hours note (e.g. closed 2–4 PM for prayer, 24 hours)" />
          <Input name="daysOff" defaultValue={lead?.daysOff} placeholder="Other days off (e.g. public holidays, Eid)" />
        </Card>
      </div>

      <div className="flex flex-wrap items-center gap-4 xl:col-span-2">
        <Button disabled={busy}>{busy && <Loader2 size={14} className="animate-spin" />} {lead ? "Save changes" : "Add business"}</Button>
        {ok && <p className="flex items-center gap-1.5 text-sm text-emerald-400"><Check size={14} /> {ok}</p>}
        {error && <p className="text-sm text-red-400">{error}</p>}
      </div>
    </form>
  );
}
