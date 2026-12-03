import Link from "next/link";
import { Domine } from "next/font/google";
import Reveal from "@/components/Reveal";
import LogoMarquee from "@/components/LogoMarquee";
import { ScrollBar, Float, StepsTimeline } from "@/components/about/ScrollFx";

// Preview of the new Services page. The live /services page is untouched.
export const metadata = {
  title: "Recruitment Services in India | Hireginie Talent Cloud",
  description:
    "IT and non-IT recruitment, executive search, volume hiring, Recruiter on Demand, Employer of Record, discreet reference checks and POSH compliance support from Hireginie Talent Cloud.",
  robots: { index: false, follow: false }, // preview only. Remove when this replaces /services.
};

const domine = Domine({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });
const hd = { fontFamily: domine.style.fontFamily };

const RED = "#b93743", GOLD = "#b89a60", TEAL = "#316B64";
const EYEBROW = "font-mono text-[12px] uppercase tracking-[0.16em]";
const H2 = "text-[30px] font-semibold leading-[1.12] lg:text-[44px]";
const SEC = "py-8 lg:py-[44px]";
const btn = "rounded-lg bg-[#b93743] px-6 py-3 text-[15px] font-medium text-white transition hover:bg-[#9c2d39]";
const btnLine = "rounded-lg border border-[#b93743] px-6 py-3 text-[15px] font-medium text-[#b93743] transition hover:bg-white";

const PILLARS = [
  { t: "Precision", d: "Relevant talent identified through focused sourcing and industry expertise.", c: RED },
  { t: "Reach", d: "Access to a diverse talent network across industries, functions and geographies.", c: GOLD },
  { t: "Agility", d: "Recruitment support that adapts to your hiring priorities and business growth.", c: TEAL },
  { t: "Partnership", d: "A recruitment team that understands your objectives and takes ownership of the search.", c: "#6b4fa0" },
];

