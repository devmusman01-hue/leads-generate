import { ArrowLeft, ExternalLink } from "lucide-react";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { ContactIcons } from "@/components/contact-icon";
import { InfoDrawer } from "@/components/info-drawer";
import { HELP, type HelpKey } from "@/lib/page-help";
import { cld } from "@/lib/place-utils";
import type { PlaceContact, PlaceImage } from "@/lib/types";

export function DetailBar({ backHref, backLabel, help }: { backHref: string; backLabel: string; help: HelpKey }) {
  return (
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
      <Link href={backHref} className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground">
        <ArrowLeft size={16} /> {backLabel}
      </Link>
      <InfoDrawer help={HELP[help]} />
    </div>
  );
}

function Gallery({ images, name }: { images: PlaceImage[]; name: string }) {
  if (!images.length) return <div className="flex aspect-video items-center justify-center rounded-xl border border-dashed border-white/15 text-xs text-muted">No images</div>;
  const [first, ...rest] = images;
  return (
    <div className="space-y-2">
      <a href={first.url} target="_blank" rel="noreferrer">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={cld(first.url, 900, 560)} alt={name} className="aspect-video w-full rounded-xl border border-white/10 object-cover" />
      </a>
      {rest.length > 0 && (
        <div className="grid grid-cols-3 gap-2">
          {rest.map((img) => (
            <a key={img.publicId} href={img.url} target="_blank" rel="noreferrer">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={cld(img.url, 320, 220)} alt="" className="aspect-[4/3] w-full rounded-lg border border-white/10 object-cover" />
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

// Name on the left, images on the right; then description; then contacts.
export function PlaceDetail({
  name,
  mapsUrl,
  description,
  images,
  contacts,
  actions,
}: {
  name: string;
  mapsUrl: string;
  description: string;
  images: PlaceImage[];
  contacts: PlaceContact[];
  actions?: React.ReactNode;
}) {
  return (
    <Card className="space-y-7">
      <div className="grid items-start gap-6 md:grid-cols-2">
        <div className="space-y-4">
          <h1 className="text-2xl font-semibold tracking-tight">{name}</h1>
          <a href={mapsUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-sm text-accent hover:underline">
            Google Maps link <ExternalLink size={13} />
          </a>
        </div>
        <Gallery images={images} name={name} />
      </div>

      <section>
        <h2 className="mb-2 text-xs font-semibold uppercase tracking-wider text-accent">Description</h2>
        <p className="whitespace-pre-wrap break-words text-sm leading-relaxed">{description}</p>
      </section>

      <section>
        <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-accent">Contacts</h2>
        <ContactIcons contacts={contacts} />
      </section>

      {actions && <div className="flex flex-wrap gap-3 border-t border-white/10 pt-5">{actions}</div>}
    </Card>
  );
}
