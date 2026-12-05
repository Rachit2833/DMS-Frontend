import Image from "next/image";
import { useState } from "react";
import {
  ArrowRight,
  Check,
  FileCheck2,
  MapPinned,
  Search,
  UserRound,
  WalletCards,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const welcomeChecklist = [
  { icon: UserRound, label: "Applicant and business details" },
  { icon: MapPinned, label: "Showroom and workshop information" },
  { icon: WalletCards, label: "Investment plan and supporting documents" },
];

function ElectricScooterIllustration() {
  return (
    <svg
      aria-label="Illustration of a Zelio electric scooter"
      className="h-auto w-full max-w-[34rem]"
      role="img"
      viewBox="0 0 560 360"
    >
      <ellipse cx="282" cy="300" fill="#202124" opacity=".14" rx="214" ry="18" />
      <path
        d="M72 300h420"
        fill="none"
        stroke="#202124"
        strokeLinecap="round"
        strokeOpacity=".22"
        strokeWidth="2"
      />
      <circle cx="172" cy="257" r="51" fill="#202124" />
      <circle cx="172" cy="257" r="29" fill="#f4c400" />
      <circle cx="172" cy="257" r="9" fill="#202124" />
      <circle cx="405" cy="257" r="51" fill="#202124" />
      <circle cx="405" cy="257" r="29" fill="#f4c400" />
      <circle cx="405" cy="257" r="9" fill="#202124" />
      <path
        d="M150 244c2-44 12-85 46-105 21-12 59-16 93-8 22 5 33 20 34 45l2 44-45 24-124 0Z"
        fill="#202124"
      />
      <path
        d="M171 226c4-38 13-61 37-74 21-11 48-13 72-8 13 3 21 13 23 28l4 34-35 20H171Z"
        fill="#f4c400"
      />
      <path d="M189 132c6-20 19-30 42-32l52 4c13 1 20 6 25 15l-13 12-106 1Z" fill="#202124" />
      <path d="m316 169 37 72 22 8-30-88-29 8Z" fill="#202124" />
      <path
        d="m333 162 29-17 26 5"
        fill="none"
        stroke="#202124"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="11"
      />
      <path d="m375 150 16-18" fill="none" stroke="#202124" strokeLinecap="round" strokeWidth="8" />
      <path d="M292 230h69c14 0 23 10 26 23H274" fill="#202124" />
      <path
        d="m149 238 23 19m230-4-34 1"
        fill="none"
        stroke="#202124"
        strokeLinecap="round"
        strokeWidth="7"
      />
      <path d="m287 202 19 1" fill="none" stroke="#fff" strokeLinecap="round" strokeWidth="6" />
      <path
        d="M258 290h79"
        fill="none"
        stroke="#202124"
        strokeLinecap="round"
        strokeOpacity=".4"
        strokeWidth="4"
      />
      <path
        d="M86 102h42m-21-21v42"
        stroke="#202124"
        strokeLinecap="round"
        strokeOpacity=".14"
        strokeWidth="3"
      />
      <circle cx="460" cy="104" r="20" fill="#f4c400" opacity=".7" />
      <circle cx="460" cy="104" r="8" fill="#202124" />
    </svg>
  );
}

export function WelcomeScreen({ onStart }) {
  const [showStatusNotice, setShowStatusNotice] = useState(false);

  return (
    <section className="application-welcome-screen overflow-hidden border border-slate-200 bg-white shadow-sm">
      <div className="grid lg:grid-cols-[minmax(0,1.05fr)_minmax(22rem,0.95fr)]">
        <div className="application-welcome-copy flex flex-col justify-center px-6 py-8 sm:px-10 sm:py-11 lg:px-12 lg:py-14">
          <Image
            alt="Zelio — Future is Electric"
            className="mb-9 h-auto w-40 object-contain object-left mix-blend-multiply sm:w-48"
            height={112}
            priority
            src="/zelio-wordmark.jpeg"
            width={450}
          />
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
            Dealer partner program
          </p>
          <h1 className="mt-3 max-w-xl text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-[2.7rem]">
            Become a Zelio Dealer Partner
          </h1>
          <p className="mt-5 max-w-xl text-base font-medium leading-7 text-slate-700">
            Hi, future dealer. Thanks for coming here. Let’s make your dream of becoming a
            registered Zelio partner a reality.
          </p>
          <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600">
            We’ll start steady: tell us about your proposed business, then move through the
            location, investment plan, and supporting documents one step at a time.
          </p>

          <ul className="mt-7 grid gap-3 sm:grid-cols-1">
            {welcomeChecklist.map(({ icon: Icon, label }, index) => (
              <li className="flex items-center gap-3 text-sm text-slate-700" key={label}>
                <span className="flex size-8 shrink-0 items-center justify-center border border-amber-200 bg-amber-50">
                  <Icon aria-hidden="true" className="size-4 text-slate-800" />
                </span>
                <span>
                  <span className="mr-2 text-xs font-bold tabular-nums text-amber-700">
                    0{index + 1}
                  </span>
                  {label}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button
              className="h-12 w-full justify-between rounded-lg bg-[#f4c400] px-5 font-semibold text-slate-950 hover:bg-[#e8ba00] sm:w-fit sm:min-w-56"
              onClick={onStart}
              type="button"
            >
              Start application
              <ArrowRight aria-hidden="true" />
            </Button>
            <Button
              className="h-12 w-full rounded-lg border-slate-300 bg-white px-4 text-slate-700 hover:bg-slate-50 sm:w-fit"
              onClick={() => setShowStatusNotice((visible) => !visible)}
              type="button"
              variant="outline"
            >
              <Search aria-hidden="true" />
              Check status
            </Button>
          </div>
          {showStatusNotice ? (
            <p
              aria-live="polite"
              className="mt-3 max-w-xl border-l-2 border-amber-400 bg-amber-50 px-3 py-2 text-xs leading-5 text-slate-600"
            >
              Application status lookup is not connected yet.
            </p>
          ) : null}
          <p className="mt-4 text-xs leading-5 text-slate-500">
            Keep your business, site, financial, Aadhaar, PAN, GST, and layout details nearby.
          </p>
        </div>

        <div className="application-scooter-panel relative flex min-h-64 items-center justify-center overflow-hidden bg-[#f4c400] px-5 py-8 sm:min-h-80 lg:min-h-full lg:px-8">
          <div aria-hidden="true" className="application-road-grid absolute inset-0" />
          <div className="absolute left-5 top-5 border border-slate-950/15 bg-white/70 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-700 sm:left-8 sm:top-8">
            Future is electric
          </div>
          <div className="relative z-10 w-full">
            <ElectricScooterIllustration />
          </div>
          <div
            aria-hidden="true"
            className="absolute bottom-5 right-5 size-12 border border-slate-950/15 sm:bottom-8 sm:right-8"
          />
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 px-6 py-4 text-xs text-slate-500 sm:px-10 lg:px-12">
        <span>11 steps · Applicant details to declaration</span>
        <span>Your draft will be kept in this browser</span>
      </div>
    </section>
  );
}

export function TransitionScreen({ message }) {
  return (
    <section
      aria-live="polite"
      className="application-transition-screen relative flex min-h-[27rem] flex-col items-center justify-center overflow-hidden bg-[#171819] px-6 py-12 text-center text-white sm:min-h-[34rem]"
      role="status"
    >
      <div aria-hidden="true" className="application-transition-scene absolute inset-0">
        <span className="application-transition-orbit absolute left-1/2 top-1/2 block size-56 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#f4c400]/25 sm:size-80" />
        <span className="application-transition-orbit application-transition-orbit-delayed absolute left-1/2 top-1/2 block size-72 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10 sm:size-[27rem]" />
        <span className="application-transition-light absolute left-1/2 top-1/2 block h-px w-[120vw] -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-transparent via-[#f4c400] to-transparent" />
      </div>
      <div className="relative z-10 flex size-16 items-center justify-center border border-amber-300/50 bg-[#f4c400] text-slate-950 shadow-[0_0_70px_rgba(244,196,0,0.3)]">
        <span className="application-transition-mark text-2xl font-black tracking-tighter">Z</span>
      </div>
      <p className="relative z-10 mt-7 text-xs font-bold uppercase tracking-[0.18em] text-white/60">
        Dealer application
      </p>
      <h2 className="relative z-10 mt-2 max-w-xl text-2xl font-semibold tracking-tight text-white sm:text-3xl">
        {message}
      </h2>
      <p className="relative z-10 mt-3 text-sm text-white/60">Just a moment</p>
      <div
        aria-hidden="true"
        className="application-transition-track relative z-10 mt-8 h-1 w-40 overflow-hidden bg-white/15"
      >
        <span className="application-transition-progress block h-full bg-[#f4c400]" />
      </div>
    </section>
  );
}

export function CompletionScreen({ onReview }) {
  return (
    <section className="application-completion-screen flex min-h-[28rem] flex-col items-center justify-center border border-slate-200 bg-white px-6 py-12 text-center shadow-sm sm:min-h-[32rem]">
      <Image
        alt="Zelio — Future is Electric"
        className="mb-9 h-auto w-40 object-contain mix-blend-multiply sm:w-48"
        height={112}
        src="/zelio-wordmark.jpeg"
        width={450}
      />
      <span className="application-success-badge flex size-20 items-center justify-center border border-amber-300 bg-amber-50 text-slate-950">
        <Check aria-hidden="true" className="application-success-check size-9" strokeWidth={2.5} />
      </span>
      <p className="mt-7 text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
        Dealer partner application
      </p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
        Your application details are complete
      </h1>
      <p className="mt-4 max-w-xl text-sm leading-6 text-slate-600 sm:text-base">
        Thank you for taking the time to prepare your Zelio dealership application. You can review
        your declaration before finishing this preview.
      </p>
      <p className="mt-4 max-w-xl border-l-2 border-amber-400 bg-amber-50/70 px-4 py-3 text-left text-xs leading-5 text-slate-600">
        Your draft is saved in this browser. It has not been submitted to Zelio.
      </p>
      <Button
        className="mt-7 h-11 rounded-lg bg-slate-950 px-5 text-white hover:bg-slate-800"
        onClick={onReview}
        type="button"
      >
        <FileCheck2 aria-hidden="true" />
        Review declaration
      </Button>
    </section>
  );
}
