import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Building2, FileCheck2 } from "lucide-react";
import { DealerApplicationForm } from "@/components/dealer-application-form";

export const metadata = {
  title: "Dealership Application | Zelio",
  description: "Apply to become a Zelio E-Mobility dealership partner.",
};

export default function DealerApplicationPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto flex w-full max-w-6xl flex-col px-4 pb-12 sm:px-6 lg:px-8">
        <header className="flex items-center justify-between border-b border-slate-200 py-5 sm:py-6">
          <Link aria-label="Back to sign in" className="w-full max-w-40 sm:max-w-48" href="/">
            <Image
              alt="Zelio — Future is Electric"
              className="h-auto w-full object-contain mix-blend-multiply"
              height={112}
              priority
              src="/zelio-wordmark.jpeg"
              width={450}
            />
          </Link>
          <Link
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-slate-950"
            href="/"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            <span className="hidden sm:inline">Back to sign in</span>
          </Link>
        </header>

        <section className="py-9 sm:py-12">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-slate-700">
                <Building2 aria-hidden="true" className="size-3.5 text-amber-600" />
                Dealer partner program
              </div>
              <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                Dealership application
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600 sm:text-base">
                Share your business, proposed location, and dealership plan with the Zelio team.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 self-start rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-medium text-slate-600 sm:self-auto">
              <FileCheck2 aria-hidden="true" className="size-4 text-slate-500" />
              Application form
            </div>
          </div>
        </section>

        <DealerApplicationForm />

        <footer className="mt-10 flex flex-col gap-2 border-t border-slate-200 pt-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 Zelio E-Mobility Limited</span>
          <span>Private and confidential · For official use</span>
        </footer>
      </div>
    </main>
  );
}
