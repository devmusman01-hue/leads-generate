import { NextResponse } from "next/server";
import { isAuthed } from "@/lib/auth";
import { inboxCol } from "@/lib/inbox";
import { MAX_TOTAL, pickFiles, storeFiles, text, totalSize } from "@/lib/job-files";

const err = (error: string, status = 400) => NextResponse.json({ error }, { status });

export async function POST(req: Request) {
  if (!(await isAuthed())) return err("Not logged in. Refresh and sign in again.", 401);
  try {
    const fd = await req.formData();
    const channel = text(fd, "channel");
    const body = text(fd, "text");
    const files = pickFiles(fd, "files");
    if (!body && !files.length) return err("Paste the post text or add an image.");
    if (totalSize(files) > MAX_TOTAL) return err("Images are too large (max 4 MB in total).");

    // Without images, several posts can be pasted at once, separated by a line of ---
    const parts = files.length ? [body] : body.split(/^\s*-{3,}\s*$/m).map((x) => x.trim()).filter(Boolean);
    const col = await inboxCol();
    const now = new Date();
    let count = 0;
    for (const part of parts) {
      const res = await col.insertOne({ channel, text: part, files: [], status: "new", jobId: "", reason: "", createdAt: now, updatedAt: now });
      count++;
      if (files.length) {
        const stored = await storeFiles(String(res.insertedId), "attachment", files);
        await col.updateOne({ _id: res.insertedId }, { $set: { files: stored } });
      }
    }
    return NextResponse.json({ ok: true, count });
  } catch (e) {
    console.error("[inbox add]", e);
    return err(`Failed: ${e instanceof Error ? e.message : "unknown error"}`, 500);
  }
}
