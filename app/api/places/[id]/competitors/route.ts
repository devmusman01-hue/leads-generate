import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { isAuthed } from "@/lib/auth";
import { oid } from "@/lib/jobs";
import { parsePlace, placesCol, toPlace } from "@/lib/places";

const err = (error: string, status = 400) => NextResponse.json({ error }, { status });

export async function POST(req: Request, ctx: { params: Promise<{ id: string }> }) {
  if (!(await isAuthed())) return err("Not logged in. Refresh and sign in again.", 401);
  try {
    const _id = oid((await ctx.params).id);
    const col = await placesCol();
    const doc = _id && (await col.findOne({ _id }));
    if (!_id || !doc) return err("Restaurant not found.", 404);
    const parsed = parsePlace(await req.formData(), 1);
    if ("error" in parsed) return err(parsed.error);
    const { data } = parsed;
    const place = toPlace(doc);
    if (place.mapsUrl === data.mapsUrl) return err("That is the restaurant itself, not a competitor.", 409);
    if (place.competitors.some((c) => c.mapsUrl === data.mapsUrl || c.name.toLowerCase() === data.name.toLowerCase())) {
      return err("This competitor is already added.", 409);
    }
    const id = randomUUID();
    await col.updateOne({ _id }, { $push: { competitors: { id, ...data } }, $set: { updatedAt: new Date() } } as never);
    return NextResponse.json({ ok: true, id });
  } catch (e) {
    console.error("[competitor add]", e);
    return err(`Failed: ${e instanceof Error ? e.message : "unknown error"}`, 500);
  }
}
