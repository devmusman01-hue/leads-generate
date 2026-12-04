import { Suspense } from "react";
import Link from "next/link";
import { Mail, Plus } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { AutoRefresh } from "@/components/auto-refresh";
import { JobsBoard, type SP } from "@/components/jobs-board";

export default function JobsPage({ searchParams }: { searchParams: Promise<SP> }) {
  return (
    <>
      <PageHeader
        icon={Mail}
        help="jobs"
        title="Received with email"
        subtitle="Jobs your agent adds and tracks. Approve once an application is prepared."
        actions={<Link href="/add-job"><Button size="sm"><Plus size={14} /> Add job</Button></Link>}
      />
      <AutoRefresh />
      <Suspense fallback={<p className="text-sm text-muted">Loading jobs…</p>}>
        <JobsBoard searchParams={searchParams} board="primary" />
      </Suspense>
    </>
  );
}
