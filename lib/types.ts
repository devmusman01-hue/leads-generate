import type { JobStatus } from "./status";

export type JobFile = { id: string; name: string; kind: "cv" | "proof" | "attachment"; contentType: string; size: number };

export type JobCv = { file: JobFile | null; text: string; link: string; note: string; at: string };
export type JobLink = { label: string; url: string };

export type Job = {
  id: string;
  board: "primary" | "secondary";
  title: string;
  company: string;
  platform: string;
  url: string;
  location: string;
  salary: string;
  description: string;
  status: JobStatus;
  prepared: {
    coverLetter?: string;
    notes?: string;
    cvUrl?: string;
    fields?: { label: string; value: string }[];
    files?: JobFile[];
    links?: JobLink[];
    at?: string;
  } | null;
  applied: {
    method: string;
    confirmation: string;
    cvAttached: string;
    notes: string;
    proofUrl: string;
    files: JobFile[];
    links?: JobLink[];
    at: string;
  } | null;
  attachments: { files: JobFile[]; links: JobLink[] } | null;
  cv: JobCv | null;
  cvHistory: JobCv[];
  extra: Record<string, unknown>;
  history: { status: JobStatus; at: string; note?: string }[];
  createdAt: string;
  updatedAt: string;
};

export type ProfileField = { id: string; label: string; value: string };
export type ProfileItem = { id: string; title: string; subtitle: string; link: string; description: string };
export type ProfileSection = {
  id: string;
  name: string;
  type: "fields" | "items";
  fields: ProfileField[];
  items: ProfileItem[];
  order: number;
};

export type InboxItem = {
  id: string;
  channel: string;
  text: string;
  files: JobFile[];
  status: "new" | "converted" | "skipped";
  jobId: string;
  reason: string;
  createdAt: string;
  updatedAt: string;
};

export type Competitor = {
  id: string;
  name: string;
  category: string;
  mapsUrl: string;
  address: string;
  phone: string;
  whatsapp: string;
  email: string;
  social: JobLink[];
  hasWebsite: boolean;
  website: string;
  notes: string;
};
export type LeadHours = { day: string; closed: boolean; open: string; close: string };
export type Lead = {
  id: string;
  name: string;
  category: string;
  platform: string;
  city: string;
  address: string;
  mapsUrl: string;
  keyword: string;
  phone: string;
  whatsapp: string;
  email: string;
  social: JobLink[];
  contacts: { label: string; value: string }[];
  competitors: Competitor[];
  hours: LeadHours[];
  hoursNote: string;
  daysOff: string;
  notes: string;
  status: import("./lead-meta").LeadStatus;
  createdAt: string;
  updatedAt: string;
};
