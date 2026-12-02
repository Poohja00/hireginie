"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { DM_Sans, Domine } from "next/font/google";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  BankIcon, Building03Icon, Car01Icon, CogIcon, Coins01Icon, ComputerProgramming01Icon, CorporateIcon, CrownIcon, Diamond02Icon, Factory02Icon, FlashIcon, Home01Icon, Hospital01Icon, Hotel01Icon, Location01Icon, MoneyBag02Icon, Package01Icon, PerfumeIcon, Rocket01Icon, Shield01Icon, ShoppingBag01Icon, ShoppingCart02Icon, StethoscopeIcon, TShirtIcon, TruckDeliveryIcon, UserCheck01Icon, UserGroupIcon, Wallet01Icon,
} from "@hugeicons/core-free-icons";
import { HomeServices, HomeSteps, HomeWhy, HomePrograms, HomeTestimonials } from "@/components/home/HomeSections";
import { HomeInsights, HomeFaqs } from "@/components/home/HomeMore";
import CountUp from "@/components/CountUp";

const domine = Domine({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });
type IconSvgObject = React.ComponentProps<typeof HugeiconsIcon>["icon"];

const sans = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "600"] });

const STATS = [
  // TODO-CLEANUP: 750+ is a stand-in number, replace with the real count before launch
  { n: "750+", l: "Successful hires", i: UserCheck01Icon },
  { n: "25+", l: "Industries served", i: CorporateIcon },
  { n: "Pan India", l: "Talent network", i: Location01Icon },
  { n: "50+", l: "Specialised recruiters", i: UserGroupIcon },
];

// per-logo heights for the carousel: normalised so every logo has about the same visual area (scaled 0.88 from a 190px width / 64px height cap)
const LOGO_H: Record<string, string> = {
  "ACT-t.png": "h-[31px]",
  "ihx_logo.svg": "h-[43px]",
  "MyGate_new_logo_1-01-1-t.png": "h-[24px]",
  "images-t.png": "h-[29px]",
  "synapx-s.png": "h-[41px]",
  "logo_Black-t.png": "h-[47px]",
  "awign-t.png": "h-[36px]",
  "nxtwave.svg": "h-[52px]",
  "scripbox.svg": "h-[40px]",
  "appsforbharat.svg": "h-[18px]",
  "iiitdm-t.webp": "h-[47px]",
  "wealthmax.png": "h-[51px]",
  "travclan.png": "h-[40px]",
  "hyperthink.png": "h-[51px]",
  "wishlink.png": "h-[58px]",
  "flxho.png": "h-[62px]",
  "noventiq.png": "h-[31px]",
  "shopdeck.png": "h-[32px]",
  "mikelegal.png": "h-[44px]",
};

// client names for the logo alt text
const LOGO_NAME: Record<string, string> = {
  "ACT-t.png": "ACT Fibernet",
  "ihx_logo.svg": "IHX",
  "MyGate_new_logo_1-01-1-t.png": "MyGate",
  "images-t.png": "Nova Benefits",
  "synapx-s.png": "Synapx",
  "logo_Black-t.png": "BigBadBikes",
  "awign-t.png": "Awign",
  "nxtwave.svg": "NxtWave",
  "scripbox.svg": "Scripbox",
  "appsforbharat.svg": "AppsForBharat",
  "iiitdm-t.webp": "IIITDM",
  "wealthmax.png": "Wealthmax",
  "travclan.png": "TravClan",
  "hyperthink.png": "Hyperthink",
  "wishlink.png": "Wishlink",
  "flxho.png": "FlxHo",
  "noventiq.png": "Noventiq",
  "shopdeck.png": "ShopDeck",
  "mikelegal.png": "MikeLegal",
};

const LOGOS = [
  "ACT-t.png",
  "ihx_logo.svg",
  "MyGate_new_logo_1-01-1-t.png",
  "images-t.png",
  "synapx-s.png",
  "logo_Black-t.png",
  // clients added 2026-10-21 (full logos where found, 256px icons where only the icon was available)
  "awign-t.png",
  "nxtwave.svg",
  "scripbox.svg",
  "appsforbharat.svg",
  "iiitdm-t.webp",
  "wealthmax.png",
  "travclan.png",
  "hyperthink.png",
  "wishlink.png",
  "flxho.png",
  "noventiq.png",
  "shopdeck.png",
  "mikelegal.png",
];

