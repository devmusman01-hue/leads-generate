import { NextResponse } from "next/server";
import { isAuthed } from "@/lib/auth";
import { leadsCol, parseLead } from "@/lib/leads";

const err = (error: string, status = 400) => NextResponse.json({ error }, { status });

export async function POST(req: Request) {
  if (!(await isAuthed())) return err("Not logged in. Refresh and sign in again.", 401);
  try {
    const parsed = parseLead(await req.formData());
    if ("error" in parsed) return err(parsed.error);
    const { data } = parsed;
    const col = await leadsCol();
    const or: Record<string, string>[] = [{ mapsUrl: data.mapsUrl }];
    if (data.dupeKey) or.push({ dupeKey: data.dupeKey });
    if (await col.findOne({ $or: or })) return err("This business is already in the list.", 409);
    const now = new Date();
    await col.insertOne({ ...data, status: "new", createdAt: now, updatedAt: now });
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("[lead add]", e);
    return err(`Failed: ${e instanceof Error ? e.message : "unknown error"}`, 500);
  }
}
