import { NextResponse } from "next/server";
import { isAuthed } from "@/lib/auth";
import { destroyImages } from "@/lib/cloudinary";

// Used when an image is removed from a form before the record is saved.
export async function POST(req: Request) {
  if (!(await isAuthed())) return NextResponse.json({ error: "Not logged in." }, { status: 401 });
  const { publicId } = (await req.json().catch(() => ({}))) as { publicId?: string };
  if (publicId) await destroyImages([publicId]);
  return NextResponse.json({ ok: true });
}
