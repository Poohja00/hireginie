import { HugeiconsIcon } from "@hugeicons/react";
import {
  Briefcase01Icon, Chart02Icon, CheckmarkBadge01Icon, GraduationCapIcon, Shield01Icon, Target02Icon, UserCheck01Icon, UserGroupIcon, WorkflowSquare01Icon,
} from "@hugeicons/core-free-icons";
import SitePage, { CARD, ICON, SUB, TITLE, wrap } from "@/components/SitePage";
import Reveal from "@/components/Reveal";

export const metadata = {
  title: "Recruitment and Staffing Services in India | Hireginie",
  description: "Executive search, permanent hiring, recruiters on demand, employer of record and reference checks for startups and enterprises across India.",
};

const SERVICES = [
  { i: UserGroupIcon, t: "Talent Acquisition", d: "Permanent hiring across technology and non-technology roles." },
  { i: Target02Icon, t: "Executive Search", d: "Leadership and CXO mandates handled with discretion." },
  { i: WorkflowSquare01Icon, t: "Recruiter on Demand (RPO)", d: "Seasoned recruiters embedded with your team, without fixed costs." },
  { i: Briefcase01Icon, t: "Contract Staffing", d: "Flexible workforce for short and long-term needs." },
  { i: GraduationCapIcon, t: "Campus Hiring", d: "Early-talent programs and structured fresher drives." },
  { i: Shield01Icon, t: "Employer of Record", d: "Compliant onboarding, payroll and benefits across India." },
  { i: UserCheck01Icon, t: "Discreet Reference Check", d: "Honest, confidential feedback from former colleagues before key hires." },
  { i: Chart02Icon, t: "Our Hiring Process", d: "Brief, sourcing, screening, shortlist, interviews and offer support." },
  { i: CheckmarkBadge01Icon, t: "Why It Works", d: "Domain recruiters, quick shortlists and support until the person joins." },
];

export default function Services() {
  return (
    <SitePage
      crumb="Solutions"
      title="Recruitment Services for IT and Non-IT Hiring"
      intro="From leadership search to volume hiring, one team handles your hiring end to end, anywhere in India."
    >
      <section className="pb-24 pt-16 lg:pb-[80px] lg:pt-[56px]">
        <div className={wrap}>
          <h2 className={TITLE}>End-to-End Recruitment Solutions</h2>
          <p className={SUB}>Choose the service that fits your hiring plan.</p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:mt-[40px] lg:grid-cols-3">
            {SERVICES.map((s, idx) => (
              <Reveal key={s.t} delay={(idx % 3) * 0.08}>
                <div className={`${CARD} h-full px-[27px] pb-8 pt-7 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_44px_rgba(185,55,67,0.18)]`}>
                  <span className={ICON}><HugeiconsIcon icon={s.i} size={32} /></span>
                  <h3 className="mt-6 text-[20px] font-medium leading-[30px]">{s.t}</h3>
                  <p className="mt-3 text-[15px] leading-[23px] text-[#333]">{s.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </SitePage>
  );
}
