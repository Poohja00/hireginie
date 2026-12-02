import Link from "next/link";
import { Domine } from "next/font/google";
import Reveal from "@/components/Reveal";

const domine = Domine({ variable: "--font-domine", subsets: ["latin"], weight: ["400", "500", "600", "700"] });

// Shared look for the inner pages, matching Home and About: Domine headings, Satoshi body,
// the crimson breadcrumb bar and a large left-aligned intro. Styles live under .site-page in globals.css.
export const wrap = "pw";
export const TITLE = "text-center text-[30px] font-semibold leading-[1.15] tracking-[-0.03em] lg:text-[40px]";
export const SUB = "mx-auto mt-4 max-w-[720px] text-center text-[17px] text-[#333] lg:text-[20px] lg:leading-[30px]";
export const CARD = "rounded-2xl border border-[#efe6e8] bg-white transition-all duration-300 hover:border-[#e8c7cc] hover:shadow-[0_24px_50px_-30px_rgba(120,30,50,0.35)]";
export const ICON = "grid h-12 w-12 place-items-center rounded-xl bg-[#fff1f3] text-accent [&_svg]:h-6 [&_svg]:w-6";

export default function SitePage({
  crumb,
  title,
  intro,
  children,
}: {
  crumb: string;
  title?: React.ReactNode;
  intro?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`site-page ${domine.variable} bg-white text-dark`}>
      {/* page header: same soft glow and centred title as the home page */}
      <div className="relative overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[340px] bg-[radial-gradient(60%_70%_at_50%_0%,#fde8eb_0%,rgba(255,255,255,0)_70%)]" />
        <div className="pw relative flex justify-center pt-10 text-[13px] text-[#8a7a7e]">
          <span><Link href="/" className="hover:text-accent">Home</Link> / <b className="font-medium text-accent">{crumb}</b></span>
        </div>
        {title && (
          <section className={`${wrap} relative pt-5 text-center`}>
            <Reveal>
              <h1 className="mx-auto max-w-[820px] text-[36px] font-semibold leading-[1.08] tracking-[-0.035em] lg:text-[52px]">{title}</h1>
              {intro && <p className="mx-auto mt-5 max-w-[620px] text-[17px] leading-[1.6] text-[#6b5b5f] lg:text-[18px]">{intro}</p>}
            </Reveal>
          </section>
        )}
      </div>
      {children}
    </div>
  );
}
