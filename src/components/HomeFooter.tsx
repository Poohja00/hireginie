import Image from "next/image";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { Facebook01Icon, InstagramIcon, Linkedin01Icon } from "@hugeicons/core-free-icons";
import { LEGAL } from "@/data/legal";

const SOCIAL = "grid h-[42px] w-[42px] place-items-center rounded-full bg-gradient-to-br from-[#cf4a5a] to-[#b93743] text-white shadow-[0_6px_16px_rgba(185,55,67,0.28)] transition-transform hover:-translate-y-0.5";
const LINK = "transition-colors hover:text-[#b93743]";

const COLS: { h: string; items: { t: string; href: string }[] }[] = [
  { h: "Company", items: [{ t: "About us", href: "/about" }, { t: "Our team", href: "/about#team" }, { t: "Careers", href: "/contact" }, { t: "Insights", href: "/blogs" }] },
  {
    h: "Solutions",
    items: [
      { t: "Executive Search", href: "/services" },
      { t: "Talent Acquisition", href: "/services" },
      { t: "Employer of Record", href: "/services" },
      { t: "POSH Compliance", href: "/services" },
      { t: "Recruiter on Demand (RPO)", href: "/services" },
      { t: "Reference Check", href: "/services" },
    ],
  },
  { h: "Programs", items: [{ t: "Beyond Bias", href: "/programs#beyond-bias" }, { t: "Accelerator", href: "/programs#accelerator" }, { t: "Industries we serve", href: "/#industries" }] },
];


// Footer for the home and about pages (pink gradient, Domine headings, Satoshi body). The default Footer stays for every other page.
// Desktop sizes come from the .hm-foot rules in globals.css (measured from the 1086px design).
export default function HomeFooter() {
  return (
    <footer id="site-footer" className="hm-foot bg-[#fbf9f9] text-[#3b252a]" style={{ fontFamily: "Satoshi, sans-serif" }}>
      <div className="mx-auto grid w-full max-w-[1100px] gap-10 px-6 pb-8 pt-14 lg:contents">
        <div className="lg:contents">
          <Image src="/logo/hireginiemasterlogos/logo-b.png" alt="Hireginie Talent Cloud" width={216} height={70} className="hm-foot-logo mb-5 h-[52px] w-auto" />
          <p className="hm-foot-about max-w-[360px] text-[16px] leading-relaxed text-[#555]">
            Pan India IT and non-IT recruitment, run by a fully remote team.
          </p>
          <div className="hm-foot-soc mt-6 flex gap-4">
            <a href="#" aria-label="Facebook" className={SOCIAL}>
              <HugeiconsIcon icon={Facebook01Icon} size="46%" />
            </a>
            <a href="#" aria-label="LinkedIn" className={SOCIAL}>
              <HugeiconsIcon icon={Linkedin01Icon} size="46%" />
            </a>
            <a href="#" aria-label="Instagram" className={SOCIAL}>
              <HugeiconsIcon icon={InstagramIcon} size="46%" />
            </a>
          </div>
        </div>

        <div className="hm-foot-cols grid grid-cols-2 gap-8 sm:grid-cols-4">
          {COLS.map((c) => (
            <div key={c.h}>
              <h4 className="text-[17px] font-medium">{c.h}</h4>
              <ul className="mt-4 space-y-2 text-[14px] text-[#222]">
                {c.items.map((i) => (
                  <li key={i.t}>{i.href.includes("#") ? <a href={i.href} className={LINK}>{i.t}</a> : <Link href={i.href} className={LINK}>{i.t}</Link>}</li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h4 className="text-[17px] font-medium">Contact</h4>
            <ul className="mt-4 space-y-2 text-[14px] text-[#222]">
              <li><a href="tel:+919415088702" className={LINK}>+91 9415088702</a></li>
              <li><a href="mailto:contactus@hireginie.com" className={LINK}>contactus@hireginie.com</a></li>
              <li className="hm-foot-addr leading-snug">Fully remote,<br />serving all of India</li>
            </ul>
          </div>
        </div>

        <div className="hm-foot-rule border-t border-[#e2c9cb] lg:border-0" />
        <div className="hm-foot-bot flex flex-col items-start justify-between gap-3 text-[12px] text-[#222] sm:flex-row sm:items-center">
          <span>© 2026 Hireginie Talent Cloud. All rights reserved.</span>
          <nav className="flex flex-wrap gap-x-5 gap-y-1">
            {LEGAL.map((l) => (
              // plain link on purpose: Next's Link garbles the address when jumping between sections on the same page
              <a key={l.id} href={`/legal#${l.id}`} className={LINK}>{l.title}</a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
