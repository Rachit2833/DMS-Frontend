import Image from "next/image";
import Link from "next/link";
import { DealerApplicationForm } from "@/components/dealer-application-form";

export const metadata = {
  title: "Become a Zelio Dealer Partner",
  description: "Start a Zelio E-Mobility dealership partner application.",
};

export default function DealerApplicationPage() {
  return (
    <main className="min-h-screen bg-[#f7f7f5]">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 sm:px-6 lg:px-10">
        <header className="flex items-center justify-between border-b border-slate-200 py-4 sm:py-5">
          <Link aria-label="Zelio dealer partner application home" href="/dealer-application">
            <Image
              alt="Zelio — Future is Electric"
              className="h-auto w-36 object-contain mix-blend-multiply sm:w-44"
              height={112}
              priority
              src="/zelio-wordmark.jpeg"
              width={450}
            />
          </Link>
          <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500 sm:text-xs">
            Dealer partner program
          </span>
        </header>

        <section className="flex flex-1 flex-col justify-center py-7 sm:py-10">
          <DealerApplicationForm />
        </section>

        <footer className="flex flex-col gap-2 border-t border-slate-200 py-4 text-[11px] leading-5 text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 Zelio E-Mobility Limited</span>
          <span>Dealer partner application · Private and confidential</span>
        </footer>
      </div>
    </main>
  );
}
