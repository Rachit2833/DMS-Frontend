import Image from "next/image";
import { Suspense } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  Activity,
  ClipboardList,
  FileText,
  LayoutDashboard,
  Settings2,
  UsersRound,
} from "lucide-react";
import { logout } from "@/app/actions/auth";
import { Button } from "@/components/ui/button";
import { OperationsDashboard } from "@/components/dashboard/operations-dashboard";
import { getBackendApiUrl } from "@/lib/backend";

async function DashboardContent() {
  const token = (await cookies()).get("dms_access_token")?.value;
  if (!token) redirect("/");

  let response;
  try {
    response = await fetch(getBackendApiUrl() + "/api/v1/users/me", {
      headers: { Authorization: "Bearer " + token },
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

  const navigation = [
    { href: "#overview", label: "Overview", icon: LayoutDashboard },
    { href: "#applications", label: "Dealer applications", icon: ClipboardList },
    { href: "#tasks", label: "My tasks", icon: Activity },
    { href: "#documents", label: "Documents", icon: FileText },
    { href: "#departments", label: "Departments", icon: UsersRound },
  ];

  return (
    <main className="min-h-screen bg-[#f5f6f8] text-slate-900">
      <div className="min-h-screen lg:grid lg:grid-cols-[15rem_minmax(0,1fr)]">
        <aside className="hidden border-r border-slate-200 bg-white lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col">
          <div className="border-b border-slate-200 px-6 py-5">
            <Image
              alt="Zelio — Future is Electric"
              className="h-auto w-40 object-contain object-left mix-blend-multiply"
              height={112}
              priority
              src="/zelio-wordmark.jpeg"
              width={450}
            />
            <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
              Internal operations
            </p>
          </div>

          <div className="px-4 py-5">
            <p className="px-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
              Workspace
            </p>
            <nav aria-label="Main navigation" className="mt-2 space-y-1">
              {navigation.map(({ href, label, icon: Icon }, index) => (
                <a
                  aria-current={index === 0 ? "page" : undefined}
                  className={
                    index === 0
                      ? "flex h-10 items-center gap-3 bg-[#fff7d6] px-3 text-sm font-medium text-slate-950"
                      : "flex h-10 items-center gap-3 px-3 text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-slate-950"
                  }
                  href={href}
                  key={label}
                >
                  <Icon aria-hidden="true" className="size-4" />
                  {label}
                  {label === "My tasks" ? (
                    <span className="ml-auto rounded-full bg-slate-100 px-2 py-0.5 text-[10px] tabular-nums text-slate-600">
                      8
                    </span>
                  ) : null}
                </a>
              ))}
            </nav>
          </div>

          <div className="mt-auto space-y-4 border-t border-slate-200 p-4">
            <div className="bg-slate-50 px-3 py-3">
              <p className="text-xs font-semibold text-slate-800">Dealer onboarding</p>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Review applications across teams.
              </p>
            </div>
            <form action={logout}>
              <Button className="w-full justify-start text-slate-600" type="submit" variant="ghost">
                <Settings2 aria-hidden="true" />
                Sign out
              </Button>
            </form>
          </div>
        </aside>

        <div className="min-w-0">
          <header className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3 sm:px-7 lg:px-9">
            <div className="flex items-center gap-3 lg:hidden">
              <Image
                alt="Zelio"
                className="h-auto w-28 object-contain object-left mix-blend-multiply"
                height={112}
                priority
                src="/zelio-wordmark.jpeg"
                width={450}
              />
            </div>
            <p className="hidden text-sm text-slate-500 lg:block">
              Internal operations <span className="mx-2 text-slate-300">/</span> Overview
            </p>
            <div className="flex items-center gap-3">
              <div className="hidden text-right sm:block">
                <p className="text-sm font-semibold text-slate-800">{user.username}</p>
                <p className="text-[11px] capitalize text-slate-500">{user.userType || "Staff"}</p>
              </div>
              <span
                aria-hidden="true"
                className="flex size-9 items-center justify-center rounded-full bg-slate-900 text-xs font-semibold uppercase text-white"
              >
                {user.username.slice(0, 2)}
              </span>
              <form action={logout} className="lg:hidden">
                <Button className="h-9 px-3" type="submit" variant="outline">
                  Sign out
                </Button>
              </form>
            </div>
          </header>

          <OperationsDashboard username={user.username} userType={user.userType || "Staff"} />
        </div>
      </div>
    </main>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<main className="min-h-screen bg-[#f5f6f8]" />}>
      <DashboardContent />
    </Suspense>
  );
}
