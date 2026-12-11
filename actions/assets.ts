"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { isAuthed } from "@/lib/auth";
import { destroyImage } from "@/lib/cloudinary";
import { placesCol } from "@/lib/places";

export async function deleteAsset(formData: FormData) {
  if (!(await isAuthed())) throw new Error("Unauthorized");
  const publicId = String(formData.get("publicId") ?? "");
  if (!publicId) return;
  let ok = false;
  try {
    ok = await destroyImage(publicId);
  } catch {
    ok = false;
  }
  if (!ok) redirect("/assets?error=delete");

  // Remove any reference so no restaurant or competitor is left with a broken image.
  const col = await placesCol();
  await col.updateMany({ "images.publicId": publicId }, { $pull: { images: { publicId } } } as never);
  await col.updateMany({ "competitors.images.publicId": publicId }, { $pull: { "competitors.$[].images": { publicId } } } as never);
  revalidatePath("/", "layout");
}
