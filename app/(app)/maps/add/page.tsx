import { MapPinPlus } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { PlaceForm } from "@/components/place-form";

export default function AddPlacePage() {
  return (
    <>
      <PageHeader icon={MapPinPlus} help="addPlace" title="Add restaurant" subtitle="A restaurant found on Google Maps that has no website." />
      <PlaceForm endpoint="/api/places" kind="restaurant" />
    </>
  );
}
