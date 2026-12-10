// Shared (client + server) constants for Google Maps leads. No database imports here.
export const DAYS = [
  { key: "mon", label: "Monday", short: "Mon" },
  { key: "tue", label: "Tuesday", short: "Tue" },
  { key: "wed", label: "Wednesday", short: "Wed" },
  { key: "thu", label: "Thursday", short: "Thu" },
  { key: "fri", label: "Friday", short: "Fri" },
  { key: "sat", label: "Saturday", short: "Sat" },
  { key: "sun", label: "Sunday", short: "Sun" },
] as const;

export const LEAD_STATUSES = ["new", "contacted", "interested", "client", "not_interested"] as const;
export type LeadStatus = (typeof LEAD_STATUSES)[number];

export const LEAD_STATUS_META: Record<LeadStatus, { label: string; cls: string }> = {
  new: { label: "New", cls: "border-sky-400/30 bg-sky-400/10 text-sky-300" },
  contacted: { label: "Contacted", cls: "border-amber-400/30 bg-amber-400/10 text-amber-300" },
  interested: { label: "Interested", cls: "border-violet-400/30 bg-violet-400/10 text-violet-300" },
  client: { label: "Client", cls: "border-emerald-400/30 bg-emerald-400/10 text-emerald-300" },
  not_interested: { label: "Not interested", cls: "border-white/15 text-muted" },
};

export const SOCIAL_SUGGESTIONS = ["Facebook", "Instagram", "TikTok", "YouTube", "X / Twitter", "LinkedIn", "Foodpanda"];

export function fmtTime(t: string) {
  if (!t || !t.includes(":")) return "";
  const [h, m] = t.split(":").map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h >= 12 ? "PM" : "AM"}`;
}
