import { NextResponse } from "next/server";
import { isAuthed } from "@/lib/auth";
import { signUpload } from "@/lib/cloudinary";

export async function POST() {
  if (!(await isAuthed())) return NextResponse.json({ error: "Not logged in." }, { status: 401 });
  try {
    return NextResponse.json(signUpload());
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : "Cloudinary error" }, { status: 500 });
  }
}
