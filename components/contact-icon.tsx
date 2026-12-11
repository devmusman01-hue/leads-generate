import { Globe, Link2, Mail, MessageCircle, Music2, Phone } from "lucide-react";
import { contactHref, contactKind, type ContactKind } from "@/lib/place-utils";
import type { PlaceContact } from "@/lib/types";

const svg = { width: 18, height: 18, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;

function Icon({ kind }: { kind: ContactKind }) {
  switch (kind) {
    case "facebook":
      return <svg {...svg}><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>;
    case "instagram":
      return <svg {...svg}><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg>;
    case "youtube":
      return <svg {...svg}><path d="M2.5 17a24 24 0 0 1 0-10 2 2 0 0 1 1.4-1.4 50 50 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24 24 0 0 1 0 10 2 2 0 0 1-1.4 1.4 50 50 0 0 1-16.2 0A2 2 0 0 1 2.5 17" /><path d="m10 15 5-3-5-3z" /></svg>;
    case "x":
      return <svg {...svg}><path d="M4 4l16 16M20 4 4 20" /></svg>;
    case "linkedin":
      return <svg {...svg}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>;
    case "tiktok":
      return <Music2 size={18} />;
    case "whatsapp":
      return <MessageCircle size={18} />;
    case "phone":
      return <Phone size={18} />;
    case "email":
      return <Mail size={18} />;
    case "website":
      return <Globe size={18} />;
    default:
      return <Link2 size={18} />;
  }
}

export function ContactIcons({ contacts }: { contacts: PlaceContact[] }) {
  if (!contacts.length) return <p className="text-sm text-muted">No contacts found on the listing.</p>;
  return (
    <div className="flex flex-wrap gap-3">
      {contacts.map((c, i) => (
        <a
          key={i}
          href={contactHref(c.label, c.value)}
          target="_blank"
          rel="noreferrer"
          title={`${c.label}: ${c.value}`}
          aria-label={c.label}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-accent transition-colors hover:bg-accent/20"
        >
          <Icon kind={contactKind(c.label, c.value)} />
        </a>
      ))}
    </div>
  );
}
