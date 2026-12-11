import { NextResponse } from "next/server";
import { isAuthed } from "@/lib/auth";
import { parsePlace, placesCol } from "@/lib/places";

const err = (error: string, status = 400) => NextResponse.json({ error }, { status });

export async function POST(req: Request) {
  if (!(await isAuthed())) return err("Not logged in. Refresh and sign in again.", 401);
  try {
    const parsed = parsePlace(await req.formData(), 2);
    if ("error" in parsed) return err(parsed.error);
    const col = await placesCol();
    if (await col.findOne({ mapsUrl: parsed.data.mapsUrl })) return err("This restaurant is already in the list.", 409);
    const now = new Date();
    const res = await col.insertOne({ ...parsed.data, status: "added", competitors: [], createdAt: now, updatedAt: now });
    return NextResponse.json({ ok: true, id: String(res.insertedId) });
  } catch (e) {
    console.error("[place add]", e);
    return err(`Failed: ${e instanceof Error ? e.message : "unknown error"}`, 500);
  }
}
