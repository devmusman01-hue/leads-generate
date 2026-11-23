"use server";

import { revalidatePath } from "next/cache";
import { isAuthed } from "@/lib/auth";
import { oid } from "@/lib/jobs";
import { inboxCol } from "@/lib/inbox";
import { filesCol } from "@/lib/job-files";

async function ctx(formData: FormData) {
  if (!(await isAuthed())) throw new Error("Unauthorized");
  const _id = oid(String(formData.get("id")));
  if (!_id) throw new Error("Bad id");
  return { _id, col: await inboxCol() };
}
const done = () => revalidatePath("/", "layout");

export async function skipItem(formData: FormData) {
  const { _id, col } = await ctx(formData);
  await col.updateOne(
    { _id, status: "new" },
    { $set: { status: "skipped", reason: String(formData.get("reason") ?? "").trim(), updatedAt: new Date() } },
  );
  done();
}

export async function reopenItem(formData: FormData) {
  const { _id, col } = await ctx(formData);
  await col.updateOne({ _id, status: "skipped" }, { $set: { status: "new", reason: "", updatedAt: new Date() } });
  done();
}

export async function deleteItem(formData: FormData) {
  const { _id, col } = await ctx(formData);
  const item = await col.findOne({ _id });
  // Converted items share their images with the job, so only delete files for unconverted ones.
  if (item && item.status !== "converted") await (await filesCol()).deleteMany({ jobId: String(_id) });
  await col.deleteOne({ _id });
  done();
}