type Solution = { id: string; t: string; tag: string; paras: string[]; caps?: string[]; ideal?: string; cta: string; short: string };
const SOLUTIONS: Solution[] = [
  {
    id: "talent-search", t: "Talent Search & Advisory", short: "Talent Search", tag: "Find the talent that moves your business forward.",
    paras: [
      "Finding the right candidate takes more than matching keywords on a résumé. It requires an understanding of your industry, the role, the talent market and the capabilities your business needs.",
      "Our domain-focused recruiters combine strategic sourcing, collaborative talent discovery and structured screening to identify relevant professionals across IT and non-IT functions.",
      "We support businesses at different stages of growth, from emerging startups building their core teams to established organisations expanding into new functions and markets.",
    ],
    caps: ["Permanent recruitment across IT and non-IT functions.", "Specialist and niche talent sourcing.", "Mid-level and senior-level hiring.", "Cross-functional recruitment.", "Volume and business expansion hiring.", "Candidate screening and interview coordination.", "Offer management and joining follow-ups."],
    ideal: "Organisations looking for a dependable recruitment partner across multiple roles, functions and experience levels.",
    cta: "Discuss Your Hiring Requirements",
  },
  {
    id: "executive-search", t: "Executive Search", short: "Executive Search", tag: "Exceptional leadership changes the trajectory of a business.",
    paras: [
      "Leadership hiring demands a deeper understanding of business strategy, organisational culture and long-term vision.",
      "Our executive search practice focuses on identifying and engaging senior professionals who bring the experience, judgement and leadership capabilities needed to drive meaningful business outcomes.",
      "Through confidential search strategies, targeted headhunting and focused evaluation, we help organisations approach critical leadership appointments with clarity and confidence.",
    ],
    caps: ["CXO and C-suite recruitment.", "Senior management and functional leadership hiring.", "Confidential and discreet executive searches.", "Targeted headhunting.", "Leadership talent mapping.", "Candidate evaluation and professional alignment.", "Discreet reference checks."],
    ideal: "Founders, boards and organisations seeking senior leaders for growth, transformation or strategic business expansion.",
    cta: "Find Your Next Leader",
  },
  {
    id: "recruiter-on-demand", t: "Recruiter on Demand (RPO)", short: "Recruiter on Demand", tag: "The recruitment expertise you need, when you need it.",
    paras: [
      "Hiring demands change as businesses evolve. Building a permanent internal recruitment team for every phase of growth may not always be the most effective approach.",
      "Our Recruiter on Demand solution gives you access to experienced recruitment professionals who work as an extension of your internal talent acquisition team.",
      "Whether you are experiencing a sudden increase in hiring requirements, expanding into new markets or managing multiple recruitment mandates, we help strengthen your hiring capabilities without additional permanent recruitment headcount commitments.",
    ],
    caps: ["Dedicated recruitment professionals.", "Recruitment Process Outsourcing.", "Support for internal talent acquisition teams.", "Recruitment mandate management.", "Scalable sourcing and screening support.", "Interview coordination and candidate engagement.", "Flexible recruitment support aligned with business requirements."],
    ideal: "Growing organisations, lean HR teams and businesses experiencing changing or high-volume recruitment demands.",
    cta: "Extend Your Recruitment Team",
  },
  {
    id: "volume-hiring", t: "Volume Hiring", short: "Volume Hiring", tag: "Build at scale without losing sight of the individual.",
    paras: [
      "Expanding a workforce requires more than a high volume of applications. It requires an organised recruitment approach, consistent candidate evaluation and coordinated execution.",
      "Our distributed recruitment network enables us to support multiple hiring mandates across locations, functions and experience levels.",
      "By combining collaborative sourcing with structured screening, we help businesses manage larger recruitment requirements while maintaining a focus on candidate relevance.",
    ],
    caps: ["Large-scale recruitment requirements.", "Multiple-position hiring.", "Business expansion and workforce ramp-up.", "Multi-location recruitment.", "Coordinated candidate screening.", "Recruitment pipeline management.", "Interview scheduling and joining support."],
    ideal: "Organisations launching new teams, expanding operations, entering new markets or managing increased workforce requirements.",
    cta: "Plan Your Next Hiring Expansion",
  },
  {
    id: "employer-of-record", t: "Employer of Record (EOR)", short: "Employer of Record", tag: "Focus on growing your business. We support the employment responsibilities.",
    paras: [
      "Expanding your workforce can bring additional administrative responsibilities, from employee onboarding and payroll to benefits and employment compliance.",
      "Through our Employer of Record solution, Hireginie manages agreed employment responsibilities by placing your designated employees on our payroll.",
      "You retain oversight of their day-to-day work and business responsibilities, while we support the administrative aspects of employment.",
    ],
    caps: ["Employee onboarding and employment documentation.", "Payroll administration.", "Salary disbursement.", "Employee benefits administration.", "Applicable statutory compliance support.", "Employment records and documentation.", "Ongoing employment administration."],
    ideal: "Organisations looking to expand their workforce while reducing the administrative responsibilities associated with employment.",
    cta: "Discuss Your Workforce Requirements",
  },
  {
    id: "reference-checks", t: "Discreet Reference Checks", short: "Reference Checks", tag: "Greater clarity before critical hiring decisions.",
    paras: [
      "A résumé and an interview offer valuable insights, but important hiring decisions often require a deeper understanding of a candidate's professional history.",
      "Our discreet reference check service helps you gain relevant perspectives from former colleagues and professional associates, subject to appropriate authorisation and confidentiality requirements.",
      "The objective is to complement your evaluation process with meaningful professional insights, helping you make informed decisions with greater confidence.",
    ],
    caps: ["Confidential professional reference checks.", "Previous employment and professional relationship insights.", "Feedback on professional capabilities.", "Leadership and collaboration insights.", "Reference support for senior and critical positions.", "Confidential reporting."],
    ideal: "Organisations making leadership appointments, specialist hires or other critical recruitment decisions.",
    cta: "Make Your Next Hire With Confidence",
  },
  {
    id: "posh", t: "POSH Compliance Support", short: "POSH Compliance", tag: "Respectful workplaces build stronger organisations.",
    paras: [
      "A safe and inclusive workplace is fundamental to building trust, professional confidence and sustainable business growth.",
      "Our POSH compliance support is designed to help organisations strengthen their approach to the prevention of sexual harassment and foster a culture of respect, responsibility and workplace safety.",
      "We believe that building exceptional teams also means creating an environment where every individual can contribute with dignity and confidence.",
      "Speak with our team to understand the compliance support available for your organisation.",
    ],
    cta: "Discuss POSH Compliance",
  },
];

const NEEDS = [
  { t: "I need to fill specialist or permanent positions.", d: "Find relevant professionals across technology and non-technology functions.", l: "Explore Talent Acquisition", h: "#talent-search" },
  { t: "I need an exceptional leader.", d: "Identify senior professionals who align with your organisation's strategic direction.", l: "Explore Executive Search", h: "#executive-search" },
  { t: "My recruitment team needs additional support.", d: "Extend your internal hiring capabilities with dedicated recruitment expertise.", l: "Explore Recruiter on Demand", h: "#recruiter-on-demand" },
  { t: "I need to build an entire team.", d: "Manage larger recruitment requirements through coordinated, scalable hiring support.", l: "Explore Volume Hiring", h: "#volume-hiring" },
  { t: "I need help managing employment responsibilities.", d: "Simplify workforce administration through Employer of Record services.", l: "Explore EOR", h: "#employer-of-record" },
  { t: "I want greater confidence before making a critical hire.", d: "Gain additional professional insights through discreet reference checks.", l: "Explore Reference Checks", h: "#reference-checks" },
];

