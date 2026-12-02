import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { AiSearch02Icon, SourceCodeSquareIcon } from "@hugeicons/core-free-icons";
import { Domine } from "next/font/google";
import Reveal from "@/components/Reveal";

export const metadata = {
  title: "About Hireginie | Remote Recruitment Firm in India",
  description: "Hireginie Talent Cloud is a pan India recruitment partner run by a fully remote team. Meet our team, mission and leaders.",
};

const domine = Domine({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });
const hd = { fontFamily: domine.style.fontFamily };

const RED = "#b93743";
const wrap = "pw";
const TITLE = "text-center text-[28px] font-semibold leading-[44px] lg:text-[34px]";
const SUB = "mt-[26px] text-center text-[17px] text-[#333] lg:text-[20px] lg:leading-[30px]";
const CARD = "rounded-2xl border border-[#efe6e8] bg-white";
// TODO-CLEANUP: gray blocks are placeholders, swap for real company photos when they arrive
const PLACEHOLDER = "rounded-2xl bg-gradient-to-br from-[#fbe3e6] to-[#fbf9f9]";

const STATS = [
  { b: "2021", s: "Year we started" },
  { b: "50+", s: "Specialized recruiters" },
  { b: "Pan India", s: "We hire" },
  { b: "80%", s: "Clients who hire with us again" },
];

const MISSION = [
  "Make hiring faster with technology and dedicated recruiters.",
  "Match people to roles and cultures where they can grow.",
  "Open recruitment careers to women, homemakers and specially abled people left out of the job market.",
];

const DIFF = [
  { t: "Tech-enabled hiring", d: "Smart sourcing and pipeline tracking keep every role moving and visible." },
  { t: "Pan India reach", d: "A fully remote team and a talent network across metros and emerging cities." },
  { t: "Dedicated recruiters", d: "One accountable recruiter team per client who learns your business." },
  { t: "Fast turnaround", d: "Shortlists in as little as 48 hours, without compromising on fit." },
];

const CULTURE = [
  { t: "Candidates are people", d: "We treat every candidate with respect and keep them informed." },
  { t: "Own the outcome", d: "We take responsibility for the hire, not just the shortlist." },
  { t: "Inclusive by design", d: "Fair hiring practices are built into how we work." },
];

const JOURNEY = [
  { y: "2021", t: "The Beginning", d: "A bold vision to reimagine hiring." },
  { y: "2022", t: "Growing Together", d: "Building strong partnerships across industries." },
  { y: "2023", t: "Scaling Impact", d: "Helping more businesses build winning teams." },
  { y: "Today", t: "Stronger Than Ever", d: "A trusted talent partner for the future." },
];

const LEADERS = [
  { n: "Raziya Akhter", r: "Co-founder" },
  { n: "Saima Khan", r: "Co-founder" },
  { n: "Susan", r: "Co-founder & CEO" },
  { n: "Silky", r: "Director - CXO" },
];

const SMALL = "text-[14px] leading-[22px] text-[#333]";

