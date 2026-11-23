"use client";

import { useState } from "react";
import { Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { FILE_CLS, FieldRows, Label, LinkRows, useSubmit } from "@/components/job-forms";

export function AddInboxForm({ channels }: { channels: string[] }) {
  const [ok, setOk] = useState("");
  const { busy, error, submit } = useSubmit("/api/inbox", ["files"], (form) => {
    form.reset();
    setOk("Added to the inbox.");
  });
  return (
    <form onSubmit={(e) => { setOk(""); return submit(e); }} className="space-y-4">
      <div className="space-y-1.5">
        <Label hint="Which WhatsApp channel it came from (optional).">Channel</Label>
        <Input name="channel" list="channel-list" placeholder="e.g. Jobs in Pakistan" />
        <datalist id="channel-list">{channels.map((c) => <option key={c} value={c} />)}</datalist>
      </div>
      <div className="space-y-1.5">
        <Label hint="Paste the post exactly as it appears. To add several posts at once, separate them with a line containing ---">Post text</Label>
        <Textarea name="text" className="min-h-32" placeholder="Paste the WhatsApp post here" />
      </div>
      <div className="space-y-1.5">
        <Label hint="Screenshot or job poster image (max 4 MB in total, shrunk automatically). Images go in as one post.">Images</Label>
        <input type="file" name="files" multiple accept="image/*,.pdf" className={FILE_CLS} />
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <Button disabled={busy}>{busy && <Loader2 size={14} className="animate-spin" />} Add to inbox</Button>
        {ok && <p className="flex items-center gap-1.5 text-sm text-emerald-400"><Check size={14} /> {ok}</p>}
        {error && <p className="text-sm text-red-400">{error}</p>}
      </div>
    </form>
  );
}

export function ConvertForm({ itemId, initialUrl, initialDescription }: { itemId: string; initialUrl: string; initialDescription: string }) {
  const { busy, error, submit } = useSubmit(`/api/inbox/${itemId}/convert`, []);
  const [fields, setFields] = useState<number[]>([]);
  const [links, setLinks] = useState<number[]>([]);
  return (
    <form onSubmit={submit} className="mt-4 space-y-4">
      <p className="text-[11px] text-muted">Read the post and image above, then fill in the job. The original post text and images are attached to the job automatically.</p>
      <div className="grid gap-3 sm:grid-cols-2">
        <Input name="title" placeholder="Job title" />
        <Input name="company" placeholder="Company" />
        <Input name="platform" defaultValue="whatsapp" placeholder="Platform" />
        <Input name="url" defaultValue={initialUrl} placeholder="Job / apply link" />
        <Input name="location" placeholder="Location" />
        <Input name="salary" placeholder="Salary" />
        <Textarea name="description" defaultValue={initialDescription} className="min-h-28 sm:col-span-2" placeholder="Description (defaults to the original post)" />
      </div>
      <div className="space-y-1.5">
        <Label hint="Anything else the post says (deadline, how to apply, contact email…).">Extra details</Label>
        <FieldRows rows={fields} setRows={setFields} keyPh="Field (e.g. Contact email)" valPh="Value" />
      </div>
      <div className="space-y-1.5">
        <Label>Links</Label>
        <LinkRows rows={links} setRows={setLinks} />
      </div>
      {error && <p className="text-sm text-red-400">{error}</p>}
      <Button variant="success" size="sm" disabled={busy}>{busy && <Loader2 size={14} className="animate-spin" />} Convert to job</Button>
    </form>
  );
}
