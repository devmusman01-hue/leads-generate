"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { useFormStatus } from "react-dom";
import { AlertTriangle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

type Props = React.ComponentProps<typeof Button> & { pendingText?: string; confirmMessage?: string };

// With confirmMessage, the portal's own popup asks first (never the browser's "localhost says" dialog).
export function SubmitButton({ children, pendingText, disabled, confirmMessage, onClick, ...props }: Props) {
  const { pending } = useFormStatus();
  const [open, setOpen] = React.useState(false);
  const submitter = React.useRef<HTMLButtonElement | null>(null);
  const destructive = props.variant === "destructive";

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function confirm() {
    setOpen(false);
    const btn = submitter.current;
    btn?.form?.requestSubmit(btn);
  }

  return (
    <>
      <Button
        disabled={pending || disabled}
        onClick={(e) => {
          if (confirmMessage) {
            e.preventDefault();
            submitter.current = e.currentTarget;
            setOpen(true);
            return;
          }
          onClick?.(e);
        }}
        {...props}
      >
        {pending && <Loader2 size={14} className="animate-spin" />}
        {pending && pendingText ? pendingText : children}
      </Button>

      {open &&
        createPortal(
          <div className="fixed inset-0 z-[80] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="confirm-title">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setOpen(false)} />
            <div className="relative w-full max-w-sm rounded-2xl border border-white/10 bg-background p-6 shadow-2xl">
              <div className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${destructive ? "bg-red-500/15 text-red-400" : "bg-accent/20 text-accent"}`}>
                <AlertTriangle size={20} />
              </div>
              <h2 id="confirm-title" className="text-base font-semibold">Are you sure?</h2>
              <p className="mt-1.5 text-sm text-muted">{confirmMessage}</p>
              <div className="mt-6 flex justify-end gap-2">
                <Button type="button" variant="outline" size="sm" autoFocus onClick={() => setOpen(false)}>Cancel</Button>
                <Button type="button" variant={destructive ? "destructive" : "default"} size="sm" onClick={confirm}>
                  {destructive ? "Yes, delete" : "Yes, continue"}
                </Button>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
