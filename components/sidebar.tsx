"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CopyPlus, Crosshair, FilePlus2, Layers, LifeBuoy, MessagesSquare, FileUser, LayoutDashboard, LogOut, Mail, Menu, Radar, UserRound, X } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/jobs", label: "Received with email", icon: Mail },
  { href: "/secondary", label: "Secondary jobs", icon: Layers },
  { href: "/secondary/add", label: "Add secondary job", icon: CopyPlus },
  { href: "/inbox", label: "WhatsApp inbox", icon: MessagesSquare },
  { href: "/add-job", label: "Add job", icon: FilePlus2 },
  { href: "/focus", label: "Focus keywords", icon: Crosshair },
  { href: "/profile", label: "Profile", icon: UserRound },
  { href: "/template", label: "Upload a template", icon: FileUser },
  { href: "/help", label: "Help", icon: LifeBuoy },
];

function Logo() {
  return (
    <div className="flex items-center gap-3">
      <div className="float-icon flex h-10 w-10 items-center justify-center bg-accent/20 text-accent">
        <Radar size={20} />
      </div>
      <div>
        <p className="text-sm font-semibold leading-none">Leads Gen</p>
        <p className="mt-1 text-[11px] text-muted">Agent control room</p>
      </div>
    </div>
  );
}

export function Sidebar({ logout }: { logout: () => Promise<void> }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  // Highlight only the most specific match (so /secondary/add does not also light up /secondary)
  const activeHref = NAV.filter((n) => pathname === n.href || pathname.startsWith(n.href + "/")).sort((a, b) => b.href.length - a.href.length)[0]?.href;

  return (
    <>
      {/* Mobile top bar */}
      <div className="glass sticky top-0 z-30 flex items-center justify-between border-x-0 border-t-0 px-4 py-3 md:hidden">
        <Logo />
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button onClick={() => setOpen(true)} aria-label="Open menu" className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-white/10 bg-white/5">
            <Menu size={18} />
          </button>
        </div>
      </div>
      {open && <div className="fixed inset-0 z-40 bg-black/70 md:hidden" onClick={() => setOpen(false)} />}

      <aside
        className={cn(
          "glass fixed inset-y-0 left-0 z-50 flex h-dvh w-72 flex-col overflow-hidden border-y-0 border-l-0 p-4 transition-transform max-md:bg-background! md:sticky md:top-0 md:z-auto md:w-72 md:shrink-0 md:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="mb-5 flex shrink-0 items-start justify-between">
          <Logo />
          <button onClick={() => setOpen(false)} aria-label="Close menu" className="cursor-pointer p-1 text-muted md:hidden">
            <X size={18} />
          </button>
        </div>
        <nav className="flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto pr-1">
          {NAV.map(({ href, label, icon: Icon }, i) => {
            const active = href === activeHref;
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className={cn(
                  "flex shrink-0 items-center gap-3 rounded-xl border border-transparent px-2.5 py-1.5 text-sm text-muted transition-colors hover:bg-white/5 hover:text-foreground",
                  active && "border-white/10 bg-white/[0.07] text-foreground",
                )}
              >
                <span
                  className={cn("float-icon flex h-8 w-8 shrink-0 items-center justify-center bg-white/5", active && "bg-accent/25 text-accent")}
                  style={{ animationDelay: `${i * 0.6}s` }}
                >
                  <Icon size={16} />
                </span>
                {label}
              </Link>
            );
          })}
        </nav>
        <div className="mt-2 shrink-0 space-y-0.5 border-t border-white/10 pt-2">
        <ThemeToggle withLabel />
        <form action={logout}>
          <button className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-muted hover:bg-white/5 hover:text-foreground">
            <LogOut size={16} /> Sign out
          </button>
        </form>
        </div>
      </aside>
    </>
  );
}
