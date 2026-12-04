import { HugeiconsIcon } from "@hugeicons/react";
import { Certificate01Icon, Home01Icon, Rocket01Icon, UserGroup02Icon, UserMultiple02Icon, Video01Icon } from "@hugeicons/core-free-icons";
import SitePage, { wrap } from "@/components/SitePage";
import Reveal from "@/components/Reveal";
import ProgramTabs from "./ProgramTabs";
import ProgramQuiz from "./ProgramQuiz";

export const metadata = {
  title: "Women Returnship and Recruiter Training Programs | Hireginie",
  description: "Remote recruitment training for women returning to work, homemakers, freshers and specially abled people, with work from home roles after.",
};

const DETAILS = [
  { i: Video01Icon, t: "Learn live from experts", d: "Interactive virtual classes and practice sessions with people who do this work every day." },
  { i: Rocket01Icon, t: "Work on real hiring projects", d: "Learn by doing on live mandates, with payouts on closures while you learn." },
  { i: UserGroup02Icon, t: "A mentor in your corner", d: "Guidance from industry leaders who walk with you through the whole program." },
  { i: Home01Icon, t: "Work from home, your way", d: "The training and the work are fully remote, so your career fits around your life." },
  { i: Certificate01Icon, t: "A certificate you can show", d: "Get certified in recruitment on completing the program, and carry it with you." },
  { i: UserMultiple02Icon, t: "A community that gets it", d: "Learn alongside women and new talent starting fresh, sharing wins, questions and encouragement." },
];

export default function Programs() {
  return (
    <SitePage crumb="Programs">
      {/* hero: headline on the left, the quick quiz beside it so the programs stay in view */}
      <div className="relative overflow-hidden">
        {/* deep maroon hero with a warm glow behind the quiz */}
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(45%_90%_at_85%_40%,rgba(224,107,98,0.45)_0%,rgba(224,107,98,0)_70%),radial-gradient(50%_90%_at_10%_10%,rgba(185,55,67,0.55)_0%,rgba(185,55,67,0)_70%),linear-gradient(135deg,#3b1020_0%,#5a1a2c_55%,#7a2434_100%)]" />
        <section className={`${wrap} relative grid items-center gap-8 pb-8 pt-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-14 lg:pb-9 lg:pt-10`}>
          <Reveal>
            <h1 style={{ color: "#ffffff" }} className="text-[36px] font-semibold leading-[1.08] tracking-[-0.035em] lg:text-[52px]">A <span style={{ color: "#ffc9a8" }}>career in recruitment</span>, built around <span style={{ color: "#ffc9a8" }}>your life</span></h1>
            <p className="mt-5 max-w-[600px] text-[19px] leading-[1.55] text-[#f6d9de] lg:text-[22px]">Hireginie Recruiter Academy trains people left out of the job market to build careers in recruitment, fully from home.</p>
          </Reveal>
          <Reveal delay={0.1}><ProgramQuiz /></Reveal>
        </section>
      </div>

      <ProgramTabs />

      <section className="relative overflow-hidden bg-[#fbf9f9] py-10 lg:py-12">
        <span aria-hidden className="pm-blob right-[-120px] top-[-80px] h-[300px] w-[420px] bg-[#f6e3bd] opacity-50" />
        <div className={`${wrap} relative`}>
          <h2 className="text-center text-[26px] font-semibold leading-tight lg:text-[32px]">What you get with us</h2>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {DETAILS.map((d, idx) => (
              <Reveal key={d.t} delay={idx * 0.05}>
                <div className="pm-tile pm-glow flex h-full gap-4 rounded-2xl p-5">
                  <span className="pm-ico grid h-11 w-11 shrink-0 place-items-center rounded-xl"><HugeiconsIcon icon={d.i} size={21} strokeWidth={1.6} /></span>
                  <div>
                    <h3 className="text-[17px] font-semibold leading-snug">{d.t}</h3>
                    <p className="mt-1 text-[14px] leading-[21px] text-[#4a3a3d]">{d.d}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </SitePage>
  );
}
