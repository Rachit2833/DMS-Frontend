import { Suspense } from "react";
import Image from "next/image";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { logout } from "@/app/actions/auth";
import { Button } from "@/components/ui/button";
import { getBackendApiUrl } from "@/lib/backend";

async function DashboardContent() {
  const token = (await cookies()).get("dms_access_token")?.value;
  if (!token) redirect("/");

  let response;
  try {
    response = await fetch(`${getBackendApiUrl()}/api/v1/users/me`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
  } catch {
    redirect("/");
  }

  if (!response.ok) redirect("/");

  let result;
  try {
    result = await response.json();
  } catch {
    redirect("/");
  }
  const user = result?.data;
  if (!user?.username) redirect("/");

  return (
    <main className="min-h-screen bg-[#f6f7f9]">
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-5 sm:px-8 lg:px-12">
        <header className="flex items-center justify-between border-b border-slate-200 py-6 sm:py-8">
          <div className="w-full max-w-48">
            <Image
              alt="Zelio — Future is Electric"
              className="h-auto w-full object-contain mix-blend-multiply"
              height={112}
              priority
              src="/zelio-wordmark.jpeg"
              width={450}
            />
          </div>
          <form action={logout}>
            <Button className="rounded-lg" type="submit" variant="outline">
              Sign out
            </Button>
          </form>
        </header>

        <section className="flex flex-1 flex-col justify-center py-12">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-slate-500">
            Zelio operations
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Welcome, {user.username}
          </h1>
          <p className="mt-3 max-w-xl text-base leading-7 text-slate-600">
            You’re signed in to the internal operations workspace.
          </p>
          <div className="mt-8 w-fit rounded-xl border border-slate-200 bg-white px-5 py-4">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
              Access level
            </p>
            <p className="mt-1 text-sm font-semibold capitalize text-slate-900">{user.userType}</p>
          </div>
        </section>
      </div>
    </main>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<main className="min-h-screen bg-[#f6f7f9]" />}>
      <DashboardContent />
    </Suspense>
  );
}
