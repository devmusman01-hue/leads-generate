import { Suspense } from "react";
import { MapPinPlus } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { LeadForm } from "@/components/lead-form";
import { leadsCol } from "@/lib/leads";

async function Form() {
  const col = await leadsCol();
  const [categories, platforms] = await Promise.all([col.distinct("category"), col.distinct("platform")]);
  return <LeadForm categories={(categories as string[]).filter(Boolean)} platforms={(platforms as string[]).filter(Boolean)} />;
}

export default function AddLeadPage() {
  return (
    <>
      <PageHeader
        icon={MapPinPlus}
        help="addLead"
        title="Add a business"
        subtitle="A business found on Google Maps that has no website."
      />
      <Suspense fallback={<p className="text-sm text-muted">Loading…</p>}>
        <Form />
      </Suspense>
    </>
  );
}
