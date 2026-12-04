import Image from "next/image";
import { ClipboardCheck, Files, UsersRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const workspaceAreas = [
  {
    icon: UsersRound,
    title: "Team administration",
    description: "Manage people and access",
  },
  {
    icon: ClipboardCheck,
    title: "Operational workflows",
    description: "Keep daily work on track",
  },
  {
    icon: Files,
    title: "Company documents",
    description: "Keep shared information organized",
  },
];

function Brand() {
  return (
    <div className="w-full max-w-56">
      <Image
        alt="Zelio — Future is Electric"
        className="h-auto w-full object-contain mix-blend-multiply"
        height={112}
        priority
        src="/zelio-wordmark.jpeg"
        width={450}
      />
    </div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f6f7f9]">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-5 sm:px-8 lg:px-12">
        <header className="flex items-center justify-between py-6 sm:py-8">
          <Brand />
          <span className="rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-600">
            Internal operations
          </span>
        </header>

        <div className="grid flex-1 items-center gap-12 py-8 lg:grid-cols-[minmax(0,1fr)_minmax(360px,440px)] lg:gap-20 lg:py-12">
          <section className="mx-auto w-full max-w-xl lg:mx-0">
            <div className="mb-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
              <span className="size-2 rounded-full bg-[#f5c400]" />
              Zelio operations
            </div>
            <h1 className="max-w-xl text-4xl font-bold leading-tight tracking-tight text-slate-950 sm:text-5xl">
              The work behind the work, in one place.
            </h1>
            <p className="mt-5 max-w-lg text-base leading-7 text-slate-600">
              Sign in to access your team’s internal tools, operational workflows, and shared
              company information.
            </p>

            <ul className="mt-9 grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
              {workspaceAreas.map(({ icon: Icon, title, description }) => (
                <li
                  className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-white/80 p-3.5"
                  key={title}
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-slate-800">
                    <Icon aria-hidden="true" className="size-5" strokeWidth={1.8} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-slate-800">{title}</span>
                    <span className="mt-0.5 block text-xs text-slate-500">{description}</span>
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <Card className="mx-auto w-full max-w-[27.5rem] gap-0 rounded-2xl border border-slate-200 bg-white py-0 shadow-[0_18px_55px_-32px_rgba(15,23,42,0.28)] lg:mx-0">
            <CardHeader className="gap-2 px-6 pb-5 pt-7 sm:px-8 sm:pt-8">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                Employee access
              </p>
              <CardTitle className="text-2xl font-bold tracking-tight text-slate-950">
                Sign in to your workspace
              </CardTitle>
              <CardDescription className="text-sm leading-6 text-slate-600">
                Use the account provided by your administrator.
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-5 px-6 pb-6 sm:px-8">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700" htmlFor="email">
                  Username
                </label>
                <input
                  autoComplete="username"
                  className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-400 focus:border-slate-700 focus:ring-4 focus:ring-slate-100"
                  id="email"
                  name="email"
                  placeholder="Enter Username"
                  type="text"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700" htmlFor="password">
                  Password
                </label>
                <input
                  autoComplete="current-password"
                  className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-400 focus:border-slate-700 focus:ring-4 focus:ring-slate-100"
                  id="password"
                  name="password"
                  placeholder="Enter your password"
                  type="password"
                />
              </div>

              <Button
                className="h-11 w-full rounded-lg bg-[#f5c400] font-semibold text-slate-950 hover:bg-[#e7b800]"
                type="button"
              >
                Sign in
              </Button>
            </CardContent>

            <CardFooter className="items-start gap-3 border-t border-slate-100 bg-slate-50/80 px-6 py-4 text-left sm:px-8">
              <UsersRound aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-slate-500" />
              <p className="text-xs leading-5 text-slate-600">
                Account creation and password resets are managed by your company administrator.
                Contact them if you need access.
              </p>
            </CardFooter>
          </Card>
        </div>

        <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 py-5 text-xs text-slate-500">
          <span>© 2026 Zelio. Internal use only.</span>
          <span>Access is managed by your company administrator.</span>
        </footer>
      </div>
    </main>
  );
}
