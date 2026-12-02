"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { Add01Icon, ArrowRight02Icon, Tick02Icon } from "@hugeicons/core-free-icons";
import { wrap } from "@/components/SitePage";

// Facts from the Hireginie Recruiter Academy introduction deck. Confirm the figures before launch.
type Program = {
  id: "beyond-bias" | "accelerator";
  tab: string;
  name: string;
  line: string;
  stats: { v: string; l: string }[];
  who: string[];
  steps: { when: string; t: string; d: string }[];
  extras: { h: string; list: string[] }[];
  cta: string;
};

const PROGRAMS: Program[] = [
  {
    id: "beyond-bias",
    tab: "Beyond Bias",
    name: "Beyond Bias Program",
    line: "Free recruitment training and certification, followed by remote work as a Hireginie Talent Partner.",
    stats: [
      { v: "3 months", l: "Virtual classroom training" },
      { v: "Free", l: "Training and certification" },
      { v: "Work from home", l: "Flexible hours" },
      { v: "60%", l: "Revenue share as Talent Partner" },
    ],
    who: ["Homemakers", "Women returning after a long career break", "Freshers", "Specially abled people"],
    steps: [
      { when: "Months 1 to 3", t: "Virtual classroom training", d: "Comprehensive recruitment training and practice sessions with industry experts." },
      { when: "During training", t: "On the job learning", d: "Remote training on end to end talent acquisition through guided recruitment projects with payouts." },
      { when: "After certification", t: "Elite Talent Partner", d: "Work with us from home on a 60% revenue sharing model, with the recruitment tools provided." },
    ],
    extras: [
      { h: "Earn while you learn", list: ["15% payout on successful closures you collaborate on during training", "30% payout on closures you handle end to end during training"] },
      { h: "How you work", list: ["Fully from home", "Flexible hours that fit around your life", "You bring your skills, we provide training and tools"] },
    ],
    cta: "Apply for Beyond Bias",
  },
  {
    id: "accelerator",
    tab: "Accelerator",
    name: "Accelerator Program",
    line: "A six month remote internship in talent acquisition and HR, with a full time job offer for those who meet the targets.",
    stats: [
      { v: "6 months", l: "Remote internship" },
      { v: "Work from home", l: "Fully remote program" },
      { v: "Mentor", l: "With you throughout" },
      { v: "Full time", l: "Remote job on meeting targets" },
    ],
    who: ["People who want a full time career in talent acquisition", "Those ready to commit six days a week"],
    steps: [
      { when: "Month 1", t: "Virtual classroom training", d: "The skills and knowledge needed for recruitment and HR work, including technical, communication and soft skills." },
      { when: "Months 2 and 3", t: "Practical training and certification", d: "Live recruitment mandates under close mentorship." },
      { when: "Months 4 to 6", t: "Internship", d: "For those who complete certification and meet the billing targets through end to end closures. Otherwise an extension can be requested." },
      { when: "After month 6", t: "Full time remote job", d: "For those who meet the billing targets, with a fixed salary and incentives, subject to statutory deductions." },
    ],
    extras: [
      { h: "Support", list: ["A mentor for the whole program", "Regular performance reviews"] },
      {
        h: "What we expect",
        list: [
          "Full time, six days a week, with Sundays and company holidays off",
          "Daily attendance, with the stipend adjusted to attendance",
          "Our code of conduct. Poor performance or misconduct can end the internship, with 7 days notice for performance",
          "The certificate is given only to those who complete all six months",
        ],
      },
    ],
    cta: "Apply for Accelerator",
  },
];

const QUIZ: { q: string; o: { t: string; id: Program["id"] }[] }[] = [
  { q: "How much time can you give?", o: [{ t: "Flexible hours around my life", id: "beyond-bias" }, { t: "Full time, six days a week", id: "accelerator" }] },
  { q: "What are you looking for?", o: [{ t: "Learn first, then work as a partner", id: "beyond-bias" }, { t: "A full time remote career", id: "accelerator" }] },
];

