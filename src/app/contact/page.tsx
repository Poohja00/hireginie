"use client";

import { useState } from "react";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import SitePage from "@/components/SitePage";
import EnquiryForm from "@/components/EnquiryForm";
import LogoMarquee from "@/components/LogoMarquee";
import { HugeiconsIcon } from "@hugeicons/react";
import { Add01Icon, Call02Icon, Mail02Icon } from "@hugeicons/core-free-icons";

const wrap = "pw";



const FAQS = [
  { h: "How quickly will I hear back?", p: "Every enquiry gets a reply within one working day, from someone on our team and not an automated message." },
  { h: "What kind of roles do you hire for?", p: "IT and non-IT roles at every level, plus leadership and volume hiring. Tell us the role in the form and we will confirm how we can help." },
  { h: "How can you help me hire?", p: "Through Talent Acquisition for permanent roles, Executive Search for leadership, Recruiter on Demand for a dedicated recruiter, and Employer of Record to hire in India without a local company." },
  { h: "Is the information I share confidential?", p: "Yes. We store your details only to respond to you, and we never share a requirement or a CV without your permission." },
  { h: "I am looking for a job. What should I do?", p: "Choose Find a job on the form, add your details and attach your CV. If your profile matches an opening, someone from our team will contact you." },
  { h: "Can I join Hireginie?", p: "Yes. Choose Join Hireginie on the form and tell us the role you want. We also run a Recruiter Academy for people starting a remote career in recruitment." },
];

const COPY = {
  hire: { eyebrow: "Talk to our experts today", a: "Make a hiring wish.", b: "Hireginie does the rest.", sub: "One step away from your perfect hire." },
  job: { eyebrow: "Looking for a change?", a: "Drop your resume.", b: "We find your fit.", sub: "A real recruiter reads every profile and looks for roles that match your skills and goals." },
  join: { eyebrow: "Build a career with us", a: "Life has changed?", b: "Your career can too.", sub: "Work should fit your life, not the other way around. Join our remote team or partner with us as a freelancer." },
};

export default function Contact() {
  const [path, setPath] = useState<"hire" | "job" | "join">("hire");
  const c = COPY[path];
  return (
    <SitePage crumb="Contact">
      <section className="relative bg-white pb-4 pt-10 lg:pt-14">
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-[radial-gradient(55%_60%_at_20%_30%,#fde8eb_0%,rgba(255,255,255,0)_70%)]" />
        <div className={`${wrap} relative z-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-14`}>
          {/* Left: a clear promise, then proof */}
          <Reveal>
            <p className="lg:pt-10 text-[14px] font-semibold uppercase tracking-[0.16em] text-accent">{c.eyebrow}</p>
            <h1 className="mt-3 text-[38px] font-semibold leading-[1.06] tracking-[-0.04em] text-dark lg:text-[52px]">
              {c.a}<br />
              <span className="text-accent">{c.b}</span>
            </h1>
            <p className="mt-4 text-[18px] text-[#5a4a4d] lg:text-[20px]">{c.sub}</p>
            {path === "hire" && (
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[16px] font-semibold text-accent">
                <a href="/services" className="underline underline-offset-4">Explore our services</a>
                <Link href="/#industries" className="underline underline-offset-4">Industries we serve</Link>
              </div>
            )}
            {path === "join" && (
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[16px] font-semibold text-accent">
                <a href="/programs#beyond-bias" className="underline underline-offset-4">Explore Beyond Bias</a>
                <a href="/programs#accelerator" className="underline underline-offset-4">Explore Accelerator</a>
                <a href="/contact?for=join&role=Freelance%20recruiter" className="underline underline-offset-4">Partner with us as a freelancer</a>
              </div>
            )}

            {/* Public numbers copied by hand on 2 Dec 2026. Update when they change. */}
            <div className="mt-8 flex flex-wrap gap-2 xl:flex-nowrap">
              {[
                { n: "LinkedIn", v: "281k", l: "Followers", href: "https://www.linkedin.com/company/hireginie-pvt-ltd/", star: "" },
                { n: "AmbitionBox", v: "4.8 / 5", l: "", href: "https://www.ambitionbox.com/overview/hireginie-talent-cloud-overview", star: "text-[#f08a24]" },
                { n: "Glassdoor", v: "4.9 / 5", l: "", href: "https://www.glassdoor.co.in/Overview/Working-at-Hireginie-Talent-Cloud-EI_IE8635305.11,33.htm", star: "text-[#0caa41]" },
              ].map((r) => (
                <a key={r.n} href={r.href} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-x-2 whitespace-nowrap rounded-full bg-[#f7f3f4] px-3.5 py-2.5 text-center text-[13px] font-medium leading-tight text-[#5a4a4d] transition-colors hover:bg-[#f2e9eb]">
                  <b className="flex items-center gap-1.5 text-[14px] font-bold text-dark">
                    
                    {/* eslint-disable-next-line @next/next/no-img-element */ <img src={`/logo/brands/${r.n.toLowerCase()}.png`} alt="" width={18} height={18} className="h-[18px] w-[18px]" />}
                    {r.n}
                  </b>
                  <span><b className="text-[15px] font-bold text-dark">{r.v}</b> {r.l}</span>
                </a>
              ))}
            </div>

            <div className="mt-7">
              <p className="text-[14px] font-semibold uppercase tracking-[0.16em] text-[#8a7a7e]">Or reach us directly</p>
              <div className="mt-3 flex flex-wrap gap-2.5 text-[15px] font-semibold text-dark">
                <a href="tel:+919415088702" className="flex items-center gap-2 rounded-full border border-[#efe6e8] px-4 py-2 hover:border-[#e8c7cc]"><span className="text-accent"><HugeiconsIcon icon={Call02Icon} size={20} /></span>+91 9415088702</a>
                <a href="mailto:contactus@hireginie.com" className="flex items-center gap-2 rounded-full border border-[#efe6e8] px-4 py-2 hover:border-[#e8c7cc]"><span className="text-accent"><HugeiconsIcon icon={Mail02Icon} size={20} /></span>contactus@hireginie.com</a>
              </div>
            </div>
          </Reveal>

          {/* Right: the form */}
          <Reveal delay={0.1}>
            <EnquiryForm onPath={setPath} />
          </Reveal>
        </div>
      </section>

      {/* Trusted by */}
      <section className="bg-white pb-4 pt-10">
        <p className="text-center text-[15px] font-medium text-[#8a7a7e]">Trusted by growing businesses across India</p>
        <div className="mt-4"><LogoMarquee /></div>
      </section>

      {/* FAQ */}
      <section className="bg-white pb-20 pt-12">
        <div className={wrap}>
          <h2 className="text-center text-[28px] font-semibold tracking-[-0.03em] text-dark lg:text-[34px]">Frequently asked questions</h2>
          <div className="mx-auto mt-8 max-w-[820px] space-y-3">
            {FAQS.map((f) => (
              <details key={f.h} name="faq" className="group rounded-xl border border-[#efe6e8] bg-white px-6 open:border-[#e8c7cc] open:shadow-[0_12px_34px_rgba(120,30,50,0.08)]">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-[16px] font-semibold text-dark [&::-webkit-details-marker]:hidden">
                  {f.h}
                  <span className="shrink-0 text-accent transition-transform duration-300 group-open:rotate-45" aria-hidden><HugeiconsIcon icon={Add01Icon} size={20} /></span>
                </summary>
                <p className="pb-5 text-[15px] leading-relaxed text-[#4a3a3d]">{f.p}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </SitePage>
  );
}
