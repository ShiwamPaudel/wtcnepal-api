import { redirect } from "next/navigation";
import { LoginForm } from "@/components/login-form";
import { currentAdmin } from "@/lib/auth";

export default async function LoginPage() {
  const admin = await currentAdmin();
  if (admin) redirect("/dashboard");

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-10">
      <section className="w-full max-w-sm rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">WTC Nepal CMS</p>
          <h1 className="mt-2 text-2xl font-semibold text-slate-950">Dashboard login</h1>
        </div>
        <LoginForm />
      </section>
    </main>
  );
}
