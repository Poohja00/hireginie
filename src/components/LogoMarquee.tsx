"use client";

import Image from "next/image";
import { LOGOS, LOGO_H, LOGO_NAME } from "@/components/home/HomeLanding";

// Same running client-logo strip as the home page.
export default function LogoMarquee() {
  return (
    <div className="marquee marquee-mask overflow-hidden">
      <div className="animate-marquee flex w-max">
        {[...LOGOS, ...LOGOS].map((f, i) => (
          <div key={i} className="flex h-[72px] shrink-0 items-center px-8">
            <Image src={`/logo/${f}`} alt={i < LOGOS.length ? `${LOGO_NAME[f]} logo` : ""} width={130} height={46} unoptimized loading="eager" className={`${LOGO_H[f]} w-auto max-w-none object-contain`} />
          </div>
        ))}
      </div>
    </div>
  );
}
