"use client";

import { useState } from "react";
import { Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Select, Textarea } from "@/components/ui/input";
import { Label, useSubmit } from "@/components/job-forms";
import { PairRows, type Pair } from "@/components/lead-form";
import { SOCIAL_SUGGESTIONS } from "@/lib/lead-meta";
import type { Competitor } from "@/lib/types";

export function CompetitorForm({ leadId, competitor }: { leadId: string; competitor?: Competitor }) {
  const [social, setSocial] = useState<Pair[]>((competitor?.social ?? []).map((s, i) => ({ id: i + 1, a: s.label, b: s.url })));
  const [hasWebsite, setHasWebsite] = useState(competitor ? (competitor.hasWebsite ? "yes" : "no") : "");
  const [ok, setOk] = useState("");
  const [formKey, setFormKey] = useState(0);

  const { busy, error, submit } = useSubmit(
    competitor ? `/api/leads/${leadId}/competitors/${competitor.id}` : `/api/leads/${leadId}/competitors`,
    [],
    () => {
      if (competitor) setOk("Saved.");
      else {
        setSocial([]);
        setHasWebsite("");
        setFormKey((k) => k + 1);
        setOk("Competitor added.");
      }
    },
  );

  return (
    <form key={formKey} onSubmit={(e) => { setOk(""); return submit(e); }} className="mt-4 space-y-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <Input name="name" defaultValue={competitor?.name} placeholder="Competitor name *" required />
        <Input name="category" defaultValue={competitor?.category} placeholder="Category" />
        <Input name="mapsUrl" defaultValue={competitor?.mapsUrl} placeholder="Google Maps link" className="sm:col-span-2" />
        <Textarea name="address" defaultValue={competitor?.address} placeholder="Address" className="min-h-16 sm:col-span-2" />
        <Input name="phone" defaultValue={competitor?.phone} placeholder="Phone" />
        <Input name="whatsapp" defaultValue={competitor?.whatsapp} placeholder="WhatsApp" />
        <Input name="email" defaultValue={competitor?.email} placeholder="Email" className="sm:col-span-2" />
      </div>

      <div className="space-y-1.5">
        <Label hint="Check the competitor's Google Maps listing and search its name.">Does it have a website? *</Label>
        <div className="grid gap-3 sm:grid-cols-2">
          <Select name="hasWebsite" value={hasWebsite} onChange={(e) => setHasWebsite(e.target.value)} required>
            <option value="">Choose…</option>
            <option value="no">No website</option>
            <option value="yes">Has a website</option>
          </Select>
          {hasWebsite === "yes" && <Input name="website" defaultValue={competitor?.website} placeholder="Website address *" required />}
        </div>
      </div>

      <div className="space-y-1.5">
        <Label hint="Their Facebook, Instagram, TikTok and other pages.">Social media</Label>
        <PairRows rows={social} setRows={setSocial} names={["lnLabel", "lnUrl"]} placeholders={["Platform", "https://…"]} suggestions={SOCIAL_SUGGESTIONS} />
      </div>

      <Textarea name="notes" defaultValue={competitor?.notes} placeholder="Notes: how busy they are, rating, what they do well or badly…" />

      <div className="flex flex-wrap items-center gap-4">
        <Button variant="glass" size="sm" disabled={busy}>{busy && <Loader2 size={14} className="animate-spin" />} {competitor ? "Save competitor" : "Add competitor"}</Button>
        {ok && <p className="flex items-center gap-1.5 text-sm text-emerald-400"><Check size={14} /> {ok}</p>}
        {error && <p className="text-sm text-red-400">{error}</p>}
      </div>
    </form>
  );
}
