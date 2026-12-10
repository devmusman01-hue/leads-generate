import { NextResponse } from "next/server";
import { isAuthed } from "@/lib/auth";
import { oid } from "@/lib/jobs";
import { leadsCol, parseLead } from "@/lib/leads";

const err = (error: string, status = 400) => NextResponse.json({ error }, { status });

// Update an existing business (same form fields as creating one).
export async function POST(req: Request, ctx: { params: Promise<{ id: string }> }) {
  if (!(await isAuthed())) return err("Not logged in. Refresh and sign in again.", 401);
  try {
    const _id = oid((await ctx.params).id);
    const col = await leadsCol();
    if (!_id || !(await col.findOne({ _id }))) return err("Business not found.", 404);
    const parsed = parseLead(await req.formData());
    if ("error" in parsed) return err(parsed.error);
    const { data } = parsed;
    const or: Record<string, string>[] = [{ mapsUrl: data.mapsUrl }];
    if (data.dupeKey) or.push({ dupeKey: data.dupeKey });
    if (await col.findOne({ $or: or, _id: { $ne: _id } })) return err("Another business with this link or name and address already exists.", 409);
    await col.updateOne({ _id }, { $set: { ...data, updatedAt: new Date() } });
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("[lead update]", e);
    return err(`Failed: ${e instanceof Error ? e.message : "unknown error"}`, 500);
  }
}