export default function About() {
  // Desktop (lg and up) sizes are measured from the 1440px design. Below lg the layout stacks with smaller type.
  return (
    <div className="page-scale bg-white text-[#3b252a]" style={{ fontFamily: "Satoshi, sans-serif" }}>
      {/* Header, same as the other pages: soft glow, centred title, numbers in one bordered strip */}
      <section className="relative overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[360px] bg-[radial-gradient(60%_70%_at_50%_0%,#fde8eb_0%,rgba(255,255,255,0)_70%)]" />
        <div className={`${wrap} relative pt-10 text-center`}>
          <p className="text-[13px] text-[#8a7a7e]"><Link href="/" className="hover:text-[#b93743]">Home</Link> / <b className="font-medium text-[#b93743]">Company</b></p>
          <Reveal>
            <h1 className="mx-auto mt-5 max-w-[820px] text-[36px] font-semibold leading-[1.08] tracking-[-0.035em] lg:text-[52px]">
              We help India hire people who stay and grow.
            </h1>
            <p className="mx-auto mt-5 max-w-[620px] text-[17px] leading-[1.6] text-[#6b5b5f] lg:text-[18px]">
              Hireginie Talent Cloud pairs dedicated recruiters with smart technology to build teams for startups and
              enterprises across India. Our team works fully remote.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="mt-12">
            <div className="grid grid-cols-2 divide-[#efe6e8] rounded-2xl border border-[#efe6e8] bg-white md:grid-cols-4 md:divide-x">
              {STATS.map((st) => (
                <div key={st.s} className="px-5 py-7">
                  <b className="block text-[30px] font-semibold tracking-[-0.02em]">{st.b}</b>
                  <span className="mt-1 block text-[14px] text-[#6b5b5f]">{st.s}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Who we are */}
      <section className="pb-14 pt-16 lg:pb-[64px] lg:pt-[64px]">
        <div className={wrap}>
          <h2 style={hd} className="text-center text-[28px] font-semibold leading-[48px] lg:text-[40px]">Who we are</h2>
          <div className="mt-10 grid items-start gap-10 lg:mt-[63px] lg:grid-cols-[1fr_532px] lg:gap-0 lg:pr-[16px]">
            <Reveal className="max-w-[590px] text-[17px] leading-[1.6] text-[#333] lg:pt-[12px] lg:text-[20px] lg:leading-[30px]">
              <p>
                Hireginie Talent Cloud started with a simple belief: hiring should feel less like chasing résumés and
                more like building a team. We combine experienced recruiters with smart tools to match companies with
                people who fit their work and their culture.
              </p>
              <p className="mt-[30px]">
                From tech and non-tech roles to leadership and volume hiring, we handle the process end to end, so our
                clients can focus on growing their business.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <div className={`aspect-[532/281] w-full ${PLACEHOLDER}`} aria-hidden />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Vision and mission */}
      <section className="bg-[#fbf9f9] pb-16 pt-12 lg:pb-[88px] lg:pt-[53px]">
        <div className="pw grid gap-8 lg:grid-cols-[1fr_minmax(0,388px)_minmax(0,388px)] lg:gap-[50px]">
          <Reveal>
            <span style={{ color: RED }} className="mt-[2px] block text-[11px] uppercase leading-[16px]">Vision and mission</span>
            <h2 style={hd} className="mt-[11px] max-w-[420px] text-[28px] font-semibold leading-[1.5] lg:text-[34px] lg:leading-[52px]">
              Our Purpose for What&rsquo;s Next
            </h2>
            <p className="mt-[16px] text-[17px] text-[#333] lg:text-[20px] lg:leading-[30px]">Where we are headed, and how we get there.</p>
          </Reveal>
          <Reveal delay={0.08}>
            <div className={`${CARD} h-full px-[39px] pb-8 pt-[32px] lg:min-h-[271px]`}>
              <h3 style={hd} className="text-[28px] font-medium leading-[36px]">Our Vision</h3>
              <span className="mt-[9px] block h-[3px] w-[73px]" style={{ background: RED }} />
              <p className={`mt-[27px] ${SMALL}`}>To be India&rsquo;s most trusted talent partner.</p>
            </div>
          </Reveal>
          <Reveal delay={0.16}>
            <div className={`${CARD} h-full px-[39px] pb-8 pt-[32px] lg:min-h-[271px]`}>
              <h3 style={hd} className="text-[28px] font-medium leading-[36px]">Our mission</h3>
              <span className="mt-[9px] block h-[3px] w-[73px]" style={{ background: RED }} />
              <ul className={`mt-[27px] list-disc pl-[23px] ${SMALL}`}>
                {MISSION.map((m) => <li key={m}>{m}</li>)}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* What makes us different */}
      <section className="pb-20 pt-12 lg:pb-[88px] lg:pt-[47px]">
        <div className={wrap}>
          <h2 style={hd} className={TITLE}>What makes us different</h2>
          <p className={SUB}>Comprehensive hiring support built around how you actually work.</p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:-mr-[5px] lg:mt-[89px] lg:grid-cols-4 lg:gap-[85px] lg:pl-[11px]">
            {DIFF.map((d, i) => (
              <Reveal key={d.t} delay={i * 0.08}>
                <div className={`${CARD} h-full px-[27px] pb-7 pt-[28px] lg:min-h-[214px]`}>
                  <h3 style={hd} className="max-w-[140px] text-[20px] font-medium leading-[30px]">{d.t}</h3>
                  <p className="mt-[28px] text-[14px] leading-[20px] text-[#333]">{d.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Our team culture */}
      <section className="pb-20 lg:pb-[103px]">
        <div className="pw grid items-start gap-12 lg:grid-cols-2 lg:gap-0">
          <Reveal className="order-2 lg:order-none lg:pt-[64px]">
            <div className={`aspect-[415/202] w-[76%] lg:w-[415px] ${PLACEHOLDER}`} aria-hidden />
            <div className={`ml-[24%] mt-[21px] grid aspect-[415/202] w-[76%] lg:ml-[132px] lg:w-[415px] ${PLACEHOLDER}`} aria-hidden />
          </Reveal>
          <Reveal delay={0.1}>
            <h2 style={hd} className="text-[28px] font-semibold leading-[44px] lg:text-[34px]">Our team culture</h2>
            <p className="mt-[27px] max-w-[590px] text-[17px] leading-[1.6] text-[#333] lg:text-[20px] lg:leading-[30px]">
              We are a team that learns together, shares credit and holds itself to a high bar for the people we serve.
            </p>
            <ul className="mt-[52px] space-y-[49px] lg:pl-[13px]">
              {CULTURE.map((c) => (
                <li key={c.t} className="flex items-start gap-[19px]">
                  <HugeiconsIcon icon={AiSearch02Icon} size={38} color={RED} className="mt-[2px] shrink-0" />
                  <div>
                    <b className="block text-[20px] font-medium leading-[32px] lg:text-[24px]">{c.t}</b>
                    <p className="mt-[15px] text-[15px] leading-[22px] text-[#333]">{c.d}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Our journey */}
      <section className="bg-[#fbf9f9] pb-16 pt-[38px] lg:pb-[80px]">
        <div className={wrap}>
          <h2 style={hd} className="text-center text-[28px] font-medium leading-[44px] lg:text-[34px]">Our journey</h2>
          <div className="mt-12 grid grid-cols-2 gap-10 lg:mt-[67px] lg:flex lg:justify-between lg:gap-0">
            {JOURNEY.map((j, i) => (
              <Reveal key={j.y} delay={i * 0.08}>
                <span className="grid h-[82px] w-[82px] place-items-center rounded-full bg-white shadow-[0_6px_18px_rgba(185,55,67,0.14)]">
                  <HugeiconsIcon icon={SourceCodeSquareIcon} size={40} color={RED} />
                </span>
                <b style={hd} className="mt-[22px] block text-[19px] font-medium leading-[26px]">{j.y}</b>
                <b style={hd} className="mt-[3px] block text-[20px] font-medium leading-[28px]">{j.t}</b>
                <p className="mt-[16px] text-[13.4px] leading-[18px]">{j.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Meet the leadership */}
      <section id="team" className="pb-28 pt-14 lg:pb-[120px] lg:pt-[64px]">
        <div className={wrap}>
          <h2 style={hd} className={TITLE}>Meet the leadership</h2>
          <p className={SUB}>The people who shape Hireginie</p>
          <div className="mx-auto mt-[42px] grid max-w-[1088px] lg:max-w-none grid-cols-2 gap-y-10 text-center lg:grid-cols-4">
            {LEADERS.map((l, i) => (
              <Reveal key={l.n} delay={i * 0.08}>
                {/* TODO-CLEANUP: gray circle is a placeholder for the leader's photo */}
                <span className={`mx-auto block h-[134px] w-[134px] rounded-full ${PLACEHOLDER}`} aria-hidden />
                <b className="mt-[16px] block text-[18px] font-bold leading-[24px]">{l.n}</b>
                <span className="mt-[1px] block text-[15px] leading-[20px]">{l.r}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
