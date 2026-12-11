import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { isAuthed } from "@/lib/auth";
import { oid } from "@/lib/jobs";
import { leadsCol, parseCompetitor, sameCompetitor, toLead } from "@/lib/leads";

const err = (error: string, status = 400) => NextResponse.json({ error }, { status });

// Add a competitor to a business.
export async function POST(req: Request, ctx: { params: Promise<{ id: string }> }) {
  if (!(await isAuthed())) return err("Not logged in. Refresh and sign in again.", 401);
  try {
    const _id = oid((await ctx.params).id);
    const col = await leadsCol();
    const doc = _id && (await col.findOne({ _id }));
    if (!_id || !doc) return err("Business not found.", 404);
    const parsed = parseCompetitor(await req.formData());
    if ("error" in parsed) return err(parsed.error);
    if (toLead(doc).competitors.some((c) => sameCompetitor(c, parsed.data))) return err("This competitor is already added to this business.", 409);
    await col.updateOne({ _id }, { $push: { competitors: { id: randomUUID(), ...parsed.data } }, $set: { updatedAt: new Date() } } as never);
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("[competitor add]", e);
    return err(`Failed: ${e instanceof Error ? e.message : "unknown error"}`, 500);
  }
}