const INDUSTRIES = [
  { t: "Banking & Financial Services", d: "Banking, insurance, NBFCs, investment advisory and financial services." },
  { t: "FinTech, WealthTech & InsurTech", d: "Businesses transforming financial products, services and digital customer experiences." },
  { t: "Technology & SaaS", d: "Software, product companies, digital platforms and technology-driven businesses." },
  { t: "E-commerce & Quick Commerce", d: "Online marketplaces, digital retail and fast-growing commerce businesses." },
  { t: "Consumer Brands & FMCG", d: "Beauty, personal care, lifestyle, apparel and consumer goods." },
  { t: "D2C & Luxury Retail", d: "Direct-to-consumer brands, jewellery and premium retail businesses." },
  { t: "Healthcare & HealthTech", d: "Healthcare services, medical technology and health-focused businesses." },
  { t: "Manufacturing & Automotive", d: "Manufacturing, industrial products and automotive businesses." },
  { t: "Logistics & Supply Chain", d: "Logistics, supply chain operations and emerging distribution businesses." },
  { t: "Real Estate & Infrastructure", d: "Real estate, hospitality, infrastructure and event management." },
];

const STEPS = [
  { t: "Discover & Understand", tag: "It begins with a conversation.", d: "We understand your business, hiring objectives, role requirements, timelines and expectations to establish a clear direction for the search." },
  { t: "Define & Strategise", tag: "Build the right search approach.", d: "We identify relevant talent pools, sourcing channels and candidate profiles aligned with your requirements." },
  { t: "Source & Engage", tag: "Reach the right professionals.", d: "Our recruiters and collaborative sourcing network identify and engage relevant candidates across industries and geographies." },
  { t: "Screen & Evaluate", tag: "Go beyond the résumé.", d: "Candidates are screened against the requirements of the role, including their professional experience, relevant capabilities, expectations and availability." },
  { t: "Shortlist & Present", tag: "Make every profile count.", d: "Relevant candidate profiles are shared with your team, enabling more focused hiring conversations and informed evaluations." },
  { t: "Coordinate & Refine", tag: "Keep the process moving.", d: "We support interview coordination, candidate communication and feedback management, refining the search as requirements evolve." },
  { t: "Offer & Onboard", tag: "Support the final mile.", d: "We assist with offer discussions, candidate engagement and joining follow-ups to support a smoother transition from selection to employment." },
];

const ADVANTAGES = [
  { t: "The collaborative sourcing advantage", d: "Our nationwide network expands the reach of every search, helping us access talent beyond conventional sourcing channels." },
  { t: "Domain-led recruitment", d: "Industry-focused professionals bring relevant market understanding and screening expertise to your hiring requirements." },
  { t: "Precision over volume", d: "Our focus is on identifying relevant candidates rather than overwhelming your team with résumés." },
  { t: "Flexibility as you grow", d: "Our recruitment solutions adapt to different hiring volumes, business stages and workforce requirements." },
  { t: "Technology with human judgement", d: "We use recruitment technology to support efficient sourcing and screening while keeping professional understanding central to the process." },
  { t: "A commitment to shared success", d: "We approach your hiring requirements with accountability, clear communication and a focus on building lasting professional relationships." },
];

const PARTNERS = [
  { t: "Startups", tag: "Build your foundation.", d: "From early specialist hires to your first leadership appointments, find the people who can turn your business vision into reality.", c: "#fbe3e6", f: RED },
  { t: "Growing Businesses", tag: "Build for your next stage.", d: "Strengthen your capabilities, expand your teams and identify talent that supports sustainable business growth.", c: "#e3f0ed", f: TEAL },
  { t: "Established Enterprises", tag: "Build with precision.", d: "Address complex recruitment requirements through specialist hiring, executive search and dedicated recruitment support.", c: "#f6edd8", f: "#9a7a38" },
  { t: "HR & Talent Acquisition Teams", tag: "Extend your capabilities.", d: "Access additional recruitment expertise, sourcing support and dedicated professionals when your internal hiring team needs greater bandwidth.", c: "#efe9f6", f: "#6b4fa0" },
];

