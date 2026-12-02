import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight02Icon, Chart02Icon, GraduationCapIcon, Rocket01Icon, UserGroupIcon } from "@hugeicons/core-free-icons";
import SitePage, { CARD, ICON, SUB, TITLE, wrap } from "@/components/SitePage";
import Reveal from "@/components/Reveal";
import JumpToSection from "@/components/JumpToSection";
import ProgramDetails from "./ProgramDetails";

export const metadata = {
  title: "Women Returnship and Recruiter Training Programs | Hireginie",
  description: "Remote recruitment training for women returning to work, homemakers, freshers and specially abled people, with work from home roles after.",
};

const PROGRAMS = [
  { id: "beyond-bias", tag: "Beyond Bias", t: "Beyond Bias Program", d: "3 months of free training and certification, then work from home as a Talent Partner with 60% revenue share.", cta: "Apply for Beyond Bias" },
  { id: "accelerator", tag: "Accelerator", t: "Accelerator Program", d: "Remote training and a paid internship in talent acquisition, with a full-time remote job offer on meeting targets.", cta: "Apply Now" },
];

const DETAILS = [
  { i: UserGroupIcon, t: "Virtual Classroom Training", d: "Learn recruitment tools and methods with industry experts." },
  { i: Rocket01Icon, t: "Live Projects With Payouts", d: "Work on real hiring mandates and earn on every closure." },
  { i: GraduationCapIcon, t: "Mentorship", d: "Guidance from industry leaders throughout the program." },
  { i: Chart02Icon, t: "Work From Home After", d: "Join as a Talent Partner or get placed with our clients." },
];

export default function Programs() {
  return (
    <SitePage
      crumb="Programs"
      title="Remote Recruitment Careers for Women and New Talent"
      intro="Hireginie Recruiter Academy trains people left out of the job market to build careers in recruitment, fully from home."
    >
      <section className="pb-20 pt-16 lg:pb-[64px] lg:pt-[56px]">
        <div className={wrap}>
          <h2 className={TITLE}>Programs At Hireginie</h2>
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:mt-[40px] lg:gap-[85px]">
            {PROGRAMS.map((p, idx) => (
              <Reveal key={p.tag} delay={idx * 0.1}>
                <div className={`${CARD} h-full p-9 transition-transform duration-300 hover:-translate-y-1.5`}>
                  <h3 className="text-[28px] font-medium leading-[36px]">{p.tag}</h3>
                  <span className="mt-[9px] block h-[3px] w-[73px] bg-accent" />
                  <p className="mt-6 text-[18px] font-bold">{p.t}</p>
                  <p className="mt-3 max-w-[460px] text-[15px] leading-[24px] text-[#333]">{p.d}</p>
                  <div className="mt-6 flex flex-wrap items-center gap-6">
                    <a href={`#${p.id}`} className="inline-flex items-center gap-1.5 text-[17px] font-medium text-accent transition-all hover:gap-3">
                      Find out more <HugeiconsIcon icon={ArrowRight02Icon} size={18} aria-hidden />
                    </a>
                    <Link href="/contact?for=job" className="text-[15px] font-medium text-dark underline underline-offset-4 hover:text-accent">{p.cta}</Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <JumpToSection />
      <ProgramDetails />

      <section className="bg-[#fbf9f9] pb-20 pt-14 lg:pb-[72px] lg:pt-[56px]">
        <div className={wrap}>
          <h2 className={TITLE}>What You Get</h2>
          <p className={SUB}>The same care in every program, from sourcing to results.</p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {DETAILS.map((d, idx) => (
              <Reveal key={d.t} delay={idx * 0.08}>
                <div className={`${CARD} h-full px-[27px] pb-8 pt-7`}>
                  <span className={ICON}><HugeiconsIcon icon={d.i} size={32} /></span>
                  <h3 className="mt-6 text-[20px] font-medium leading-[30px]">{d.t}</h3>
                  <p className="mt-3 text-[15px] leading-[23px] text-[#333]">{d.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </SitePage>
  );
}
