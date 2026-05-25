import Link from "next/link";
import { Database, ExternalLink, LogOut } from "lucide-react";
import { logoutAction } from "@/app/dashboard/actions";
import { dashboardSections, submissionSections } from "@/lib/dashboard-config";
import { requireAdmin } from "@/lib/auth";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const admin = await requireAdmin();

  return (
    <div className="min-h-screen bg-slate-100">
      <aside className="fixed inset-y-0 left-0 hidden w-72 overflow-y-auto border-r border-slate-200 bg-white px-4 py-5 lg:block">
        <Link className="mb-6 flex items-center gap-2 text-lg font-semibold text-slate-950" href="/dashboard">
          <Database size={20} className="text-emerald-700" />
          WTC Nepal CMS
        </Link>
        <nav className="grid gap-1">
          <Link className="rounded-md px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100" href="/dashboard">
            Overview
          </Link>
          {dashboardSections.map((section) => (
            <Link
              className="rounded-md px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
              href={`/dashboard/${section.key}`}
              key={section.key}
            >
              {section.title}
            </Link>
          ))}
          <div className="mt-4 border-t border-slate-200 pt-4" />
          {submissionSections.map((section) => (
            <Link
              className="rounded-md px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
              href={`/dashboard/${section.key}`}
              key={section.key}
            >
              {section.title}
            </Link>
          ))}
        </nav>
      </aside>
      <div className="lg:pl-72">
        <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur lg:px-8">
          <Link className="font-semibold text-slate-950 lg:hidden" href="/dashboard">
            WTC Nepal CMS
          </Link>
          <a
            className="hidden items-center gap-2 text-sm font-medium text-emerald-700 hover:text-emerald-900 lg:inline-flex"
            href="/api"
            target="_blank"
          >
            Public API
            <ExternalLink size={15} />
          </a>
          <div className="flex items-center gap-3">
            <span className="hidden text-sm text-slate-600 sm:inline">{admin.email}</span>
            <form action={logoutAction}>
              <button
                className="inline-flex h-9 items-center gap-2 rounded-md border border-slate-300 bg-white px-3 text-sm font-medium text-slate-700 hover:bg-slate-50"
                type="submit"
              >
                <LogOut size={16} />
                Logout
              </button>
            </form>
          </div>
        </header>
        <main className="px-4 py-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
