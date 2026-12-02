import { HugeiconsIcon } from "@hugeicons/react";
import { Chart02Icon, GraduationCapIcon, Rocket01Icon, UserGroupIcon } from "@hugeicons/core-free-icons";
import SitePage, { CARD, ICON, SUB, TITLE, wrap } from "@/components/SitePage";
import Reveal from "@/components/Reveal";
import ProgramTabs from "./ProgramTabs";

export const metadata = {
  title: "Women Returnship and Recruiter Training Programs | Hireginie",
  description: "Remote recruitment training for women returning to work, homemakers, freshers and specially abled people, with work from home roles after.",
};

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
      <ProgramTabs />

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