// Hugeicons (free, stroke rounded) for each industry. List taken from the pitch deck.
const INDUSTRIES: { n: string; i: IconSvgObject }[] = [
  { n: "SaaS & Tech", i: ComputerProgramming01Icon },
  { n: "Fintech", i: Wallet01Icon },
  { n: "BFSI", i: BankIcon },
  { n: "HealthTech", i: Hospital01Icon },
  { n: "E-commerce", i: ShoppingCart02Icon },
  { n: "FMCG", i: Factory02Icon },
  { n: "Insurance", i: Shield01Icon },
  { n: "WealthTech", i: MoneyBag02Icon },
  { n: "NBFC", i: Coins01Icon },
  { n: "MedTech", i: StethoscopeIcon },
  { n: "D2C Brands", i: ShoppingBag01Icon },
  { n: "Jewellery", i: Diamond02Icon },
  { n: "Luxury Retail", i: CrownIcon },
  { n: "Quick Commerce", i: FlashIcon },
  { n: "Beauty & Care", i: PerfumeIcon },
  { n: "Apparel", i: TShirtIcon },
  { n: "Logistics", i: TruckDeliveryIcon },
  { n: "Supply Chain", i: Package01Icon },
  { n: "Startups", i: Rocket01Icon },
  { n: "Manufacturing", i: CogIcon },
  { n: "Automobile", i: Car01Icon },
  { n: "Real Estate", i: Home01Icon },
  { n: "Hospitality", i: Hotel01Icon },
  { n: "Infrastructure", i: Building03Icon },
];

const rise = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.7, delay: 0.1 + i * 0.12, ease: [0.2, 0.7, 0.3, 1] as const } }),
};

const hd = { fontFamily: domine.style.fontFamily };

