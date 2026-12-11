import { NextResponse } from "next/server";
import { isAuthed } from "@/lib/auth";
import { oid } from "@/lib/jobs";
import { leadsCol, parseCompetitor, sameCompetitor, toLead } from "@/lib/leads";

const err = (error: string, status = 400) => NextResponse.json({ error }, { status });

// Update one competitor of a business.
export async function POST(req: Request, ctx: { params: Promise<{ id: string; cid: string }> }) {
  if (!(await isAuthed())) return err("Not logged in. Refresh and sign in again.", 401);
  try {
    const { id, cid } = await ctx.params;
    const _id = oid(id);
    const col = await leadsCol();
    const doc = _id && (await col.findOne({ _id }));
    if (!_id || !doc) return err("Business not found.", 404);
    const lead = toLead(doc);
    if (!lead.competitors.some((c) => c.id === cid)) return err("Competitor not found.", 404);
    const parsed = parseCompetitor(await req.formData());
    if ("error" in parsed) return err(parsed.error);
    if (lead.competitors.some((c) => c.id !== cid && sameCompetitor(c, parsed.data))) return err("Another competitor with this name or link already exists.", 409);
    await col.updateOne({ _id, "competitors.id": cid }, { $set: { "competitors.$": { id: cid, ...parsed.data }, updatedAt: new Date() } });
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("[competitor update]", e);
    return err(`Failed: ${e instanceof Error ? e.message : "unknown error"}`, 500);
  }
}
