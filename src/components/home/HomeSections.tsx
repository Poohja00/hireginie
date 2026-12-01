"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Domine } from "next/font/google";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight02Icon, Linkedin01Icon } from "@hugeicons/core-free-icons";

const domine = Domine({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });
const hd = { fontFamily: domine.style.fontFamily };

// Desktop (lg and up) sizes come from the .hm-* rules in globals.css (measured from the 1086px design).
// The Tailwind classes here are the phone and tablet layout.
const RED = "#b93743";
const TITLE = "hm-h2 text-center text-[clamp(26px,3vw,36px)] font-semibold text-[#14070a]";
const SUB = "hm-sub mt-3 text-center text-[16px] text-[#5a4a4d]";
const CARD = "rounded-2xl bg-white shadow-[0_10px_40px_rgba(120,30,50,0.09)] ring-1 ring-black/[0.04]";
const WRAP = "hm-wrap mx-auto max-w-[88rem] px-6 lg:px-0";

const SERVICES = [
  { t: "Executive|Search", d: "Confidential CXO and leadership hiring for critical roles" },
  { t: "Talent|Acquisition", d: "Permanent hiring for IT and non-IT roles at every experience level" },
  { t: "Recruiter on|Demand (RPO)", d: "Dedicated recruiters for your hiring plan, without fixed costs" },
  { t: "Employer of|Record", d: "Hire and pay people in India without setting up a local company" },
  { t: "POSH|Compliance", d: "Building compliant, safe, and inclusive workplaces" },
];

const PROGRAMS = [
  {
    tag: "Beyond Bias",
    t: "Beyond Bias Program",
    d: "3 months of free recruitment training and certification, then remote work as a Hireginie Talent Partner.",
  },
  {
    tag: "Accelerator",
    t: "Accelerator Program",
    d: "Remote training and a paid internship in talent acquisition, with a full-time remote job offer on meeting targets.",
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
    <section className="hm-sec hm-how bg-white pb-12 pt-12">
      <div className={WRAP}>
        <h2 style={hd} className={TITLE}>Recruitment Services for IT and Non-IT Roles</h2>
        <p className={SUB}>Executive search, permanent hiring, recruiters on demand and employer of record, handled by one team.</p>
        <div className="hm-svc-row mt-12 grid gap-5 sm:grid-cols-2">
          {SERVICES.map((s, i) => (
            <motion.div key={s.t} {...rise(i)} className="hm-svc-item">
              <Link href="/services" className={`hm-svc group flex h-full min-h-[190px] flex-col justify-between p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_44px_rgba(179,32,63,0.18)] ${CARD}`}>
                <div className="flex items-start justify-between gap-3">
                  <h3 style={hd} className="text-[18px] font-semibold leading-snug text-[#14070a]">{s.t.split("|").map((l, k) => (k ? <span key={l}><br />{l}</span> : l))}</h3>
                  <span style={{ color: RED }} className="shrink-0 transition-transform duration-300 group-hover:translate-x-1" aria-hidden><HugeiconsIcon icon={ArrowRight02Icon} size={20} /></span>
                </div>
                <p className="mt-8 text-[14px] leading-relaxed text-[#5a4a4d]">{s.d}</p>
              </Link>
            </motion.div>
          ))}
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
                {/* TODO-CLEANUP: gray placeholder on purpose, swap for the program illustration */}
                <div className="hm-prog-img hidden w-[38%] bg-[#e4e4e7] sm:block" aria-hidden />
                <div className="hm-prog-txt flex flex-1 flex-col justify-center p-7">
                  <h3 style={hd} className="text-[24px] font-medium text-[#14070a]">{p.tag}</h3>
                  <span className="hm-prog-rule mt-2 block h-[3px] w-[66px]" style={{ background: RED }} />
                  <p className="hm-prog-t mt-5 text-[16px] font-bold text-[#14070a]">{p.t}</p>
                  <p className="hm-prog-d mt-3 text-[14px] leading-relaxed text-[#333]">{p.d}</p>
                  <Link href="/programs" style={{ color: RED }} className="hm-prog-a mt-6 inline-flex items-center gap-1.5 text-[14px] font-medium transition-all hover:gap-3">
                    Learn More <HugeiconsIcon icon={ArrowRight02Icon} size={18} aria-hidden />
                  </Link>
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
              {/* TODO-CLEANUP: placeholder avatar from the design, swap for each person's photo */}
              <Image src="/avatars/placeholder.png" alt={q.n} width={240} height={240} unoptimized className="hm-av h-[84px] w-[84px] shrink-0 rounded-full object-cover" />
              <div className="hm-q-name mt-4 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <b className="block truncate text-[15px] font-bold text-[#14070a]">{q.n}</b>
                  <p className="hm-q-role mt-0.5 text-[12px] text-[#222]">{q.r}</p>
                </div>
                <span className="grid h-[24px] w-[24px] shrink-0 place-items-center text-[#14070a]" aria-hidden><HugeiconsIcon icon={Linkedin01Icon} size="100%" /></span>
              </div>
              <p className="hm-q-text mt-5 text-[15px] leading-relaxed text-[#3d2a2e]">{q.q}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