const FAQ = [
  { q: "What recruitment services does Hireginie offer?", a: "We provide permanent IT and non-IT recruitment, executive search, volume hiring, Recruiter on Demand, Employer of Record, discreet reference checks and POSH compliance support." },
  { q: "Do you recruit for both IT and non-IT positions?", a: "Yes. Our recruitment expertise spans technology and non-technology functions, including specialist, operational, managerial and leadership positions." },
  { q: "Do you provide recruitment services across India?", a: "Yes. Our fully remote recruitment model enables us to support hiring requirements across different cities, industries and geographical locations throughout India." },
  { q: "Can you support multiple hiring requirements simultaneously?", a: "Yes. Our collaborative recruitment network enables us to support multiple mandates and larger hiring requirements. The recruitment approach is structured around your expected hiring volumes and timelines." },
  { q: "How quickly can you share candidate profiles?", a: "Timelines depend on the complexity of the role, seniority, talent availability and specific hiring requirements. We discuss expected timelines with you at the beginning of the engagement." },
  { q: "How do you assess candidates before sharing their profiles?", a: "Our recruiters screen candidates against the agreed role requirements, relevant professional experience, capabilities, compensation expectations and availability before presenting suitable profiles." },
  { q: "Can you handle confidential leadership hiring?", a: "Yes. Our executive search practice supports targeted and discreet leadership recruitment, including senior management and CXO mandates." },
  { q: "How does Recruiter on Demand work?", a: "Hireginie provides dedicated recruitment professionals who support your talent acquisition requirements as an extension of your internal team. The engagement is aligned with your hiring needs and agreed scope of work." },
  { q: "What is an Employer of Record?", a: "An Employer of Record supports the formal employment and agreed administrative responsibilities of designated employees, including payroll, employment documentation and applicable compliance, while your organisation manages their day-to-day work." },
  { q: "How much do your recruitment services cost?", a: "Our commercial arrangements depend on the selected service, hiring requirements, engagement model and scope of work. Speak with our team to discuss a proposal aligned with your business needs." },
  { q: "Do you provide support after a candidate accepts an offer?", a: "We support candidate communication and joining follow-ups as part of the agreed recruitment engagement." },
  { q: "How do we get started?", a: "Book a consultation or share your hiring requirements with us. Our team will understand your objectives, recommend a suitable recruitment approach and discuss the next steps." },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebPage", name: "Recruitment Services | Hireginie Talent Cloud", inLanguage: "en-IN" },
    { "@type": "FAQPage", mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ],
};

