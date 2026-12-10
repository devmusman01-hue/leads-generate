import { redirect } from "next/navigation";

// Secondary jobs was replaced by Google Maps searches.
export default function AddSecondaryJobPage() {
  redirect("/maps");
}
