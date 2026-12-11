// Client-safe helpers for the Google Maps restaurants feature (no server imports).

// Cloudinary delivery URL with a size/quality transformation.
export function cld(url: string, w: number, h?: number) {
  if (!url.includes("/upload/")) return url;
  const t = `c_fill,g_auto,w_${w}${h ? `,h_${h}` : ""},q_auto,f_auto`;
  return url.replace("/upload/", `/upload/${t}/`);
}

export type ContactKind = "facebook" | "instagram" | "youtube" | "x" | "linkedin" | "tiktok" | "whatsapp" | "phone" | "email" | "website" | "link";

export function contactKind(label: string, value = ""): ContactKind {
  const l = `${label} ${value}`.toLowerCase();
  if (/facebook|fb\.com|fb\.me/.test(l)) return "facebook";
  if (/instagram|insta/.test(l)) return "instagram";
  if (/youtube|youtu\.be/.test(l)) return "youtube";
  if (/twitter|x\.com|\bx\b/.test(l)) return "x";
  if (/linkedin/.test(l)) return "linkedin";
  if (/tiktok/.test(l)) return "tiktok";
  if (/whatsapp|wa\.me/.test(l)) return "whatsapp";
  if (/phone|call|mobile|tel\b/.test(l)) return "phone";
  if (/mail/.test(l)) return "email";
  if (/website|web site|site/.test(label.toLowerCase())) return "website";
  return "link";
}

export function contactHref(label: string, value: string) {
  const v = value.trim();
  if (/^(https?:\/\/|mailto:|tel:)/i.test(v)) return v;
  const kind = contactKind(label);
  if (kind === "whatsapp") return `https://wa.me/${v.replace(/\D/g, "")}`;
  if (kind === "phone") return `tel:${v.replace(/[^\d+]/g, "")}`;
  if (kind === "email" || (v.includes("@") && !v.includes("/"))) return `mailto:${v}`;
  return `https://${v}`;
}

export const CONTACT_SUGGESTIONS = ["Instagram", "Facebook", "TikTok", "YouTube", "X", "LinkedIn", "WhatsApp", "Phone", "Email"];