export default function ServicesNew() {
  return (
    <div className="page-scale bg-[#fffdfb] text-[#3b252a]" style={{ fontFamily: "Satoshi, sans-serif" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <style>{`.kw{font-family:${domine.style.fontFamily} !important;font-style:italic;color:#b93743;font-weight:500}.svc{scroll-margin-top:110px}`}</style>
      <ScrollBar />

      {/* 1. Hero */}
      <section className="relative overflow-hidden bg-[#f3c4cb]">
        <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-[360px] w-[360px] rounded-full bg-[#fbe3e6]/70" />
        <div aria-hidden className="pointer-events-none absolute -bottom-32 -left-20 h-[300px] w-[300px] rounded-full bg-[#fbe3e6]/50" />
        <div className="pw relative py-10 text-center lg:py-[56px]">
          <Reveal>
            <p className={EYEBROW} style={{ color: RED }}>Hireginie talent search &amp; advisory</p>
            <h1 style={hd} className="mx-auto mt-4 max-w-[900px] text-[40px] font-semibold leading-[1.06] lg:text-[68px]">The right talent. <span className="kw !text-[40px] !font-medium lg:!text-[68px]">The right direction.</span></h1>
            <p className="mx-auto mt-5 max-w-[760px] text-[19px] font-medium leading-[28px] text-[#3b252a] lg:text-[22px] lg:leading-[32px]">Strategic recruitment services for IT and non-IT hiring across India.</p>
            <div className="mx-auto mt-4 max-w-[760px] space-y-3 text-[16px] leading-[26px] text-[#3b252a]/80 lg:text-[17px]">
              <p>Every business ambition begins with the people who bring it to life. At Hireginie, we bring together deep industry expertise, dedicated recruitment professionals and a nationwide talent network to help you make better hiring decisions.</p>
              <p>From specialist positions and leadership mandates to building teams at scale, our recruitment solutions are designed around your business objectives, timelines and evolving workforce needs.</p>
            </div>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link href="/contact" className={btn}>Book a Consultation</Link>
              <a href="#solutions" className={btnLine}>Explore Our Solutions</a>
            </div>
            <div className="mx-auto mt-8 grid max-w-[760px] grid-cols-1 gap-2 border-t border-[#b93743]/25 pt-5 sm:grid-cols-3">
              {["Precision in search.", "Expertise in selection.", "Partnership in growth."].map((w) => (
                <p key={w} style={hd} className="text-[17px] font-semibold text-[#3b252a] lg:text-[19px]">{w}</p>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. Our approach */}
      <section className={`bg-white ${SEC}`}>
        <div className="pw">
          <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-[64px]">
            <Reveal>
              <p className={EYEBROW} style={{ color: RED }}>Beyond the job description</p>
              <h2 style={hd} className={`${H2} mt-3`}>We understand your business <span className="kw !text-[30px] !font-medium lg:!text-[44px]">before we search for your people.</span></h2>
              <div className="mt-6 space-y-4 text-[17px] leading-[27px] text-[#333]">
                <p>Successful recruitment begins with understanding what your business is building, where it is headed and the kind of talent that can take it forward.</p>
                <p>We look beyond qualifications and résumés to understand professional capabilities, industry experience, career aspirations and alignment with your organisational goals.</p>
                <p>Our collaborative recruitment model brings together a nationwide sourcing network and experienced domain specialists, helping you access relevant talent while maintaining precision throughout the hiring process.</p>
              </div>
              <p className="kw mt-6 border-l-[3px] border-[#b93743] pl-5 !text-[20px] !leading-[30px] lg:!text-[24px] lg:!leading-[34px]">The objective is simple: fewer irrelevant profiles, better hiring conversations and more confident decisions.</p>
            </Reveal>
            <div className="grid content-start gap-3 sm:grid-cols-2">
              {PILLARS.map((p, i) => (
                <Float key={p.t} amount={[10, 22, 16, 28][i]}>
                  <Reveal delay={i * 0.06}>
                    <div className="h-full rounded-2xl border border-[#efe6e8] bg-[#fffdfb] p-6 shadow-[0_18px_36px_-28px_rgba(185,55,67,0.4)]" style={{ borderTop: `4px solid ${p.c}` }}>
                      <span className="font-mono text-[12px] tracking-[0.16em]" style={{ color: p.c }}>0{i + 1}</span>
                      <h3 style={hd} className="mt-2 text-[24px] font-semibold leading-[30px]">{p.t}</h3>
                      <p className="mt-2 text-[15px] leading-[24px] text-[#444]">{p.d}</p>
                    </div>
                  </Reveal>
                </Float>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Recruitment solutions */}
      <section id="solutions" className={`svc bg-[#fbe3e6]/60 ${SEC}`}>
        <div className="pw">
          <Reveal>
            <p className={`${EYEBROW} text-center`} style={{ color: RED }}>Expertise across the talent lifecycle</p>
            <h2 style={hd} className="mx-auto mt-3 max-w-[900px] text-center text-[34px] font-semibold leading-[1.1] lg:text-[52px]">Different hiring needs. <span className="kw !text-[34px] !font-medium lg:!text-[52px]">Dedicated solutions.</span></h2>
            <p className="mx-auto mt-4 max-w-[740px] text-center text-[17px] leading-[27px] text-[#444] lg:text-[18px]">No two businesses hire the same way. Whether you need a specialist, an exceptional leader, an extended recruitment team or workforce administration support, we offer solutions aligned with your requirements.</p>
          </Reveal>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {SOLUTIONS.map((s, i) => (
              <a key={s.id} href={`#${s.id}`} className="rounded-full border border-[#b93743]/30 bg-white px-4 py-1.5 text-[14px] text-[#3b252a] transition hover:border-[#b93743] hover:text-[#b93743]">
                <span className="mr-1.5 font-mono text-[11px] text-[#b89a60]">0{i + 1}</span>{s.short}
              </a>
            ))}
          </div>

          <div className="mt-8 space-y-5">
            {SOLUTIONS.map((s, i) => (
              <Reveal key={s.id}>
                <article id={s.id} className="svc relative overflow-hidden rounded-[24px] bg-white p-6 shadow-[0_24px_50px_-36px_rgba(185,55,67,0.45)] lg:p-10">
                  <span aria-hidden style={hd} className="pointer-events-none absolute -right-2 -top-6 text-[130px] font-bold leading-none text-[#b93743] opacity-[0.06] lg:text-[190px]">0{i + 1}</span>
                  <div className="relative grid gap-6 lg:grid-cols-[0.8fr_1.4fr] lg:gap-[56px]">
                    <div>
                      <span className="inline-block rounded-full border border-[#b93743]/40 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[#b93743]">Solution 0{i + 1}</span>
                      <h3 style={hd} className="mt-4 text-[30px] font-semibold leading-[1.1] lg:text-[40px]">{s.t}</h3>
                      <p className="kw mt-3 !text-[19px] !leading-[28px] lg:!text-[22px] lg:!leading-[32px]">{s.tag}</p>
                    </div>
                    <div>
                      <div className="space-y-3 text-[16px] leading-[26px] text-[#333] lg:text-[17px]">
                        {s.paras.map((p) => <p key={p}>{p}</p>)}
                      </div>
                      {s.caps && (
                        <>
                          <p className={`${EYEBROW} mt-6`} style={{ color: GOLD }}>Our capabilities</p>
                          <ul className="mt-3 grid gap-x-8 gap-y-2 sm:grid-cols-2">
                            {s.caps.map((c) => (
                              <li key={c} className="flex gap-2.5 text-[15px] leading-[23px] text-[#3b252a]/90">
                                <span aria-hidden className="mt-[9px] h-[6px] w-[6px] shrink-0 rounded-full bg-[#b93743]" />
                                {c}
                              </li>
                            ))}
                          </ul>
                        </>
                      )}
                      {s.ideal && (
                        <p className="mt-6 rounded-xl bg-[#fbe3e6]/70 px-5 py-4 text-[15px] leading-[24px] text-[#3b252a]">
                          <b className="mr-1 font-semibold" style={{ color: RED }}>Ideal for:</b>{s.ideal}
                        </p>
                      )}
                      <Link href="/contact" className={`${btn} mt-6 inline-block`}>{s.cta}</Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Find the right solution */}
      <section className={`bg-white ${SEC}`}>
        <div className="pw">
          <Reveal>
            <p className={`${EYEBROW} text-center`} style={{ color: RED }}>Built around your business</p>
            <h2 style={hd} className={`${H2} mt-3 text-center`}>What does your next stage of <span className="kw !text-[30px] !font-medium lg:!text-[44px]">growth need?</span></h2>
          </Reveal>
          <div className="mt-8 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {NEEDS.map((n, i) => (
              <Reveal key={n.t} delay={i * 0.04}>
                <a href={n.h} className="group flex h-full flex-col rounded-2xl border border-[#efe6e8] bg-[#fffdfb] p-6 transition hover:-translate-y-1 hover:border-[#b93743] hover:bg-[#fbe3e6]/50">
                  <h3 style={hd} className="text-[21px] font-semibold leading-[28px]">{n.t}</h3>
                  <p className="mt-2 flex-1 text-[15px] leading-[24px] text-[#555]">{n.d}</p>
                  <span className="mt-4 text-[15px] font-medium text-[#b93743]">{n.l} <span aria-hidden className="inline-block transition group-hover:translate-x-1">&rarr;</span></span>
                </a>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <div className="mt-6 flex flex-col items-center justify-between gap-5 rounded-[22px] bg-[#fbe3e6] px-6 py-7 text-center lg:flex-row lg:px-10 lg:text-left">
              <div>
                <h3 style={hd} className="text-[24px] font-semibold leading-[32px] lg:text-[30px]">Not sure which solution is right for your business?</h3>
                <p className="mt-2 max-w-[640px] text-[16px] leading-[26px] text-[#3b252a]/85">Tell us what you are looking to achieve. We will help you identify the recruitment approach that aligns with your requirements.</p>
              </div>
              <Link href="/contact" className={`${btn} shrink-0`}>Speak to Our Experts</Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. Industries */}
      <section className={`bg-[#fffdfb] ${SEC}`}>
        <div className="pw">
          <Reveal>
            <p className={`${EYEBROW} text-center`} style={{ color: RED }}>Depth of expertise. Breadth of reach.</p>
            <h2 style={hd} className={`${H2} mt-3 text-center`}>Every industry is different. <span className="kw !text-[30px] !font-medium lg:!text-[44px]">We hire accordingly.</span></h2>
            <p className="mx-auto mt-4 max-w-[760px] text-center text-[17px] leading-[27px] text-[#444]">Effective recruitment requires an understanding of the environment in which talent operates. From established industries to emerging business models, our recruitment expertise spans diverse sectors, helping us understand the skills, experience and professional capabilities that matter within each market.</p>
          </Reveal>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {INDUSTRIES.map((x, i) => (
              <Reveal key={x.t} delay={(i % 5) * 0.04}>
                <div className="h-full rounded-2xl border border-[#efe6e8] bg-white p-5 transition hover:-translate-y-1 hover:border-[#b93743]">
                  <span className="font-mono text-[12px] tracking-[0.16em] text-[#b89a60]">{String(i + 1).padStart(2, "0")}</span>
                  <h3 style={hd} className="mt-2 text-[17px] font-semibold leading-[23px]">{x.t}</h3>
                  <p className="mt-2 text-[14px] leading-[21px] text-[#555]">{x.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="kw mx-auto mt-8 max-w-[760px] text-center !text-[19px] !leading-[28px] lg:!text-[24px] lg:!leading-[34px]">Different industries. Distinct challenges. One recruitment partner committed to understanding yours.</p>
          <div className="mt-6 text-center"><Link href="/contact" className={btnLine}>Explore Industries We Serve</Link></div>
        </div>
      </section>

      {/* 6. Hiring process */}
      <section className={`bg-white ${SEC}`}>
        <div className="pw">
          <Reveal>
            <p className={`${EYEBROW} text-center`} style={{ color: RED }}>Clarity at every step</p>
            <h2 style={hd} className={`${H2} mx-auto mt-3 max-w-[820px] text-center`}>From understanding your vision <span className="kw !text-[30px] !font-medium lg:!text-[44px]">to finding your people.</span></h2>
            <p className="mx-auto mt-4 max-w-[720px] text-center text-[17px] leading-[27px] text-[#444]">Recruitment should be a structured, collaborative and transparent experience. Our hiring process is designed to keep your requirements at the centre of every decision, from the initial conversation to the candidate&rsquo;s joining.</p>
          </Reveal>
          <div className="mt-9"><StepsTimeline items={STEPS} hd={hd} /></div>
          <p className="kw mx-auto mt-8 max-w-[720px] text-center !text-[19px] !leading-[28px] lg:!text-[24px] lg:!leading-[34px]">A structured process. A dedicated team. A shared commitment to getting the hire right.</p>
          <div className="mt-6 text-center"><Link href="/contact" className={btn}>Start Your Hiring Journey</Link></div>
        </div>
      </section>

      {/* 7. The Hireginie advantage */}
      <section className={`bg-[#fbe3e6]/60 ${SEC}`}>
        <div className="pw">
          <Reveal>
            <p className={`${EYEBROW} text-center`} style={{ color: RED }}>What makes us different</p>
            <h2 style={hd} className={`${H2} mx-auto mt-3 max-w-[900px] text-center`}>Greater reach. Deeper expertise. <span className="kw !text-[30px] !font-medium lg:!text-[44px]">Better hiring conversations.</span></h2>
            <p className="mx-auto mt-4 max-w-[760px] text-center text-[17px] leading-[27px] text-[#444]">We believe recruitment works best when scale and personal attention complement each other. Our fully remote recruitment model brings together professionals across India, allowing us to combine the reach of a distributed network with the expertise and accountability of dedicated recruiters.</p>
          </Reveal>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {ADVANTAGES.map((a, i) => (
              <Float key={a.t} amount={[8, 18, 10, 18, 8, 18][i]}>
                <Reveal delay={(i % 3) * 0.05} className="h-full">
                  <div className="h-full rounded-2xl bg-white p-6 shadow-[0_18px_36px_-28px_rgba(185,55,67,0.4)]">
                    <span style={hd} className="text-[34px] font-semibold leading-none text-[#b93743]/30">0{i + 1}</span>
                    <h3 style={hd} className="mt-3 text-[20px] font-semibold leading-[27px]">{a.t}</h3>
                    <p className="mt-2 text-[15px] leading-[24px] text-[#444]">{a.d}</p>
                  </div>
                </Reveal>
              </Float>
            ))}
          </div>
          <p className="kw mx-auto mt-8 max-w-[760px] text-center !text-[19px] !leading-[28px] lg:!text-[24px] lg:!leading-[34px]">Your recruitment challenges deserve more than a standard approach. They deserve a partner who understands what is at stake.</p>
        </div>
      </section>

      {/* 8. Who we partner with */}
      <section className={`bg-white ${SEC}`}>
        <div className="pw">
          <Reveal>
            <p className={`${EYEBROW} text-center`} style={{ color: RED }}>Expertise for every stage of growth</p>
            <h2 style={hd} className={`${H2} mx-auto mt-3 max-w-[820px] text-center`}>Wherever your business is headed, <span className="kw !text-[30px] !font-medium lg:!text-[44px]">the right people can take you further.</span></h2>
          </Reveal>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {PARTNERS.map((p, i) => (
              <Reveal key={p.t} delay={i * 0.05} className="h-full">
                <div className="group relative h-full min-h-[260px] overflow-hidden rounded-[22px] p-6 transition duration-300 hover:-translate-y-1" style={{ background: p.c }}>
                  <span aria-hidden style={{ ...hd, color: p.f }} className="pointer-events-none absolute -bottom-6 -right-2 text-[130px] font-bold leading-none opacity-[0.12]">0{i + 1}</span>
                  <h3 style={hd} className="relative text-[24px] font-semibold leading-[30px]">{p.t}</h3>
                  <p className="kw relative mt-1 !text-[16px]" style={{ color: p.f }}>{p.tag}</p>
                  <p className="relative mt-3 text-[15px] leading-[24px] text-[#3b252a]/85">{p.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="kw mx-auto mt-8 max-w-[720px] text-center !text-[19px] !leading-[28px] lg:!text-[24px] lg:!leading-[34px]">Different stages of business. Different talent priorities. Recruitment solutions that evolve with you.</p>
        </div>
      </section>

      {/* 9. Trusted partnerships. TODO: 95% client retention stays hidden until Pooja confirms the figure and its reporting period. */}
      <section className={`bg-[#fffdfb] ${SEC}`}>
        <div className="pw">
          <Reveal>
            <p className={`${EYEBROW} text-center`} style={{ color: RED }}>Our work. Our relationships.</p>
            <h2 style={hd} className={`${H2} mt-3 text-center`}>Great partnerships are built <span className="kw !text-[30px] !font-medium lg:!text-[44px]">on shared success.</span></h2>
            <div className="mx-auto mt-4 max-w-[740px] space-y-3 text-center text-[17px] leading-[27px] text-[#444]">
              <p>We measure the value of our work not simply by the positions we help fill, but by the professional relationships we build and the long-term progress we help enable.</p>
              <p>Across industries and stages of growth, businesses choose Hireginie to support their talent requirements with expertise, consistency and care.</p>
            </div>
          </Reveal>
          <div className="mx-auto mt-8 grid max-w-[900px] grid-cols-1 gap-6 rounded-[22px] border border-[#efe6e8] bg-white px-6 py-8 text-center sm:grid-cols-3">
            {[["80+", "Recruitment professionals"], ["Pan India", "Talent reach"], ["Since 2021", "Building recruitment partnerships"]].map(([n, l]) => (
              <div key={l}>
                <b style={hd} className="block text-[34px] font-semibold leading-none text-[#b93743] lg:text-[44px]">{n}</b>
                <span className="mt-2 block text-[14px] leading-[21px] text-[#3b252a]/75">{l}</span>
              </div>
            ))}
          </div>
          <p className={`${EYEBROW} mt-9 text-center`} style={{ color: GOLD }}>Trusted by businesses across industries</p>
          <div className="mt-4"><LogoMarquee /></div>
          <div className="mt-8 text-center"><Link href="/contact" className={btn}>Let&rsquo;s Build Your Next Great Team</Link></div>
        </div>
      </section>

      {/* 10. Inclusive recruitment */}
      <section className={`bg-[#fbe3e6]/60 ${SEC}`}>
        <div className="pw">
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_1fr] lg:gap-[64px]">
            <Reveal>
              <p className={EYEBROW} style={{ color: RED }}>A broader perspective on talent</p>
              <h2 style={hd} className={`${H2} mt-3`}>Exceptional capability does not always <span className="kw !text-[30px] !font-medium lg:!text-[44px]">follow a conventional career path.</span></h2>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="space-y-4 text-[17px] leading-[27px] text-[#333]">
                <p>We believe businesses benefit when they have access to a broader range of experiences, perspectives and professional capabilities.</p>
                <p>Our approach to recruitment recognises talent beyond geographical limitations, career breaks and conventional backgrounds.</p>
                <p>Through the Hireginie Recruiter Academy, we also invest in developing recruitment professionals from underrepresented backgrounds, creating meaningful career pathways while expanding the perspectives within our own talent network.</p>
              </div>
              <p className="kw mt-5 !text-[19px] !leading-[28px] lg:!text-[22px] lg:!leading-[32px]">It is part of our commitment to building a recruitment business where professional excellence and inclusive opportunity go hand in hand.</p>
              <Link href="/about-new" className={`${btnLine} mt-6 inline-block`}>Discover Our Purpose</Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 11. FAQ */}
      <section className={`bg-white ${SEC}`}>
        <div className="pw">
          <p className={`${EYEBROW} text-center`} style={{ color: GOLD }}>Before we begin</p>
          <h2 style={hd} className={`${H2} mt-3 text-center`}>Everything you need to know about working with us.</h2>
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

      {/* 12. Closing call to action */}
      <section className={`bg-[#fffdfb] ${SEC}`}>
        <div className="pw">
          <div className="rounded-[26px] bg-[#fbe3e6] px-6 py-12 text-center lg:py-[64px]">
            <p className={EYEBROW} style={{ color: RED }}>Your ambition. Our expertise.</p>
            <h2 style={hd} className="mx-auto mt-3 max-w-[820px] text-[32px] font-semibold leading-[1.1] lg:text-[52px]">The future of your business begins with <span className="kw !text-[32px] !font-medium lg:!text-[52px]">the people you hire today.</span></h2>
            <p className="mx-auto mt-5 max-w-[700px] text-[17px] leading-[27px] text-[#3b252a]/85">Whether you are building your first team, expanding your workforce or searching for your next exceptional leader, we are here to help you find the people who can move your business forward. Let&rsquo;s understand what you are building and find the talent to help you get there.</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link href="/contact" className={btn}>Book a Consultation</Link>
              <Link href="/contact" className={btnLine}>Share Your Hiring Requirements</Link>
            </div>
            <p className="mt-6 text-[16px] text-[#3b252a]">
              <a href="tel:+919415088702" className="font-medium hover:text-[#b93743]">+91 9415088702</a>
              <span className="mx-3 text-[#b93743]/50">|</span>
              <a href="mailto:contactus@hireginie.com" className="font-medium hover:text-[#b93743]">contactus@hireginie.com</a>
            </p>
            <div className="mx-auto mt-8 max-w-[520px] border-t border-[#b93743]/25 pt-6">
              <p style={hd} className="text-[19px] font-semibold">Looking for your next career opportunity?</p>
              <Link href="/programs" className={`${btnLine} mt-3 inline-block`}>Explore Open Positions</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
