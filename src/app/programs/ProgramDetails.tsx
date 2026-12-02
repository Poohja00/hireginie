import Link from "next/link";
import { CARD, wrap } from "@/components/SitePage";

// Facts from the Hireginie Recruiter Academy introduction deck. Confirm the figures before launch.
type Program = {
  id: string;
  name: string;
  line: string;
  who: string[];
  steps: { when: string; t: string; d: string }[];
  extras: { h: string; list: string[] }[];
  cta: string;
};

const PROGRAMS: Program[] = [
  {
    id: "beyond-bias",
    name: "Beyond Bias Program",
    line: "Free recruitment training and certification, followed by remote work as a Hireginie Talent Partner.",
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
    name: "Accelerator Program",
    line: "A six month remote internship in talent acquisition and HR, with a full time job offer for those who meet the targets.",
    who: ["People who want a full time career in talent acquisition", "Those ready to commit six days a week"],
    steps: [
      { when: "Month 1", t: "Virtual classroom training", d: "The skills and knowledge needed for recruitment and HR work, including technical, communication and soft skills." },
      { when: "Months 2 and 3", t: "Practical training and certification", d: "Live recruitment mandates under close mentorship." },
      { when: "Months 4 to 6", t: "Paid internship", d: "For those who complete certification and bill at least Rs. 1 lakh through end to end closures. Otherwise an unpaid extension can be requested." },
      { when: "After month 6", t: "Full time remote job", d: "For those who bill at least Rs. 2 lakhs. Rs. 4 lakhs a year (3 lakhs fixed and 1 lakh incentives), subject to statutory deductions." },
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

export default function ProgramDetails() {
  return (
    <>
      {PROGRAMS.map((p, i) => (
        // scroll-mt keeps the heading clear of the fixed menu when jumping here
        <section key={p.id} id={p.id} className={`scroll-mt-[90px] py-14 lg:py-[72px] ${i % 2 ? "bg-white" : "bg-[#fffafa]"}`}>
          <div className={wrap}>
            <h2 className="text-[28px] font-semibold leading-[1.35] lg:text-[36px]">{p.name}</h2>
            <p className="mt-3 max-w-[760px] text-[17px] leading-[1.6] text-[#333]">{p.line}</p>

            <h3 className="mt-8 text-[20px] font-semibold">Who can join</h3>
            <ul className="mt-3 flex flex-wrap gap-2.5">
              {p.who.map((w) => <li key={w} className="rounded-full bg-[#fceced] px-4 py-2 text-[14px] font-medium text-accent">{w}</li>)}
            </ul>

            <h3 className="mt-10 text-[20px] font-semibold">How it works</h3>
            <ol className={`mt-4 grid gap-5 sm:grid-cols-2 ${p.steps.length > 3 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
              {p.steps.map((s) => (
                <li key={s.t} className={`${CARD} border-t-[3px] border-accent p-6`}>
                  <p className="text-[12px] font-bold uppercase tracking-wide text-accent">{s.when}</p>
                  <h4 className="mt-2 text-[18px] font-semibold leading-snug" style={{ fontFamily: "var(--font-domine), Georgia, serif" }}>{s.t}</h4>
                  <p className="mt-3 text-[15px] leading-[23px] text-[#333]">{s.d}</p>
                </li>
              ))}
            </ol>

            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {p.extras.map((e) => (
                <div key={e.h} className={`${CARD} p-7`}>
                  <h3 className="text-[19px] font-semibold">{e.h}</h3>
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-[15px] leading-[23px] text-[#333]">
                    {e.list.map((t) => <li key={t}>{t}</li>)}
                  </ul>
                </div>
              ))}
            </div>

            <Link href="/contact?for=job" className="mt-8 inline-block rounded-lg bg-accent px-7 py-3 text-[15px] font-bold text-white transition-transform hover:-translate-y-0.5">{p.cta}</Link>
          </div>
        </section>
      ))}
    </>
  );
}
