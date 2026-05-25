import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, Pencil, Plus, Trash2, X } from "lucide-react";
import { deleteContentAction, saveContentAction } from "@/app/dashboard/actions";
import { dashboardSections, getDashboardSection, submissionSections, type DashboardSection, type FieldConfig } from "@/lib/dashboard-config";
import { getRow, getRows, getSingletonRow, getSubmissionRows, type DashboardRow } from "@/lib/dashboard-data";

function stringify(value: unknown) {
  if (value === null || value === undefined) return "";
  if (typeof value === "boolean") return value ? "true" : "false";
  return String(value);
}

function Field({ field, row }: { field: FieldConfig; row?: DashboardRow }) {
  const value = row?.[field.name];
  const base =
    "w-full rounded-md border border-slate-300 bg-white px-3 text-sm outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100";

  if (field.type === "textarea") {
    return (
      <label className="grid gap-2 text-sm font-medium text-slate-700 md:col-span-2">
        {field.label}
        <textarea className={`${base} min-h-28 py-2`} name={field.name} defaultValue={stringify(value)} />
      </label>
    );
  }

  if (field.type === "checkbox") {
    return (
      <label className="flex h-11 items-center gap-2 text-sm font-medium text-slate-700">
        <input
          className="h-4 w-4 rounded border-slate-300 text-emerald-700 focus:ring-emerald-600"
          name={field.name}
          type="checkbox"
          defaultChecked={value === undefined ? true : Boolean(value)}
        />
        {field.label}
      </label>
    );
  }

  return (
    <label className="grid gap-2 text-sm font-medium text-slate-700">
      {field.label}
      <input
        className={`${base} h-10`}
        name={field.name}
        type={field.type}
        defaultValue={stringify(value)}
      />
    </label>
  );
}

function ContentForm({ section, row }: { section: DashboardSection; row?: DashboardRow }) {
  const action = saveContentAction.bind(null, section.key, row?.id ? Number(row.id) : null);

  return (
    <form action={action} className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="font-semibold text-slate-950">{row?.id ? "Edit record" : "Add record"}</h2>
        {!section.singleton && row?.id ? (
          <Link className="inline-flex h-9 items-center gap-2 rounded-md border border-slate-300 px-3 text-sm font-medium text-slate-700 hover:bg-slate-50" href={`/dashboard/${section.key}`}>
            <Plus size={16} />
            New
          </Link>
        ) : null}
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {section.fields.map((field) => (
          <Field field={field} key={field.name} row={row} />
        ))}
      </div>
      <div className="mt-5 flex justify-end">
        <button className="inline-flex h-10 items-center gap-2 rounded-md bg-emerald-700 px-4 text-sm font-semibold text-white hover:bg-emerald-800" type="submit">
          <Check size={16} />
          Save
        </button>
      </div>
    </form>
  );
}

function ContentTable({ section, rows }: { section: DashboardSection; rows: DashboardRow[] }) {
  const columns = section.fields.filter((field) => field.type !== "textarea").slice(0, 4);

  return (
    <section className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3">ID</th>
              {columns.map((field) => (
                <th className="px-4 py-3" key={field.name}>
                  {field.label}
                </th>
              ))}
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((row) => (
              <tr key={row.id}>
                <td className="px-4 py-3 font-medium text-slate-700">{row.id}</td>
                {columns.map((field) => (
                  <td className="max-w-64 truncate px-4 py-3 text-slate-600" key={field.name}>
                    {stringify(row[field.name])}
                  </td>
                ))}
                <td className="px-4 py-3">
                  {row.published ? (
                    <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2 py-1 text-xs font-medium text-emerald-700">
                      <Check size={13} />
                      Published
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600">
                      <X size={13} />
                      Draft
                    </span>
                  )}
                </td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-2">
                    <Link className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-300 text-slate-700 hover:bg-slate-50" href={`/dashboard/${section.key}?edit=${row.id}`} title="Edit">
                      <Pencil size={15} />
                    </Link>
                    <form action={deleteContentAction.bind(null, section.key, row.id)}>
                      <button className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-red-200 text-red-700 hover:bg-red-50" title="Delete" type="submit">
                        <Trash2 size={15} />
                      </button>
                    </form>
                  </div>
                </td>
              </tr>
            ))}
            {!rows.length ? (
              <tr>
                <td className="px-4 py-6 text-center text-slate-500" colSpan={columns.length + 3}>
                  No records yet.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function SubmissionTable({ title, rows }: { title: string; rows: DashboardRow[] }) {
  const columns = rows[0] ? Object.keys(rows[0]).filter((key) => key !== "updatedAt") : ["id", "createdAt"];

  return (
    <div className="grid gap-4">
      <section>
        <h1 className="text-2xl font-semibold text-slate-950">{title}</h1>
        <p className="mt-1 text-sm text-slate-600">Read-only submissions received from public API routes.</p>
      </section>
      <section className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                {columns.map((column) => (
                  <th className="px-4 py-3" key={column}>
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((row) => (
                <tr key={row.id}>
                  {columns.map((column) => (
                    <td className="max-w-72 truncate px-4 py-3 text-slate-600" key={column}>
                      {stringify(row[column])}
                    </td>
                  ))}
                </tr>
              ))}
              {!rows.length ? (
                <tr>
                  <td className="px-4 py-6 text-center text-slate-500" colSpan={columns.length}>
                    No submissions yet.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default async function DashboardSectionPage({
  params,
  searchParams
}: {
  params: Promise<{ section: string }>;
  searchParams: Promise<{ edit?: string }>;
}) {
  const { section: sectionKey } = await params;
  const submission = submissionSections.find((item) => item.key === sectionKey);

  if (submission) {
    const rows = await getSubmissionRows(sectionKey);
    return <SubmissionTable rows={rows} title={submission.title} />;
  }

  const section = getDashboardSection(sectionKey);
  if (!section) notFound();

  const { edit } = await searchParams;
  const rows = await getRows(section);
  const editId = edit ? Number(edit) : null;
  const editing = editId ? await getRow(section, editId) : section.singleton ? await getSingletonRow(section) : undefined;

  return (
    <div className="grid gap-5">
      <section className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-semibold text-slate-950">{section.title}</h1>
          <p className="mt-1 text-sm text-slate-600">{section.description}</p>
        </div>
        {!section.singleton ? (
          <Link className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-3 text-sm font-medium text-slate-700 hover:bg-slate-50" href={`/dashboard/${section.key}`}>
            <Plus size={16} />
            New record
          </Link>
        ) : null}
      </section>

      <ContentForm row={editing} section={section} />
      <ContentTable rows={rows} section={section} />
    </div>
  );
}
