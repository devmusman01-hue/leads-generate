import { NextResponse } from "next/server";
import { isAuthed } from "@/lib/auth";
import { jobsCol, oid } from "@/lib/jobs";
import { inboxCol, toItem } from "@/lib/inbox";
import { parseFields, parseLinks, text } from "@/lib/job-files";

const err = (error: string, status = 400) => NextResponse.json({ error }, { status });
const CORE = ["title", "company", "platform", "url", "location", "salary", "description"] as const;

// Turns an inbox post into a real job (stage: Added), keeping the original text + images attached.
export async function POST(req: Request, ctx: { params: Promise<{ id: string }> }) {
  if (!(await isAuthed())) return err("Not logged in. Refresh and sign in again.", 401);
  try {
    const _id = oid((await ctx.params).id);
    const inbox = await inboxCol();
    const doc = _id && (await inbox.findOne({ _id }));
    if (!_id || !doc) return err("Inbox item not found.", 404);
    if (doc.status !== "new") return err(`This item is already "${doc.status}".`, 409);
    const item = toItem(doc);

    const fd = await req.formData();
    const v = Object.fromEntries(CORE.map((k) => [k, text(fd, k)])) as Record<(typeof CORE)[number], string>;
    if (!v.title && !v.company && !v.url) return err("Add at least a job title, company or link.");

    const jobs = await jobsCol();
    if (v.url && (await jobs.findOne({ url: v.url }))) return err("A job with this URL already exists.", 409);

    const extra: Record<string, string> = Object.fromEntries(parseFields(fd).map((f) => [f.label, f.value]));
    extra["Source"] = `WhatsApp${item.channel ? ` · ${item.channel}` : ""}`;

    const now = new Date();
    const res = await jobs.insertOne({
      title: v.title || v.company || v.url,
      company: v.company,
      platform: v.platform.toLowerCase() || "whatsapp",
      url: v.url,
      location: v.location,
      salary: v.salary,
      description: v.description || item.text,
      board: "primary",
      status: "added",
      prepared: null,
      applied: null,
      attachments: { files: item.files, links: parseLinks(fd) },
      cv: null,
      cvHistory: [],
      extra,
      history: [{ status: "added", at: now, note: "Converted from WhatsApp inbox" }],
      createdAt: now,
      updatedAt: now,
    });
    await inbox.updateOne({ _id }, { $set: { status: "converted", jobId: String(res.insertedId), updatedAt: now } });
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("[inbox convert]", e);
    return err(`Failed: ${e instanceof Error ? e.message : "unknown error"}`, 500);
  }
}
