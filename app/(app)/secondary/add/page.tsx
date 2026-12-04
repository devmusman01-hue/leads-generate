import { Suspense } from "react";
import { CopyPlus } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { jobsCol } from "@/lib/jobs";
import { AddJobForm } from "../../add-job/add-job-form";

async function FormWithPlatforms() {
  const platforms = (await (await jobsCol()).distinct("platform", { board: "secondary" })) as string[];
  return <AddJobForm platforms={platforms} board="secondary" />;
}

export default function AddSecondaryJobPage() {
  return (
    <>
      <PageHeader
        icon={CopyPlus}
        help="addSecondary"
        title="Add secondary job"
        subtitle="The platform name is required here. Everything else is optional."
      />
      <Suspense fallback={<p className="text-sm text-muted">Loading…</p>}>
        <FormWithPlatforms />
      </Suspense>
    </>
  );
}