export default function HomeLanding() {
  return (
    <main className="bg-white text-[#3b252a] [&_h1]:[font-family:inherit] [&_h2]:[font-family:inherit] [&_h3]:[font-family:inherit]" style={{ fontFamily: `Satoshi, ${sans.style.fontFamily}` }}>
      <link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700&display=swap" precedence="default" />
      {/* Hero */}
      <section className="hm-hero relative overflow-hidden bg-gradient-to-b from-[#fcd9df] via-[#fde8ec] to-white">
          <div className="hm-hero-in grid items-center gap-6 px-6 pb-4 pt-[84px]">
            <div className="hm-hero-text">
              <motion.h1 variants={rise} custom={0} initial="hidden" animate="show" className="hm-tag text-[14px] font-semibold text-[#3b252a]">IT and Non-IT Recruitment for Growing Teams</motion.h1>
              <motion.p style={hd} variants={rise} custom={1} initial="hidden" animate="show" className="hm-h1 mt-0 text-[40px] font-semibold leading-[1.3] text-[#3b252a]">
                Your Next Great Hire{" "}<br className="hidden lg:block" />Starts Here.
              </motion.p>
              <motion.p variants={rise} custom={2} initial="hidden" animate="show" className="hm-p mt-6 text-[15px] leading-relaxed text-[#3b252a]">
                We help startups and enterprises across India hire for IT, non-IT, leadership and volume roles, with recruiters who know your industry.
              </motion.p>
              <motion.div variants={rise} custom={3} initial="hidden" animate="show" className="hm-btn-wrap mt-6 flex flex-wrap gap-3">
                <Link href="/contact" className="hm-btn inline-block cursor-pointer rounded-lg bg-gradient-to-r from-[#c0344f] to-[#ee6a76] px-8 py-3.5 text-center text-[14px] font-semibold text-white shadow-[0_10px_30px_rgba(192,52,79,0.35)] transition-transform hover:-translate-y-0.5">Start Hiring</Link>
                <Link href="/contact?for=job" className="hm-btn inline-block cursor-pointer rounded-lg border-[1.5px] border-[#b93743] bg-white/70 px-8 py-3.5 text-center text-[14px] font-semibold text-[#b93743] transition-colors hover:bg-[#b93743] hover:text-white">Find a Job</Link>
              </motion.div>
            </div>
            <motion.div className="hm-img" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 0.2 }}>
              <Image src="/hero-illustration-red-v4.webp" alt="Illustration of the Hireginie hiring process from sourcing to offer" width={816} height={673} priority sizes="(min-width:1024px) 50vw, 100vw" className="ml-auto h-auto max-h-[calc(100svh-150px)] w-full object-contain object-right [mask-image:radial-gradient(ellipse_at_center,#000_62%,transparent_100%)]" />
            </motion.div>
          </div>
        </section>

      {/* Numbers */}
      <section className="hm-sec-strip relative z-10 bg-white px-6 pt-8 lg:px-0 lg:pt-0">
        <div className="hm-wrap">
          <div className="hm-strip grid grid-cols-2 gap-y-6 rounded-2xl bg-white py-6 shadow-[0_14px_44px_rgba(120,30,50,0.12)] md:grid-cols-4">
            {STATS.map((x, i) => (
              <div key={x.l} className={`flex items-center justify-center gap-3 px-3 ${i ? "md:border-l md:border-black/10" : ""}`}>
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#fceced] text-[#b93743]"><HugeiconsIcon icon={x.i} size={22} /></span>
                <div>
                  <p style={hd} className="text-[22px] font-semibold leading-tight text-[#3b252a]"><CountUp value={x.n} /></p>
                  <p className="text-[13px] font-medium text-[#b3203f]">{x.l}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted by */}
      <section className="hm-trusted bg-[#fffafa] pb-12 pt-20">
        <h2 style={hd} className="hm-h2 text-center text-[clamp(26px,3vw,36px)] font-semibold">Trusted by Growing Businesses Across India</h2>
        <div className="marquee marquee-mask mt-10 overflow-hidden">
          <div className="animate-marquee flex w-max">
            {[...LOGOS, ...LOGOS].map((f, i) => (
              <div key={i} className="flex h-[72px] shrink-0 items-center px-8">
                {/* no fixed cell width, so the gap between neighbouring logos stays equal */}
                <Image src={`/logo/${f}`} alt={i < LOGOS.length ? `${LOGO_NAME[f]} logo` : ""} width={130} height={46} unoptimized loading="eager" className={`${LOGO_H[f]} w-auto max-w-none object-contain`} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <HomeServices />
      <HomeSteps />
      <HomeWhy />
      <HomeTestimonials />
      <svg width="0" height="0" className="absolute" aria-hidden><defs><linearGradient id="indGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f2707f" /><stop offset="1" stopColor="#c9243f" /></linearGradient></defs></svg>
      {/* Industries */}
      <section id="industries" className="hm-sec hm-ind bg-white pb-12 pt-12">
        <div className="hm-wrap mx-auto max-w-[88rem] px-6 text-center lg:px-0">
          <h2 style={hd} className="hm-h2 mt-4 text-[clamp(26px,3vw,36px)] font-semibold">Industries We Hire For</h2>
          <p className="hm-sub mt-3 text-[17px] text-[#5a4a4d]">IT, BFSI, fintech, healthcare, D2C, FMCG, e-commerce, manufacturing and more, across India.</p>
          <div className="hm-ind-row mt-14 grid grid-cols-3 gap-x-4 gap-y-8 sm:grid-cols-4 lg:grid-cols-8">
            {INDUSTRIES.map((x, k) => (
              <motion.div key={x.n} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (k % 8) * 0.05, duration: 0.5 }} className="hm-ind-cell group">
                <div className="hm-ind-circle mx-auto grid h-[68px] w-[68px] place-items-center rounded-full bg-[#fdf1f0] transition-all duration-300 group-hover:-translate-y-1.5">
                  <HugeiconsIcon icon={x.i} size={34} className="ind-grad" />
                </div>
                <p className="hm-ind-label mt-3 text-center text-[14px] font-semibold text-[#3b252a]">{x.n}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <HomePrograms />
      <HomeInsights />
      <HomeFaqs />
    </main>
  );
}
