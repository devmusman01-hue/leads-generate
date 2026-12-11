"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { isAuthed } from "@/lib/auth";
import { destroyImages } from "@/lib/cloudinary";
import { oid } from "@/lib/jobs";
import { placesCol, toPlace } from "@/lib/places";

async function load(formData: FormData) {
  if (!(await isAuthed())) throw new Error("Unauthorized");
  const _id = oid(String(formData.get("id")));
  if (!_id) throw new Error("Bad id");
  const col = await placesCol();
  const doc = await col.findOne({ _id });
  return { _id, col, place: doc ? toPlace(doc) : null };
}

export async function markCompleted(formData: FormData) {
  const { _id, col, place } = await load(formData);
  if (place) await col.updateOne({ _id }, { $set: { status: "applied", completedAt: new Date(), updatedAt: new Date() } });
  revalidatePath("/", "layout");
  redirect("/maps?tab=applied");
}

export async function deletePlace(formData: FormData) {
  const { _id, col, place } = await load(formData);
  if (place) {
    await destroyImages([...place.images, ...place.competitors.flatMap((c) => c.images)].map((i) => i.publicId));
    await col.deleteOne({ _id });
  }
  revalidatePath("/", "layout");
  redirect("/maps");
}

export async function deleteCompetitor(formData: FormData) {
  const { _id, col, place } = await load(formData);
  const cid = String(formData.get("cid"));
  const comp = place?.competitors.find((c) => c.id === cid);
  if (comp) {
    await destroyImages(comp.images.map((i) => i.publicId));
    await col.updateOne({ _id }, { $pull: { competitors: { id: cid } }, $set: { updatedAt: new Date() } } as never);
  }
  revalidatePath("/", "layout");
  redirect(`/maps/${String(_id)}`);
}
