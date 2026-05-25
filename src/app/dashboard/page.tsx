import Link from "next/link";
import { ArrowRight, Inbox, Rows3 } from "lucide-react";
import { overviewCounts } from "@/lib/dashboard-data";

export default async function DashboardPage() {
  const { contentCounts, submissions } = await overviewCounts();

  return (
    <div className="grid gap-6">
      <section>
        <h1 className="text-2xl font-semibold text-slate-950">Dashboard</h1>
        <p className="mt-1 text-sm text-slate-600">Manage content returned by the Strapi-compatible public API.</p>
      </section>

      <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {submissions.map((item) => (
          <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm" key={item.title}>
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-600">{item.title}</p>
              <Inbox size={18} className="text-emerald-700" />
            </div>
            <p className="mt-3 text-3xl font-semibold text-slate-950">{item.count}</p>
          </div>
        ))}
      </section>

      <section className="rounded-lg border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 px-4 py-3">
          <h2 className="font-semibold text-slate-950">Content</h2>
        </div>
        <div className="divide-y divide-slate-100">
          {contentCounts.map((item) => (
            <Link
              className="flex items-center justify-between px-4 py-3 text-sm hover:bg-slate-50"
              href={`/dashboard/${item.key}`}
              key={item.key}
            >
              <span className="inline-flex items-center gap-2 font-medium text-slate-800">
                <Rows3 size={16} className="text-slate-500" />
                {item.title}
              </span>
              <span className="inline-flex items-center gap-3 text-slate-500">
                {item.count} records
                <ArrowRight size={15} />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
