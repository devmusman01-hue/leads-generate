"use server";

import { revalidatePath } from "next/cache";
import { isAuthed } from "@/lib/auth";
import { oid } from "@/lib/jobs";
import { leadsCol } from "@/lib/leads";
import { LEAD_STATUSES, type LeadStatus } from "@/lib/lead-meta";

async function ctx(formData: FormData) {
  if (!(await isAuthed())) throw new Error("Unauthorized");
  const _id = oid(String(formData.get("id")));
  if (!_id) throw new Error("Bad id");
  return { _id, col: await leadsCol() };
}

export async function setLeadStatus(formData: FormData) {
  const { _id, col } = await ctx(formData);
  const status = String(formData.get("status")) as LeadStatus;
  if (!LEAD_STATUSES.includes(status)) return;
  await col.updateOne({ _id }, { $set: { status, updatedAt: new Date() } });
  revalidatePath("/", "layout");
}

export async function deleteLead(formData: FormData) {
  const { _id, col } = await ctx(formData);
  await col.deleteOne({ _id });
  revalidatePath("/", "layout");
}

export async function deleteCompetitor(formData: FormData) {
  const { _id, col } = await ctx(formData);
  await col.updateOne({ _id }, { $pull: { competitors: { id: String(formData.get("cid")) } }, $set: { updatedAt: new Date() } } as never);
  revalidatePath("/", "layout");
}
