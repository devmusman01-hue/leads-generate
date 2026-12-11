"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input, Textarea } from "@/components/ui/input";
import { Label, useSubmit } from "@/components/job-forms";
import { ImageUploader } from "@/components/image-uploader";
import { PairRows, type Pair } from "@/components/pair-rows";
import { CONTACT_SUGGESTIONS } from "@/lib/place-utils";

// One form for both a restaurant and a competitor (same fields).
export function PlaceForm({ endpoint, kind, placeId }: { endpoint: string; kind: "restaurant" | "competitor"; placeId?: string }) {
  const router = useRouter();
  const [contacts, setContacts] = useState<Pair[]>([]);
  const [uploading, setUploading] = useState(false);
  const min = kind === "restaurant" ? 2 : 1;
  const word = kind === "restaurant" ? "Restaurant" : "Competitor";

  const { busy, error, submit } = useSubmit(endpoint, [], (_form, data) => {
    router.push(kind === "restaurant" ? `/maps/${data.id}` : `/maps/${placeId}`);
  });

  return (
    <form onSubmit={submit} className="grid items-start gap-5 xl:grid-cols-2">
      <Card className="space-y-4">
        <Input name="name" placeholder={`${word} name *`} required />
        <Input name="mapsUrl" placeholder="Google Maps link *" required />
        <div className="space-y-1.5">
          <Label hint="Your analysis of this business: what it is, what it offers, how it is doing.">Description *</Label>
          <Textarea name="description" className="min-h-40" required placeholder="Describe the business after analysing it" />
        </div>
      </Card>

      <div className="space-y-5">
        <Card className="space-y-3">
          <div>
            <p className="text-sm font-semibold">Images *</p>
            <p className="mt-1 text-xs text-muted">At least {min}. They are stored in Cloudinary.</p>
          </div>
          <ImageUploader min={min} onBusyChange={setUploading} />
        </Card>

        <Card className="space-y-3">
          <div>
            <p className="text-sm font-semibold">Contacts</p>
            <p className="mt-1 text-xs text-muted">Social media and contact links found on the Google Maps listing. Leave empty if none.</p>
          </div>
          <PairRows
            rows={contacts}
            setRows={setContacts}
            names={["ctLabel", "ctValue"]}
            placeholders={["Type (e.g. Instagram)", "Link, number or email"]}
            suggestions={kind === "competitor" ? [...CONTACT_SUGGESTIONS, "Website"] : CONTACT_SUGGESTIONS}
          />
        </Card>
      </div>

      <div className="flex flex-wrap items-center gap-4 xl:col-span-2">
        <Button disabled={busy || uploading}>{(busy || uploading) && <Loader2 size={14} className="animate-spin" />} {uploading ? "Uploading images…" : `Add ${word.toLowerCase()}`}</Button>
        {error && <p className="text-sm text-red-400">{error}</p>}
      </div>
    </form>
  );
}
