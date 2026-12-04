import { Suspense } from "react";
import Link from "next/link";
import { Layers, Plus } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { AutoRefresh } from "@/components/auto-refresh";
import { JobsBoard, type SP } from "@/components/jobs-board";

export default function SecondaryJobsPage({ searchParams }: { searchParams: Promise<SP> }) {
  return (
    <>
      <PageHeader
        icon={Layers}
        help="secondary"
        title="Secondary jobs"
        subtitle="A second job board with its own platforms. Same stages and steps as Received with email."
        actions={<Link href="/secondary/add"><Button size="sm"><Plus size={14} /> Add secondary job</Button></Link>}
      />
      <AutoRefresh />
      <Suspense fallback={<p className="text-sm text-muted">Loading jobs…</p>}>
        <JobsBoard searchParams={searchParams} board="secondary" />
      </Suspense>
    </>
  );
}
