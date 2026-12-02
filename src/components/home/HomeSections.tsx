"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Domine } from "next/font/google";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight02Icon, Briefcase01Icon, Linkedin01Icon, Rocket01Icon, Shield01Icon, Target02Icon, Tick02Icon, UserCheck01Icon, UserGroupIcon, WorkflowSquare01Icon } from "@hugeicons/core-free-icons";
import CountUp from "@/components/CountUp";

const domine = Domine({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });
const hd = { fontFamily: domine.style.fontFamily };

// Desktop (lg and up) sizes come from the .hm-* rules in globals.css (measured from the 1086px design).
// The Tailwind classes here are the phone and tablet layout.
const RED = "#b93743";
const TITLE = "hm-h2 text-center text-[clamp(26px,3vw,36px)] font-semibold text-[#3b252a]";
const SUB = "hm-sub mt-3 text-center text-[16px] text-[#5a4a4d]";
const CARD = "rounded-2xl bg-white shadow-[0_10px_40px_rgba(120,30,50,0.09)] ring-1 ring-black/[0.04]";
const WRAP = "hm-wrap mx-auto max-w-[88rem] px-6 lg:px-0";

const SERVICES = [
  { t: "Executive Search", d: "Confidential CXO and leadership hiring for critical roles.", i: Target02Icon },
  { t: "Talent Acquisition", d: "Permanent hiring for IT and non-IT roles at every level.", i: UserGroupIcon },
  { t: "Recruiter on Demand", d: "Dedicated recruiters for your hiring plan, without fixed costs.", i: WorkflowSquare01Icon },
  { t: "Employer of Record", d: "Hire and pay people in India without a local company.", i: Briefcase01Icon },
  { t: "Reference Check", d: "Honest, confidential feedback before key hires.", i: UserCheck01Icon },
  { t: "POSH Compliance", d: "Building compliant, safe and inclusive workplaces.", i: Shield01Icon },
];

const STEPS = [
  { t: "Brief", d: "We sit with you to understand the role, your team and what a great hire looks like." },
  { t: "Search", d: "We put recruiters who know your industry best on the role. They search wide and screen closely." },
  { t: "Shortlist", d: "We pick only the best few profiles for you to evaluate, so you never have to go through many that do not fit." },
  { t: "Join", d: "We stay in touch with you and the candidate until joining day, and make sure every step goes smoothly." },
];

const PROOF = [
  { n: "80%", t: "Clients who hire again", d: "Most of our clients come back to us for their next hire." },
  { n: "48 hrs", t: "To first shortlist", d: "Screened profiles quickly, without compromising on fit." },
  { n: "1 day", t: "To reply", d: "Every enquiry gets a response within one working day." },
];

const PROGRAMS = [
  {
    id: "beyond-bias",
    tag: "Beyond Bias",
    t: "Beyond Bias Program",
    d: "3 months of free recruitment training and certification, then remote work as a Hireginie Talent Partner.",
    i: UserGroupIcon,
  },
  {
    id: "accelerator",
    tag: "Accelerator",
    t: "Accelerator Program",
    d: "Remote training and a paid internship in talent acquisition, with a full-time remote job offer on meeting targets.",
    i: Rocket01Icon,
  },
];

const QUOTES = [
  { n: "Pawan Kumar", r: "HR Manager- Deconstruct", q: "Recruitment drained my bandwidth until Hireginie stepped in. They felt like part of our team and helped us with our best hires, who are now our backbone." },
  { n: "Dipesh Jain", r: "Vice President TA- Elevation Capital", q: "Hireginie feels more like true partners in the hiring journey than an external agency. They take ownership, hustle with intent, and genuinely care about achieving the right outcomes." },
  { n: "Anurag Dixit", r: "Co Founder & CEO- CompUp", q: "Every hire matters in an early stage startup. Hireginie respected our constraints, guided us with insights, and still delivered talent that exceeded expectations." },
];

const rise = (i: number) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { delay: i * 0.08, duration: 0.55 },
});

