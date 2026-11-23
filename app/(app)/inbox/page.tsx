import { Suspense } from "react";
import Link from "next/link";
import { MessagesSquare, RotateCcw, Trash2 } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { SubmitButton } from "@/components/submit-button";
import { AutoRefresh } from "@/components/auto-refresh";
import { AddInboxForm, ConvertForm } from "@/components/inbox-forms";
import { deleteItem, reopenItem, skipItem } from "@/actions/inbox";
import { firstUrl, inboxCol, matches, toItem } from "@/lib/inbox";
import { getFocus } from "@/lib/focus";
import { cn, timeAgo } from "@/lib/utils";

const TABS = [
  { key: "new", label: "New" },
  { key: "converted", label: "Converted" },
  { key: "skipped", label: "Skipped" },
] as const;

const TONE = {
  new: "border-sky-400/30 bg-sky-400/10 text-sky-300",
  converted: "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
  skipped: "border-white/15 text-muted",
};

async function Inbox({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const sp = await searchParams;
  const status = TABS.some((t) => t.key === sp.status) ? sp.status! : "new";
  const col = await inboxCol();
  const [docs, counts, focus, channels] = await Promise.all([
    col.find({ status }).sort({ createdAt: -1 }).limit(100).toArray(),
    col.aggregate([{ $group: { _id: "$status", n: { $sum: 1 } } }]).toArray(),
    getFocus(),
    col.distinct("channel"),
  ]);
  const items = docs.map(toItem);
  const count = (k: string) => counts.find((c) => c._id === k)?.n ?? 0;

  return (
    <div className="grid items-start gap-6 xl:grid-cols-[380px_1fr]">
      <Card className="xl:sticky xl:top-6">
        <p className="mb-1 text-sm font-semibold">Add a WhatsApp post</p>
        <p className="mb-5 text-xs text-muted">Paste the text and/or add the image. The agent will check it and turn it into a job.</p>
        <AddInboxForm channels={(channels as string[]).filter(Boolean)} />
      </Card>

      <div className="space-y-5">
        <div className="flex flex-wrap gap-2">
          {TABS.map((t) => (
            <Link
              key={t.key}
              href={`/inbox?status=${t.key}`}
              className={cn("rounded-full border border-white/10 px-3.5 py-1.5 text-xs transition-colors hover:bg-white/10", status === t.key && "border-accent/60 bg-accent/20 text-foreground")}
            >
              {t.label} ({count(t.key)})
            </Link>
          ))}
        </div>

        {items.length === 0 && <Card className="text-sm text-muted">Nothing here.</Card>}

        <div className="grid items-start gap-4 2xl:grid-cols-2">
          {items.map((it) => {
            const good = matches(it.text, focus.include);
            const bad = matches(it.text, focus.exclude);
            return (
              <Card key={it.id} className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs text-muted">
                    <MessagesSquare size={14} /> {it.channel || "WhatsApp"} · {timeAgo(it.createdAt)}
                  </div>
                  <Badge className={TONE[it.status]}>{it.status === "new" ? "New" : it.status === "converted" ? "Converted" : "Skipped"}</Badge>
                </div>

                {it.text && <p className="max-h-56 overflow-auto whitespace-pre-wrap break-words text-sm">{it.text}</p>}

                {it.files.length > 0 && (
                  <div className="grid grid-cols-2 gap-2">
                    {it.files.map((f) =>
                      f.contentType.startsWith("image/") ? (
                        <a key={f.id} href={`/api/job-files/${f.id}`} target="_blank">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={`/api/job-files/${f.id}`} alt={f.name} className="max-h-56 w-full rounded-lg border border-white/10 object-cover object-top" />
                        </a>
                      ) : (
                        <a key={f.id} href={`/api/job-files/${f.id}`} target="_blank" className="text-xs text-accent hover:underline">{f.name}</a>
                      ),
                    )}
                  </div>
                )}

                {(good.length > 0 || bad.length > 0) && (
                  <div className="flex flex-wrap gap-1.5">
                    {good.map((w) => <Badge key={w} className="border-emerald-400/30 bg-emerald-400/10 text-emerald-300">matches: {w}</Badge>)}
                    {bad.map((w) => <Badge key={w} className="border-red-400/30 bg-red-400/10 text-red-300">excluded: {w}</Badge>)}
                  </div>
                )}

                {it.status === "new" && (
                  <>
                    <details className="rounded-xl border border-white/10 p-4 text-sm">
                      <summary className="cursor-pointer text-xs font-medium">Convert to job</summary>
                      <ConvertForm itemId={it.id} initialUrl={firstUrl(it.text)} initialDescription={it.text} />
                    </details>
                    <form action={skipItem} className="flex flex-col gap-2 sm:flex-row">
                      <input type="hidden" name="id" value={it.id} />
                      <Input name="reason" placeholder="Not relevant because… (optional)" />
                      <SubmitButton variant="outline" size="sm" pendingText="Skipping…" className="sm:shrink-0">Skip</SubmitButton>
                    </form>
                  </>
                )}

                {it.status === "converted" && (
                  <Link href="/jobs" className="text-xs text-accent hover:underline">Converted to a job → open Received with email</Link>
                )}

                {it.status === "skipped" && (
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs text-muted">{it.reason ? `Skipped: ${it.reason}` : "Skipped"}</p>
                    <form action={reopenItem}>
                      <input type="hidden" name="id" value={it.id} />
                      <SubmitButton variant="ghost" size="sm"><RotateCcw size={14} /> Reopen</SubmitButton>
                    </form>
                  </div>
                )}

                <form action={deleteItem} className="flex justify-end">
                  <input type="hidden" name="id" value={it.id} />
                  <SubmitButton variant="destructive" size="sm"><Trash2 size={14} /> Delete</SubmitButton>
                </form>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function InboxPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  return (
    <>
      <PageHeader
        icon={MessagesSquare}
        help="inbox"
        title="WhatsApp inbox"
        subtitle="Raw job posts from WhatsApp channels. The agent checks each one and turns it into a proper job."
      />
      <AutoRefresh />
      <Suspense fallback={<p className="text-sm text-muted">Loading inbox…</p>}>
        <Inbox searchParams={searchParams} />
      </Suspense>
    </>
  );
}
