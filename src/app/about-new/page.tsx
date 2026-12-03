import Link from "next/link";
import { Domine } from "next/font/google";
import Reveal from "@/components/Reveal";
import TeamMeeting from "@/components/about/TeamMeeting";
import Leaders from "@/components/about/Leaders";
import StepsSlider from "@/components/about/StepsSlider";
import StatsStrip from "@/components/about/StatsStrip";
import { ScrollBar, Float } from "@/components/about/ScrollFx";
import TalentVenn from "@/components/about/TalentVenn";
import LogoMarquee from "@/components/LogoMarquee";

// Preview of the About page built from the ChatGPT blueprint. The live /about page is untouched.
export const metadata = {
  title: "About Hireginie Talent Cloud | Recruitment Firm in India",
  description:
    "Hireginie Talent Cloud is a Pan India, fully remote and women-led recruitment firm. Learn how we help businesses hire IT and non-IT talent, and open careers for people ready to return to work.",
  robots: { index: false, follow: false }, // preview only. Remove when this replaces /about.
};

const domine = Domine({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });
const hd = { fontFamily: domine.style.fontFamily };

const RED = "#b93743", GOLD = "#b89a60", TEAL = "#316B64";
const EYEBROW = "font-mono text-[12px] uppercase tracking-[0.16em]";
const H2 = "text-[30px] font-semibold leading-[40px] lg:text-[42px] lg:leading-[54px]";

const SERVICES = [
  { t: "Talent Acquisition", d: "Find relevant IT and non-IT talent across industries, functions and experience levels." },
  { t: "Executive Search", d: "Identify and attract exceptional leadership talent for critical management and CXO positions." },
  { t: "Volume Hiring", d: "Scale your teams through structured recruitment and dedicated sourcing support." },
  { t: "Recruiter on Demand (RPO)", d: "Extend your hiring capabilities with experienced recruitment professionals aligned with your business needs." },
  { t: "Employer of Record (EOR)", d: "Simplify employment administration, payroll and workforce compliance." },
  { t: "Discreet Reference Checks", d: "Gain meaningful professional insights to make confident, informed hiring decisions." },
  { t: "POSH Compliance", d: "Support the development of safe, respectful and compliant workplaces." },
];

const DRIVES = [
  { t: "Business excellence", d: "Creating lasting value through strategic talent solutions and trusted partnerships." },
  { t: "Human potential", d: "Recognising capability beyond conventional backgrounds and career paths." },
  { t: "Intelligent recruitment", d: "Combining technology, industry knowledge and human judgement to support better hiring decisions." },
];

const DIFF = [
  { t: "Depth of expertise", d: "Our industry-focused recruitment professionals understand the roles, markets and capabilities that matter to your business." },
  { t: "Reach without boundaries", d: "Our distributed recruitment model connects you with talent across India, extending your search beyond conventional geographical limitations." },
  { t: "Dedicated attention", d: "We invest time in understanding your requirements, organisational priorities and the people who can contribute to your growth." },
  { t: "Technology with human judgement", d: "We use recruitment technology to support efficient talent discovery, while keeping professional expertise and human understanding at the centre of our decisions." },
  { t: "Speed with precision", d: "We focus on timely sourcing, relevant shortlists and clear communication without compromising on candidate suitability." },
];

const CULTURE = [
  { t: "Candidates are people.", d: "Behind every résumé is a person with aspirations, experiences and a future. We believe every candidate deserves respect, clarity and consideration." },
  { t: "Own the outcome.", d: "We take responsibility for our work. We communicate openly, follow through on commitments and hold ourselves accountable for the quality we deliver." },
  { t: "Inclusive by design.", d: "We recognise capability beyond geography, background, career gaps and conventional expectations." },
  { t: "Better together.", d: "We share knowledge, learn from different perspectives and believe that individual growth strengthens the entire organisation." },
  { t: "Success is shared.", d: "The progress of our clients, candidates and colleagues is interconnected. We succeed by contributing to the success of others." },
];