export function HomeServices() {
  return (
    <section className="hm-sec bg-white pb-12 pt-12">
      <div className={WRAP}>
        <p className="text-center text-[13px] font-medium uppercase tracking-[0.14em] text-[#b93743]">What we do</p>
        <h2 style={hd} className={`${TITLE} mt-3`}>One team for every kind of hire</h2>
        <p className={SUB}>Pick a service, or tell us the role and we will suggest the right way to hire it.</p>
        <div className="hm-pad mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <motion.div key={s.t} {...rise(i)}>
              <Link href="/services" className="group block h-full rounded-2xl border border-[#efe6e8] bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#e8c7cc] hover:shadow-[0_24px_50px_-30px_rgba(120,30,50,0.35)]">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#fff1f3] text-[#b93743]" aria-hidden><HugeiconsIcon icon={s.i} size={22} /></span>
                <h3 style={hd} className="mt-5 flex items-center justify-between text-[19px] font-semibold tracking-[-0.01em] text-[#3b252a]">
                  {s.t}
                  <HugeiconsIcon icon={ArrowRight02Icon} size={18} className="text-[#b93743] opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100" />
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[#6b5b5f]">{s.d}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Timeline: when it scrolls into view the line fills and each circle completes in turn, like finished tasks.
export function HomeSteps() {
  const ref = useRef<HTMLOListElement>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -120px 0px" });
  const still = useReducedMotion();
  const gap = still ? 0 : 0.9; // seconds between steps
  return (
    <section className="hm-sec bg-white pb-12 pt-12">
      <div className={WRAP}>
        <h2 style={hd} className={TITLE}>How It Works</h2>
        <p className={SUB}>From your first call to their first day, in four steps.</p>
        <ol ref={ref} className="hm-pad relative mx-auto mt-12 grid max-w-[1000px] gap-8 md:grid-cols-4 md:gap-6">
          {/* line behind the circles, grey track with a crimson fill */}
          <span aria-hidden className="absolute bottom-6 left-[27px] top-6 w-0.5 bg-[#efe6e8] md:hidden" />
          <span aria-hidden className="absolute left-[12.5%] right-[12.5%] top-[27px] hidden h-0.5 bg-[#efe6e8] md:block" />
          <motion.span aria-hidden initial={{ scaleY: 0 }} animate={{ scaleY: seen ? 1 : 0 }} transition={{ duration: still ? 0 : gap * 3, ease: "linear" }} className="absolute bottom-6 left-[27px] top-6 w-0.5 origin-top bg-[#b93743] md:hidden" />
          <motion.span aria-hidden initial={{ scaleX: 0 }} animate={{ scaleX: seen ? 1 : 0 }} transition={{ duration: still ? 0 : gap * 3, ease: "linear" }} className="absolute left-[12.5%] right-[12.5%] top-[27px] hidden h-0.5 origin-left bg-[#b93743] md:block" />
          {STEPS.map((s, i) => (
            <li key={s.t} className="relative flex gap-5 md:block md:text-center">
              <motion.span
                initial={{ backgroundColor: "#ffffff", borderColor: "#e7dfe1", color: "#8a7a7e" }}
                animate={seen ? { backgroundColor: "#b93743", borderColor: "#b93743", color: "#ffffff", scale: [1, 1.18, 1] } : {}}
                transition={{ duration: 0.5, delay: i * gap }}
                style={hd}
                className="relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-full border-2 text-[18px] font-semibold md:mx-auto"
              >
                {seen ? <HugeiconsIcon icon={Tick02Icon} size={24} strokeWidth={2.5} /> : i + 1}
              </motion.span>
              <div className="md:mt-5">
                <h3 style={hd} className="text-[19px] font-semibold text-[#3b252a]">{s.t}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[#6b5b5f]">{s.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function HomeWhy() {
  return (
    <section className="hm-sec bg-white pb-12 pt-12">
      <div className={WRAP}>
        <h2 style={hd} className={TITLE}>Why Companies Choose Hireginie</h2>
        <p className={SUB}>Domain recruiters, working remotely across India.</p>
        <div className="hm-pad mt-10">
          <div className="grid overflow-hidden rounded-3xl border border-[#b93743]/10 bg-gradient-to-br from-[#fff2f3] to-[#fde3e6] md:grid-cols-3">
            {PROOF.map((x, i) => (
              <motion.div key={x.t} {...rise(i)} className={`px-8 py-10 text-center ${i ? "border-t border-[#b93743]/15 md:border-l md:border-t-0" : ""}`}>
                <p style={hd} className="text-[42px] font-medium leading-none text-[#b93743]"><CountUp value={x.n} /></p>
                <p className="mt-4 text-[17px] font-bold">{x.t}</p>
                <p className="mx-auto mt-2 max-w-[260px] text-[15px] leading-relaxed text-[#6a5559]">{x.d}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomePrograms() {
  return (
    <section className="hm-sec hm-prog bg-white pb-12 pt-12">
      <div className={WRAP}>
        <h2 style={hd} className={TITLE}>Hireginie Recruiter Academy</h2>
        <p className={SUB}>Remote careers in recruitment for women returning to work, homemakers, freshers and specially abled people.</p>
        <div className="hm-prog-grid mx-auto mt-12 grid max-w-[1100px] gap-6 lg:grid-cols-2">
          {PROGRAMS.map((p, i) => (
            <motion.div key={p.tag} {...rise(i)}>
              <div className={`hm-prog-card flex h-full overflow-hidden ${CARD}`}>
                {/* TODO-CLEANUP: icon panel until there is a real photo for each program */}
                <div className="hm-prog-img hidden w-[38%] place-items-center rounded-xl bg-gradient-to-br from-[#fcd9df] to-[#fdf1f0] text-[#b93743] sm:grid" aria-hidden><HugeiconsIcon icon={p.i} size={56} /></div>
                <div className="hm-prog-txt flex flex-1 flex-col justify-center p-7">
                  <h3 style={hd} className="text-[24px] font-medium text-[#3b252a]">{p.tag}</h3>
                  <span className="hm-prog-rule mt-2 block h-[3px] w-[66px]" style={{ background: RED }} />
                  <p className="hm-prog-t mt-5 text-[16px] font-bold text-[#3b252a]">{p.t}</p>
                  <p className="hm-prog-d mt-3 text-[14px] leading-relaxed text-[#333]">{p.d}</p>
                  {/* plain link so the programs page opens at this section */}
                  <a href={`/programs#${p.id}`} style={{ color: RED }} className="hm-prog-a mt-6 inline-flex items-center gap-1.5 text-[14px] font-medium transition-all hover:gap-3">
                    Learn More <HugeiconsIcon icon={ArrowRight02Icon} size={18} aria-hidden />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}


export function HomeTestimonials() {
  return (
    <section className="hm-sec hm-test bg-white pb-24 pt-12">
      <div className={WRAP}>
        <div className="hm-test-head">
          <h2 style={hd} className={TITLE}>What Our Clients Say</h2>
        </div>
        <p className={SUB}>Hiring leaders on working with Hireginie</p>
        <div className="hm-quotes mt-14 grid gap-10 md:grid-cols-3">
          {QUOTES.map((q, i) => (
            <motion.div key={q.n} {...rise(i)} className="hm-quote">
              {/* initials until there is a photo of each person */}
              <span style={hd} className="hm-av grid h-[84px] w-[84px] shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#fcd9df] to-[#fdecee] text-[26px] font-semibold text-[#b93743]" aria-hidden>{q.n.split(" ").map((w) => w[0]).join("")}</span>
              <div className="hm-q-name mt-4 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <b className="block truncate text-[15px] font-bold text-[#3b252a]">{q.n}</b>
                  <p className="hm-q-role mt-0.5 text-[12px] text-[#222]">{q.r}</p>
                </div>
                <span className="grid h-[24px] w-[24px] shrink-0 place-items-center text-[#3b252a]" aria-hidden><HugeiconsIcon icon={Linkedin01Icon} size="100%" /></span>
              </div>
              <p className="hm-q-text mt-5 text-[15px] leading-relaxed text-[#3d2a2e]">{q.q}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