export default function ProgramTabs() {
  const [which, setWhich] = useState<Program["id"]>("beyond-bias");
  const [ans, setAns] = useState<(Program["id"] | null)[]>([null, null]);

  // links from other pages use #beyond-bias and #accelerator
  useEffect(() => {
    const pick = () => {
      const h = window.location.hash.slice(1);
      if (h === "beyond-bias" || h === "accelerator") setWhich(h);
    };
    pick();
    window.addEventListener("hashchange", pick);
    return () => window.removeEventListener("hashchange", pick);
  }, []);

  const p = PROGRAMS.find((x) => x.id === which)!;

  return (
    <section id="programs-tabs" className="scroll-mt-[90px] bg-white pb-16 pt-12 lg:pb-[72px]">
      <div className={wrap}>
        {/* choose a path */}
        <div role="tablist" aria-label="Choose a program" className="mx-auto grid max-w-[760px] grid-cols-2 gap-1.5 rounded-2xl bg-[#f3eeef] p-1.5">
          {PROGRAMS.map((x) => (
            <button key={x.id} role="tab" aria-selected={x.id === which} onClick={() => setWhich(x.id)} className={`rounded-xl px-4 py-3 text-[16px] font-semibold transition-all lg:text-[17px] ${x.id === which ? "bg-white text-accent shadow-[0_6px_18px_-8px_rgba(120,30,50,0.35)]" : "text-[#6b5b5f] hover:text-dark"}`}>
              {x.tab}
            </button>
          ))}
        </div>

        <div key={p.id} className="mt-10">
          <h2 className="text-center text-[28px] font-semibold leading-[1.3] lg:text-[36px]">{p.name}</h2>
          <p className="mx-auto mt-3 max-w-[720px] text-center text-[17px] leading-[1.6] text-[#5a4a4d] lg:text-[19px]">{p.line}</p>

          {/* key facts strip */}
          <dl className="mx-auto mt-9 grid max-w-[980px] grid-cols-2 divide-[#efe6e8] rounded-2xl border border-[#efe6e8] bg-[#fffafa] lg:grid-cols-4 lg:divide-x">
            {p.stats.map((s) => (
              <div key={s.l} className="px-5 py-5 text-center">
                <dt className="text-[22px] font-semibold text-accent lg:text-[26px]" style={{ fontFamily: "var(--font-domine), Georgia, serif" }}>{s.v}</dt>
                <dd className="mt-1 text-[13px] leading-snug text-[#6b5b5f] lg:text-[14px]">{s.l}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-12">
            {/* left: syllabus */}
            <div>
              <h3 className="text-[22px] font-semibold lg:text-[26px]">Your journey, step by step</h3>
              <ol className="mt-5 space-y-3">
                {p.steps.map((s, i) => (
                  <li key={s.t}>
                    <details name={p.id} open={i === 0} className="group rounded-xl border border-[#efe6e8] bg-white px-5 open:border-[#e8c7cc] open:shadow-[0_12px_34px_rgba(120,30,50,0.08)]">
                      <summary className="flex cursor-pointer list-none items-center gap-4 py-4 [&::-webkit-details-marker]:hidden">
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#fceced] text-[15px] font-bold text-accent">{i + 1}</span>
                        <span className="flex-1">
                          <span className="block text-[12px] font-bold uppercase tracking-wide text-accent">{s.when}</span>
                          <span className="block text-[17px] font-semibold text-dark">{s.t}</span>
                        </span>
                        <span className="shrink-0 text-accent transition-transform duration-300 group-open:rotate-45" aria-hidden><HugeiconsIcon icon={Add01Icon} size={20} /></span>
                      </summary>
                      <p className="pb-5 pl-[52px] text-[15px] leading-[24px] text-[#4a3a3d]">{s.d}</p>
                    </details>
                  </li>
                ))}
              </ol>

              <div className="mt-8 grid gap-5 md:grid-cols-2">
                {p.extras.map((e) => (
                  <div key={e.h} className="rounded-2xl border border-[#efe6e8] bg-white p-6">
                    <h3 className="text-[18px] font-semibold">{e.h}</h3>
                    <ul className="mt-3 space-y-2.5">
                      {e.list.map((t) => (
                        <li key={t} className="flex gap-2.5 text-[15px] leading-[23px] text-[#4a3a3d]">
                          <span className="mt-[3px] shrink-0 text-accent"><HugeiconsIcon icon={Tick02Icon} size={17} strokeWidth={2.4} /></span>
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* right: who + apply, stays in view while reading */}
            <aside className="lg:sticky lg:top-[100px] lg:self-start">
              <div className="rounded-2xl border border-[#efe6e8] bg-white p-6 shadow-[0_24px_50px_-34px_rgba(120,30,50,0.35)]">
                <h3 className="text-[19px] font-semibold">Who can join</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {p.who.map((w) => <li key={w} className="rounded-full bg-[#fceced] px-3.5 py-1.5 text-[14px] font-medium text-accent">{w}</li>)}
                </ul>
                <Link href="/contact?for=job" className="mt-6 flex h-[50px] items-center justify-center gap-2 rounded-xl bg-accent text-[16px] font-bold text-white transition-transform hover:-translate-y-0.5">
                  {p.cta} <HugeiconsIcon icon={ArrowRight02Icon} size={18} aria-hidden />
                </Link>
                <p className="mt-3 text-center text-[13px] text-[#8a7a7e]">A recruiter from our team replies within one working day.</p>
              </div>
            </aside>
          </div>
        </div>

        {/* which one is for me, kept low so the first screen stays on the programs */}
        <div className="mx-auto mt-16 max-w-[760px] rounded-2xl border border-[#efe6e8] bg-[#fffafa] p-6">
          <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-accent">Not sure which one? Two quick questions</p>
          {QUIZ.map((q, qi) => (
            <div key={q.q} className="mt-4">
              <p className="text-[16px] font-semibold text-dark">{q.q}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {q.o.map((o) => (
                  <button key={o.t} onClick={() => setAns((a) => a.map((v, i) => (i === qi ? o.id : v)))} className={`rounded-full border px-4 py-2 text-[14px] font-medium transition-colors ${ans[qi] === o.id ? "border-accent bg-accent text-white" : "border-[#e8c7cc] bg-white text-[#5a4a4d] hover:border-accent"}`}>{o.t}</button>
                ))}
              </div>
            </div>
          ))}
          {ans.every(Boolean) && (
            <div className="mt-5 flex flex-wrap items-center gap-3 rounded-xl bg-white px-4 py-3 ring-1 ring-[#efe6e8]">
              {ans[0] === ans[1] ? (
                <>
                  <p className="text-[15px] text-dark"><b>{PROGRAMS.find((x) => x.id === ans[0])!.tab}</b> looks like your fit.</p>
                  <button onClick={() => { setWhich(ans[0]!); document.getElementById("programs-tabs")?.scrollIntoView({ behavior: "smooth" }); }} className="rounded-lg bg-accent px-4 py-2 text-[14px] font-bold text-white">Show me</button>
                </>
              ) : (
                <p className="text-[15px] text-dark">Either could work for you. Compare both above, or talk to us and we will help you choose.</p>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
