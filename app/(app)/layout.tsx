import { Suspense } from "react";
import { Sidebar } from "@/components/sidebar";
import { logout } from "@/actions/auth";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      {/* The sidebar reads the current URL (usePathname), which must stream in behind Suspense on dynamic routes like /maps/[id]. */}
      <Suspense fallback={<div className="glass hidden h-screen w-72 shrink-0 border-y-0 border-l-0 md:block" />}>
        <Sidebar logout={logout} />
      </Suspense>
      <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-10">{children}</main>
    </div>
  );
}