const FAQ = [
  { q: "What is Hireginie Talent Cloud?", a: "Hireginie Talent Cloud is a fully remote talent search and advisory company established in 2021. We help organisations across India meet their recruitment and workforce needs through a team of 80+ recruiters, sourcers and specialists." },
  { q: "What recruitment services does Hireginie offer?", a: "Our services include IT and non-IT recruitment, executive search, volume hiring, Recruiter on Demand (RPO), Employer of Record (EOR), discreet reference checks and POSH compliance support." },
  { q: "Does Hireginie recruit across India?", a: "Yes. Our nationwide recruitment network enables us to support hiring requirements across industries, functions and geographical locations in India." },
  { q: "Is Hireginie a fully remote company?", a: "Yes. Our professionals work remotely from different cities across India, combining individual expertise with collaborative recruitment practices." },
  { q: "Who leads Hireginie Talent Cloud?", a: "Hireginie is led by Raziya Akhter and Saima Khan, its co-founders, Susan, its CEO, and Silky, its Director of CXO Hiring." },
  { q: "Does Hireginie support people returning to work after a career break?", a: "Yes. Through our Recruiter Academy, we offer structured training, mentorship and recruitment career development opportunities for individuals beginning or restarting their professional journeys." },
  { q: "How can my company partner with Hireginie?", a: "You can book a consultation with our team to discuss your business objectives, hiring requirements and the recruitment solutions best suited to your needs." },
  { q: "How can I explore career opportunities with Hireginie?", a: "Visit our Careers page to explore available roles or discover the Beyond Bias and Accelerator programs through our Recruiter Academy." },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      name: "About Hireginie Talent Cloud",
      description: "Hireginie Talent Cloud is a fully remote recruitment firm in India, founded in 2021.",
      inLanguage: "en-IN",
    },
    {
      "@type": "Organization",
      name: "Hireginie Talent Cloud",
      foundingDate: "2021",
      areaServed: "IN",
      description: "A fully remote recruitment firm in India.",
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

const btn = "rounded-lg bg-[#b93743] px-6 py-3 text-[15px] font-medium text-white transition hover:bg-[#9c2d39]";
const btnLine = "rounded-lg border border-[#b93743] px-6 py-3 text-[15px] font-medium text-[#b93743] transition hover:bg-white";

export default function AboutNew() {
  return (
    <div className="page-scale bg-[#fffdfb] text-[#3b252a]" style={{ fontFamily: "Satoshi, sans-serif" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ScrollBar />

      {/* 1. Hero: one big idea, with the "address" changing line by line and HIREGINIE across the background */}
      <section className="relative overflow-hidden bg-[#f3c4cb] [container-type:inline-size]">
        <style>{`.kw{font-family:${domine.style.fontFamily} !important;font-style:italic;color:#b93743;font-weight:500}.addr span{position:absolute;left:0;right:0;opacity:0;animation:addr 9.6s infinite}.addr span:nth-child(2){animation-delay:2.4s}.addr span:nth-child(3){animation-delay:4.8s}.addr span:nth-child(4){animation-delay:7.2s}@keyframes addr{0%{opacity:0;transform:translateY(10px)}5%,21%{opacity:1;transform:none}25%,100%{opacity:0;transform:translateY(-10px)}}@media (prefers-reduced-motion:reduce){.addr span{animation:none}.addr span:first-child{opacity:1}}`}</style>
        <svg aria-hidden viewBox="0 0 420 72.7" className="pointer-events-none absolute inset-x-0 top-1/2 aspect-[420/72.7] w-full -translate-y-1/2 select-none">
          <defs>
            <linearGradient id="wmshine" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="260" y2="0" gradientTransform="translate(-260 0)">
              <stop offset="0" stopColor="#fff" stopOpacity="0" />
              <stop offset="0.5" stopColor="#fff" stopOpacity="0.85" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
              <animateTransform attributeName="gradientTransform" type="translate" values="-260 0;430 0;430 0" begin="0.5s" dur="6s" repeatCount="indefinite" calcMode="spline" keyTimes="0;0.57;1" keySplines=".45 .05 .3 1;0 0 1 1" />
            </linearGradient>
          </defs>
          {["#b93743", "url(#wmshine)"].map((fill, i) => (
            <text key={i} x="0" y="72.7" fontSize="100" fontWeight="700" textLength="420" lengthAdjust="spacingAndGlyphs" fill={fill} fillOpacity={i ? 1 : 0.16} style={{ fontFamily: "inherit" }}>
              HIREGINIE
            </text>
          ))}
        </svg>
        <div className="pw relative flex min-h-[17.3cqw] items-center justify-center py-6 text-center lg:py-[14px]">
          <Reveal>
            <p className={EYEBROW} style={{ color: RED }}>About Hireginie Talent Cloud</p>
            <h1 style={hd} className="mx-auto mt-3 max-w-[900px] text-[40px] font-semibold leading-[1.08] lg:text-[66px]">
              Where ambition <span style={{ color: RED }}>meets impact.</span>
            </h1>
            <p className="mx-auto mt-4 max-w-[860px] text-[19px] leading-[30px] text-[#3b252a]/85 lg:text-[22px] lg:leading-[34px]">
              We believe the right opportunities can transform businesses, careers and lives.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <Link href="/contact" className={`${btn} !px-5 !py-2.5 !text-[14px]`}>Hire With Us</Link>
              <a href="#team" className={`${btnLine} !px-5 !py-2.5 !text-[14px]`}>Meet Our Leaders</a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. Our story */}
      <section className="bg-white py-8 lg:py-[44px]">
        <div className="pw">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,420px)_1fr] lg:gap-[88px]">
            <div>
              <p className={`${EYEBROW} !text-[15px] lg:!text-[17px]`} style={{ color: RED }}>Our story</p>
              <h2 style={hd} className="mt-3 text-[38px] font-semibold leading-[1.08] lg:text-[56px]">Talent has no single <span style={{ color: RED }}>address.</span></h2>
              <StepsSlider />
            </div>
            <div className="space-y-5 text-[17px] leading-[1.6] text-[#333] lg:pt-[28px] lg:text-[18px]">
              <Reveal>
                <p className="flex items-end gap-3">
                  <span style={{ ...hd, color: RED }} className="text-[72px] font-bold leading-[56px]">H</span>
                  <span>ireginie began in 2021 with a simple conviction: <span className="kw">talent is everywhere</span>, but opportunity is not always within reach.</span>
                </p>
              </Reveal>
              <Reveal delay={0.04}>
                <p>Our founders understood this first-hand. Having experienced career breaks themselves, they recognised how often conventional hiring overlooks capable people because of their circumstances rather than their abilities.</p>
              </Reveal>
              <Reveal delay={0.08}>
                <p>They set out to build a different kind of company. One where <span className="kw">geography would not limit opportunity</span>, career breaks would not define potential, and professional ambition could coexist with personal priorities.</p>
              </Reveal>
              <Reveal delay={0.12}>
                <p>What began as a return to work has grown into a nationwide recruitment business with 80+ professionals, helping organisations build exceptional teams while creating meaningful career opportunities for others. Our beginnings continue to shape our beliefs, our decisions and the way we work.</p>
              </Reveal>
              <Reveal delay={0.16}>
                <p className="kw !text-[22px] !leading-[1.4] lg:!text-[26px]">We believe where you come from should never limit where you can go.</p>
              </Reveal>
            </div>
          </div>
          <StatsStrip hd={hd} />
        </div>
      </section>

      {/* 3. Who we are */}
      <section className="bg-[#fbe3e6]/60 py-8 lg:py-[44px]">
        <div className="pw">
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-[72px]">
            <Reveal>
              <p className={EYEBROW} style={{ color: RED }}>Expertise with purpose</p>
              <h2 style={hd} className={`${H2} mt-3`}>Building businesses. <span style={{ color: RED }}>Advancing careers.</span></h2>
              <div className="mt-6 space-y-5 text-[17px] leading-[28px] text-[#333] lg:text-[18px]">
                <p>Hireginie Talent Cloud is a talent search and advisory company helping organisations find the people they need to grow, innovate and succeed.</p>
                <p>We combine deep industry knowledge, collaborative recruitment and technology-enabled processes to deliver precise, scalable hiring solutions across industries, functions and geographies.</p>
                <p>Whether you are building your first team, scaling an established business or searching for your next leader, we bring the expertise, perspective and commitment your hiring decisions deserve.</p>
              </div>
              <p style={hd} className="mt-6 text-[18px] italic leading-[28px] text-[#b93743]">For us, business growth and human progress are not separate ambitions. They are part of the same purpose.</p>
            </Reveal>
            <Reveal delay={0.1}><TalentVenn /></Reveal>
          </div>
          <div className="mt-10">
            <p className={`${EYEBROW} text-center`} style={{ color: RED }}>What drives us</p>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {DRIVES.map((d, i) => (
                <div key={d.t} className="rounded-2xl border border-white bg-white/80 p-6 shadow-[0_18px_36px_-26px_rgba(185,55,67,0.35)]" style={{ borderTop: `4px solid ${[RED, GOLD, TEAL][i]}` }}>
                  <span className="font-mono text-[12px] tracking-[0.16em]" style={{ color: [RED, GOLD, TEAL][i] }}>0{i + 1}</span>
                  <h3 style={hd} className="mt-2 text-[21px] font-semibold leading-[28px]">{d.t}</h3>
                  <p className="mt-2 text-[15px] leading-[23px] text-[#444]">{d.d}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="mx-auto mt-8 grid max-w-[900px] gap-5 border-t border-[#b93743]/25 pt-7 text-center md:grid-cols-3 md:gap-8">
            {[["Intelligence", "in how we hire."], ["Opportunity", "in what we create."], ["Impact", "in what we deliver."]].map(([w, r]) => (
              <p key={w} className="text-[16px] leading-[24px] text-[#3b252a]">
                <span className="kw block !text-[26px] !leading-[34px] lg:!text-[32px] lg:!leading-[40px]">{w}</span>
                {r}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* 4. What we do */}
      <section className="bg-[#fffdfb] py-8 lg:py-[44px]">
        <div className="pw">
          <div className="grid items-end gap-6 lg:grid-cols-[1fr_1fr] lg:gap-[72px]">
            <Reveal>
              <p className={EYEBROW} style={{ color: RED }}>Our expertise</p>
              <h2 style={hd} className={`${H2} mt-3`}>The right talent <span style={{ color: RED }}>changes everything.</span></h2>
            </Reveal>
            <Reveal delay={0.05}>
              <p className="text-[17px] leading-[27px] text-[#333] lg:text-[18px]">Every business has a different ambition. Every hiring requirement comes with its own challenges. We take the time to understand yours. From specialist recruitment to leadership search and workforce solutions, we help you make informed hiring decisions that support your long-term goals.</p>
            </Reveal>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((s, i) => (
              <Reveal key={s.t} delay={i * 0.04}>
                <Link href="/services" className="group flex h-full flex-col rounded-2xl border border-[#efe6e8] bg-white p-5 transition hover:-translate-y-0.5 hover:border-[#b93743] hover:shadow-[0_18px_30px_-22px_rgba(185,55,67,0.5)]">
                  <span className="font-mono text-[12px] tracking-[0.16em] text-[#b89a60]">0{i + 1}</span>
                  <b style={hd} className="mt-3 block text-[18px] font-semibold leading-[24px]">{s.t}</b>
                  <span className="mt-2 block text-[14px] leading-[21px] text-[#555]">{s.d}</span>
                </Link>
              </Reveal>
            ))}
            <Reveal delay={0.3}>
              <Link href="/services" className="group flex h-full min-h-[150px] flex-col justify-between rounded-2xl bg-[#b93743] p-5 text-white transition hover:bg-[#9c2d39]">
                <span style={hd} className="text-[20px] font-semibold leading-[28px]">Find the right solution for your hiring needs.</span>
                <span className="mt-4 text-[15px] font-medium">Explore Our Solutions <span aria-hidden className="inline-block transition group-hover:translate-x-1">&rarr;</span></span>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5. Why Hireginie */}
      <section className="bg-white py-8 lg:py-[44px]">
        <div className="pw">
          <p className={`${EYEBROW} text-center`} style={{ color: RED }}>The Hireginie advantage</p>
          <h2 style={hd} className={`${H2} mt-3 text-center`}>Your ambition deserves the right people.</h2>
          <p className="mx-auto mt-4 max-w-[700px] text-center text-[17px] leading-[27px] text-[#444]">We approach every hiring mandate as a partnership. Your business objectives become the foundation of our search, and your success becomes a shared responsibility.</p>
          <div className="mt-6 grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-[56px]">
            <div>
              {DIFF.map((d, i) => (
                <Reveal key={d.t} delay={i * 0.05}>
                  <div className="flex gap-5 border-t border-[#e6dadd] py-5 last:border-b">
                    <span className="w-[40px] shrink-0 pt-1 font-mono text-[14px] tracking-[0.16em]" style={{ color: GOLD }}>0{i + 1}</span>
                    <div>
                      <h3 style={hd} className="text-[20px] font-semibold leading-[28px]">{d.t}</h3>
                      <p className="mt-1.5 text-[15px] leading-[23px] text-[#444]">{d.d}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
            <div className="h-full"><Reveal delay={0.1} className="h-full">
              <div className="flex h-full flex-col justify-center rounded-[20px] bg-[#fbe3e6] p-8 lg:p-10">
                <p className="font-mono text-[12px] uppercase tracking-[0.16em]" style={{ color: RED }}>Our promise</p>
                <p className="mt-4 text-[34px] font-bold leading-[1.08] tracking-[-0.01em] lg:text-[48px]">Great partnerships are built through</p>
                <p className="kw mt-2 !text-[44px] !font-medium !leading-[1.05] lg:!text-[64px]">shared success.</p>
                <div><Link href="/contact" className={`${btn} mt-8 inline-block`}>Discuss Your Hiring Needs</Link></div>
              </div>
            </Reveal></div>
          </div>
        </div>
      </section>

      {/* 6. Our leadership */}
      <Leaders
        hd={hd}
        eyebrow="The people behind our purpose"
        className="bg-[#fffdfb] py-8 lg:py-[44px]"
        title={<>They returned to their careers. <span className="kw">Then built pathways for others.</span></>}
        sub="Before becoming the leaders of Hireginie, Raziya, Saima, Susan and Silky had each taken a break from their professional careers. Their return to work brought together experience, ambition and a renewed understanding of what opportunity truly means."
        footer={
          <div className="mx-auto mt-10 max-w-[760px] text-center">
            <p className="text-[17px] leading-[28px] text-[#333]">Today, they lead a recruitment business that values professional excellence, recognises unconventional career journeys and creates space for people to pursue their ambitions. Their experiences are not simply part of our history. They continue to shape the company we are becoming.</p>
            <p className="kw mt-5 !text-[20px] !leading-[30px] lg:!text-[24px] lg:!leading-[34px]">Their stories remind us that ambition does not disappear when life takes a different direction.</p>
          </div>
        }
      />

      {/* 7. Our people */}
      <TeamMeeting
        hd={hd}
        eyebrow="Meet the Hireginie team"
        className="bg-white py-8 lg:py-[44px]"
        sides
        title="A team of 80+, working as one."
        sub="Behind every search, every conversation and every successful placement are people with stories of their own. Some are beginning their professional journeys, some are returning after a career break, and others are building on years of experience."
        sideLeft={
          <div className="mt-5">
            <p className="text-[18px] font-semibold leading-[26px] text-black">Our office is</p>
            <span className="addr relative mt-1 block h-[90px] text-[22px] font-semibold leading-[30px]" style={{ color: RED }}>
              <span>a kitchen table.</span>
              <span>a spare room.</span>
              <span>a balcony desk.</span>
              <span>a quiet corner at home.</span>
            </span>
          </div>
        }
        footer={
          <div className="mt-5 text-center">
            <p className="kw !text-[20px] lg:!text-[26px]">Connected by purpose, not proximity.</p>
            <div className="mt-4 flex items-center justify-center gap-x-2 text-[20px] min-[1200px]:hidden">
              <span className="font-semibold text-black">Our office is</span>
              <span className="addr relative block h-[32px] w-[260px] text-left font-semibold leading-[32px]" style={{ color: RED }}>
                <span>a kitchen table.</span>
                <span>a spare room.</span>
                <span>a balcony desk.</span>
                <span>a quiet corner at home.</span>
                </span>
            </div>
          </div>
        }
        after={
          <div className="mx-auto mt-10 max-w-[760px] text-center">
            <p className="text-[17px] leading-[28px] text-[#333]">From different homes and cities across India, we bring our individual strengths together to create meaningful outcomes for the businesses and people we serve. Different spaces, different perspectives and different journeys. What connects us is a shared commitment to doing exceptional work.</p>
            <p className="kw mt-5 !text-[20px] !leading-[30px] lg:!text-[24px] lg:!leading-[34px]">Here, you do not have to fit into someone else&rsquo;s idea of a career to build one of your own.</p>
            <Link href="/programs" className={`${btn} mt-7 inline-block`}>Explore Careers at Hireginie</Link>
          </div>
        }
      />

      {/* 8. Our culture */}
      <section className="bg-white py-8 lg:py-[44px]">
        <div className="pw">
          <div className="grid gap-8 lg:grid-cols-[0.85fr_1.25fr] lg:gap-[72px]">
            <div className="flex flex-col justify-center gap-8 lg:gap-10">
              <div>
              <Reveal>
                <p className={EYEBROW} style={{ color: RED }}>What we stand for</p>
                <h2 style={hd} className="mt-3 text-[34px] font-semibold leading-[1.08] lg:text-[64px]">Excellence in what we do. <span className="kw block !text-[34px] !font-medium lg:!text-[64px]">Integrity in how we do it.</span></h2>
                <p className="mt-5 max-w-[520px] text-[18px] leading-[29px] text-[#444] lg:text-[22px] lg:leading-[34px]">Our culture is reflected in the way we treat people, honour our commitments and take responsibility for the outcomes we create.</p>
                </Reveal>
              </div>
              <Reveal delay={0.1}>
                <p className="kw max-w-[520px] !text-[21px] !leading-[31px] lg:!text-[30px] lg:!leading-[40px]">These are not simply the values we speak about. They are the standards we aspire to live by.</p>
              </Reveal>
            </div>
            <div className="border-t border-[#3b252a]/15">
              {CULTURE.map((c, i) => (
                <Reveal key={c.t} delay={i * 0.04}>
                  <div className="group grid grid-cols-[44px_1fr] gap-x-3 border-b border-[#3b252a]/15 py-5 transition-colors hover:bg-[#fffaf0] lg:py-6">
                    <span className="pt-2 font-mono text-[13px] tracking-[0.16em]" style={{ color: GOLD }}>0{i + 1}</span>
                    <div>
                      <h3 style={hd} className="text-[24px] font-semibold leading-[30px] transition-transform duration-300 group-hover:translate-x-1 lg:text-[28px] lg:leading-[34px]">{c.t}</h3>
                      <p className="mt-1.5 text-[16px] leading-[25px] text-[#444]">{c.d}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. Vision and mission */}
      <section className="bg-white py-8 lg:py-[44px]">
        <div className="pw">
          <p className={EYEBROW} style={{ color: RED }}>Our vision and mission</p>
          <style>{`.vm-shine{position:absolute;inset:0;pointer-events:none;background:linear-gradient(105deg,transparent 35%,rgba(255,255,255,.38) 50%,transparent 65%);transform:translateX(-120%);animation:vmshine 6s ease-in-out infinite}.vm:nth-of-type(2) .vm-shine{animation-delay:.6s}@keyframes vmshine{0%,55%{transform:translateX(-120%)}100%{transform:translateX(120%)}}@media (prefers-reduced-motion:reduce){.vm-shine{animation:none}}`}</style>
          <div className="mt-6 grid gap-4 lg:grid-cols-2 lg:gap-5">
            <Reveal className="h-full">
              <div className="vm relative flex h-full min-h-[360px] flex-col overflow-hidden rounded-[28px] p-7 lg:p-10" style={{ background: "linear-gradient(135deg,#3c7a72 0%,#316B64 55%,#285a54 100%)", color: "#ffffff", boxShadow: "inset 0 1px 0 rgba(255,255,255,.45), 0 16px 36px -20px rgba(60,20,20,.3)" }}>
                <span aria-hidden className="vm-shine" />
                <span aria-hidden style={{ ...hd, color: "#e6d3a3" }} className="pointer-events-none absolute -right-2 -top-6 text-[200px] font-bold leading-none opacity-30">1</span>
                <span className="relative inline-block self-start rounded-full border px-3 py-1 font-mono text-[12px] uppercase tracking-[0.16em]" style={{ borderColor: "#e6d3a3" }}>Our vision</span>
                <h3 style={{ ...hd, color: "#ffffff" }} className="relative mt-auto text-[32px] font-semibold leading-[1.08] tracking-[-0.02em] lg:min-h-[96px] lg:text-[44px]">A world where <span className="kw !text-[32px] !font-medium lg:!text-[44px]" style={{ color: "#ffffff" }}>potential defines possibility.</span></h3>
                <span className="relative mt-5 block h-[3px] w-14 rounded" style={{ background: "#e6d3a3" }} />
                <p className="relative mt-4 text-[16px] leading-[26px] lg:min-h-[78px] lg:text-[17px]" style={{ opacity: 0.92 }}>To build a trusted talent search and advisory organisation that enables businesses to thrive while contributing to a more inclusive and opportunity-rich professional landscape.</p>
              </div>
            </Reveal>
            <Reveal delay={0.08} className="h-full">
              <div className="vm relative flex h-full min-h-[360px] flex-col overflow-hidden rounded-[28px] p-7 lg:p-10" style={{ background: "linear-gradient(135deg,#f6edd9 0%,#f1e6d0 55%,#eadcc0 100%)", color: "#3a2a10", boxShadow: "inset 0 1px 0 rgba(255,255,255,.45), 0 16px 36px -20px rgba(60,20,20,.3)" }}>
                <span aria-hidden className="vm-shine" />
                <span aria-hidden style={{ ...hd, color: "#b89a60" }} className="pointer-events-none absolute -right-2 -top-6 text-[200px] font-bold leading-none opacity-30">2</span>
                <span className="relative inline-block self-start rounded-full border px-3 py-1 font-mono text-[12px] uppercase tracking-[0.16em]" style={{ borderColor: "#b89a60" }}>Our mission</span>
                <h3 style={{ ...hd, color: "#3a2a10" }} className="relative mt-auto text-[32px] font-semibold leading-[1.08] tracking-[-0.02em] lg:min-h-[96px] lg:text-[44px]">Creating value <span className="kw !text-[32px] !font-medium lg:!text-[44px]" style={{ color: "#3a2a10" }}>through people.</span></h3>
                <span className="relative mt-5 block h-[3px] w-14 rounded" style={{ background: "#b89a60" }} />
                <p className="relative mt-4 text-[16px] leading-[26px] lg:min-h-[78px] lg:text-[17px]" style={{ opacity: 0.92 }}>To deliver strategic, high-impact talent solutions, and to create meaningful pathways to growth, financial independence and lasting careers for underrepresented talent.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 10. Recruiter Academy */}
      <section className="bg-[#fffdfb] py-8 lg:py-[44px]">
        <div className="pw">
          <Reveal>
            <div className="mx-auto max-w-[760px] text-center">
              <p className={EYEBROW} style={{ color: GOLD }}>Recruiter Academy</p>
              <h2 style={hd} className={`${H2} mt-3`}>Potential is everywhere. <span className="kw block !text-[30px] !font-medium lg:!text-[42px]">Opportunity should be too.</span></h2>
              <p className="mx-auto mt-4 max-w-[560px] text-[17px] leading-[27px] text-[#444]">Pathways into talent acquisition, through structured learning, practical experience and mentorship.</p>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="mt-7 text-center">
              <Link href="/programs" className="inline-block rounded-lg px-6 py-3 text-[15px] font-medium text-white transition hover:opacity-90" style={{ background: GOLD }}>Explore Programs</Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 11. Partnerships. TODO: 95% client retention is not shown until Pooja confirms the figure and its measurement period. */}
      <section className="bg-white py-8 lg:py-[44px]">
        <div className="pw">
          <div className="mx-auto max-w-[760px] text-center">
            <p className={EYEBROW} style={{ color: RED }}>Built on trust</p>
            <h2 style={hd} className={`${H2} mt-3`}>Success is something we build together.</h2>
            <div className="mt-5 space-y-4 text-[17px] leading-[28px] text-[#333]">
              <p>The strength of a partnership is reflected in the value it creates over time. Across industries and stages of growth, organisations trust Hireginie to support some of their most important business decisions: finding the right people.</p>
              <p>We value every relationship as an opportunity to understand, contribute and grow together.</p>
            </div>
          </div>
          <p className={`${EYEBROW} mt-10 text-center`} style={{ color: GOLD }}>Trusted by businesses across industries</p>
          <div className="mt-4"><LogoMarquee /></div>
          <div className="mt-8 text-center">
            <Link href="/contact" className={btn}>Let&rsquo;s Build Your Next Great Team</Link>
          </div>
        </div>
      </section>

      {/* 12. FAQ */}
      <section className="bg-[#fffdfb] py-8 lg:py-[44px]">
        <div className="pw">
          <p className={`${EYEBROW} text-center`} style={{ color: GOLD }}>Get to know us better</p>
          <h2 style={hd} className={`${H2} mt-3 text-center`}>A little more about Hireginie.</h2>
          <div className="mx-auto mt-8 max-w-[850px]">
            {FAQ.map((f, i) => (
              <details key={f.q} open={i === 0} className="group border-t border-[#e6dadd] py-5 last:border-b">
                <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 text-[18px] font-medium [&::-webkit-details-marker]:hidden">
                  <span style={hd}>{f.q}</span>
                  <span className="text-[24px] leading-none text-[#b93743] transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 max-w-[740px] text-[16px] leading-[26px] text-[#444]">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
