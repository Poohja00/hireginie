import type { CSSProperties } from "react";
import Reveal from "@/components/Reveal";

type Item = { y: string; t: string; d: string };

// Heights of the four steps on large screens (px). The line and dots follow the tops.
const H = [210, 282, 354, 426];

export default function JourneyStairs({ items, hd }: { items: Item[]; hd: CSSProperties }) {
  return (
    <div className="relative">
      <style>{`.jline{stroke-dasharray:6 8;animation:jdash 1.6s linear infinite}@keyframes jdash{to{stroke-dashoffset:-14}}@keyframes jping{70%{box-shadow:0 0 0 14px rgba(185,55,67,0)}}.jdot{animation:jping 2.6s infinite}@media (prefers-reduced-motion:reduce){.jline,.jdot{animation:none}}`}</style>

      {/* Dashed climbing line that joins the tops of the steps */}
      <svg aria-hidden viewBox="0 0 1000 480" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-[480px] w-full lg:block">
        <polyline
          className="jline"
          fill="none"
          stroke="#b93743"
          strokeWidth="1.6"
          vectorEffect="non-scaling-stroke"
          points={H.map((h, i) => `${125 + i * 250},${480 - h - 22}`).join(" ")}
        />
      </svg>

      <div className="grid gap-4 lg:grid-cols-4 lg:items-end lg:gap-0">
        {items.map((j, i) => {
          const last = i === items.length - 1;
          return (
            <div key={j.y} className="lg:px-[6px]">
              <Reveal delay={i * 0.15}>
                <div
                  style={{ ["--h" as string]: `${H[i]}px` } as CSSProperties}
                  className={`relative overflow-hidden rounded-t-[22px] border-t-[3px] border-[#b93743] px-6 pb-7 pt-8 lg:h-[var(--h)] ${
                    last
                      ? "bg-gradient-to-b from-[#b93743] to-[#d9707a] text-white shadow-[0_30px_60px_-30px_rgba(185,55,67,0.7)]"
                      : "bg-gradient-to-b from-[#fbe3e6] to-white"
                  }`}
                >
                  <span className={`jdot absolute left-6 top-[-11px] h-[19px] w-[19px] rounded-full border-4 ${last ? "border-[#b93743] bg-white" : "border-white bg-[#b93743]"}`} />
                  <div
                    style={{ ...hd, WebkitTextStroke: `1.5px ${last ? "#fff" : "#b93743"}` }}
                    className="text-[48px] font-bold leading-none text-transparent lg:text-[56px]"
                  >
                    {j.y}
                  </div>
                  <b style={hd} className="mt-3 block text-[19px] font-semibold leading-[26px]">{j.t}</b>
                  <p className={`mt-2 text-[14px] leading-[21px] ${last ? "text-white/90" : "text-[#444]"}`}>{j.d}</p>
                  {last && (
                    <div className="mt-6">
                      <span style={hd} className="block text-[64px] font-bold leading-none lg:text-[84px]">80+</span>
                      <span className="mt-1 block text-[13px] uppercase tracking-[0.14em] text-white/85">specialists, one team</span>
                    </div>
                  )}
                </div>
              </Reveal>
            </div>
          );
        })}
      </div>
    </div>
  );
}
