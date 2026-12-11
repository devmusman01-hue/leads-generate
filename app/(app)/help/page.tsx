import { Download, LifeBuoy } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CopyButton } from "@/components/copy-button";
import { HELP, type HelpKey } from "@/lib/page-help";
import { STATUS_META, STATUSES } from "@/lib/status";
import { AGENT_GUIDE } from "@/lib/agent-guide";

const ORDER: HelpKey[] = ["dashboard", "inbox", "jobs", "addJob", "maps", "addPlace", "place", "addCompetitor", "competitor", "assets", "focus", "profile", "template"];

const STATUS_LINES: Record<(typeof STATUSES)[number], string> = {
  added: "The job is saved; nothing is prepared yet, so the agent saves the CV and prepares the application.",
  waiting_for_approval: "The application is prepared; waiting for you to check it and click Approve (or Send back).",
  approved: "You said yes; the agent can now apply and must report how it went, with proof.",
  applied: "The agent applied and left a report (method, confirmation, screenshots); nothing more to do.",
};

const FLOW = [
  "Posts arrive in the WhatsApp inbox, or the agent finds jobs and uses Add job.",
  "The agent checks the Focus keywords and converts or adds only the relevant ones, at stage Added.",
  "For each job the agent saves a customised CV, prepares the application, and submits it for approval.",
  "You review everything (CV, answers, form fields, files, links) and click Approve, or Send back with a reason.",
  "The agent downloads the saved CV, applies, and reports the method, confirmation and screenshots.",
  "The job is Applied. Its CV and report stay on the card for you to cross-check and for interview prep.",
];

export default function HelpPage() {
  return (
    <>
      <PageHeader
        icon={LifeBuoy}
        help="help"
        title="Help & agent instructions"
        subtitle="How the portal works, what each page is for, and the rules your agent follows."
      />

      <div className="grid items-start gap-5 xl:grid-cols-2">
        <Card>
          <p className="mb-4 text-sm font-semibold">How it all fits together</p>
          <ol className="space-y-3 text-sm">
            {FLOW.map((f, i) => (
              <li key={i} className="flex gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent/20 text-xs font-semibold text-accent">{i + 1}</span>
                <span className="text-muted">{f}</span>
              </li>
            ))}
          </ol>
        </Card>

        <Card>
          <p className="mb-4 text-sm font-semibold">What each status means</p>
          <ul className="space-y-3 text-sm">
            {STATUSES.map((s) => (
              <li key={s} className="flex flex-col gap-1">
                <span className={`w-fit rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${STATUS_META[s].cls}`}>{STATUS_META[s].label}</span>
                <span className="text-muted">{STATUS_LINES[s]}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <Card className="mt-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-sm font-semibold">Instruction file for the agent</p>
            <p className="mt-1 text-xs text-muted">The complete step-by-step guide (AGENT_INSTRUCTIONS.md). Give it to your agent as its instructions.</p>
          </div>
          <div className="flex gap-2">
            <CopyButton text={AGENT_GUIDE} label="Copy instructions" />
            <a href="/api/guide"><Button size="sm" type="button"><Download size={14} /> Download .md</Button></a>
          </div>
        </div>
        <details className="mt-4 rounded-xl border border-white/10 p-4">
          <summary className="cursor-pointer text-xs font-medium">Preview</summary>
          <pre className="mt-3 max-h-96 overflow-auto whitespace-pre-wrap text-xs text-muted">{AGENT_GUIDE}</pre>
        </details>
      </Card>

      <p className="mb-3 mt-8 text-sm font-semibold">Page-by-page guide</p>
      <div className="grid items-start gap-5 lg:grid-cols-2 2xl:grid-cols-3">
        {ORDER.map((k) => {
          const h = HELP[k];
          return (
            <Card key={k} className="space-y-4">
              <div>
                <p className="font-semibold">{h.title}</p>
                <p className="mt-1 text-sm text-muted">{h.about}</p>
              </div>
              {h.sections.map((s) => (
                <div key={s.heading}>
                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-accent">{s.heading}</p>
                  <ul className="space-y-1.5 text-xs text-muted">
                    {s.items.map((it) => (
                      <li key={it} className="flex gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </Card>
          );
        })}
      </div>
    </>
  );
}
