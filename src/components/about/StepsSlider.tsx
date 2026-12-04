"use client";

import { useEffect, useRef, useState } from "react";

const YEARS = [2021, 2022, 2023, 2024, 2025, 2026];
const HEIGHTS = [56, 84, 112, 140, 168, 196];

// A simple rising graph, one bar per year. When it scrolls into view the bars rise and a curved arrow draws upward with them.
// fluid: fills its box width; bars, gaps and arrow scale together via percentages.
export default function StepsSlider({ fluid = false }: { fluid?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [go, setGo] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setGo(true); io.disconnect(); } }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} aria-hidden className={fluid ? "" : "mt-5 max-w-[380px]"}>
      <style>{`.arrowline{stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset 2.6s cubic-bezier(.45,0,.35,1) .2s}.arrowgo .arrowline{stroke-dashoffset:0}.arrowhead{opacity:0;transition:opacity .4s ease 2.5s}.arrowgo .arrowhead{opacity:1}@media (prefers-reduced-motion:reduce){.arrowline{stroke-dashoffset:0;transition:none}.arrowhead{opacity:1;transition:none}}`}</style>
      <div className={fluid ? "relative aspect-[380/232] w-full" : "relative h-[232px]"}>
        <div className={`absolute inset-x-0 bottom-0 flex items-end ${fluid ? "h-full gap-[3.2%]" : "gap-[12px]"}`}>
          {HEIGHTS.map((h, i) => (
            <div
              key={i}
              style={{
                height: fluid ? `${(h / 232) * 100}%` : h,
                background: i === 5 ? "linear-gradient(180deg,#b93743,#cf5f6a)" : ["#ffffff", "#fdf0f1", "#fbe6e9", "#f8d9dd", "#f3c4cb"][i],
                transformOrigin: "bottom",
                transform: go ? "scaleY(1)" : "scaleY(0)",
                transition: `transform .7s cubic-bezier(.3,.7,.3,1) ${0.2 + i * 0.4}s`,
              }}
              className={`${fluid ? "flex-1" : "w-[52px]"} rounded-t-lg border-t-[3px] ${i === 5 ? "border-[#b93743]" : "border-[#b93743]/60"} ${i < 5 ? "border-x border-[#efe6e8]" : ""}`}
            />
          ))}
        </div>
        <svg viewBox="0 0 380 232" className={`pointer-events-none absolute inset-0 h-full w-full ${go ? "arrowgo" : ""}`}>
          <path className="arrowline" pathLength={1} d="M6 130 C 120 128, 230 80, 352 18" fill="none" stroke="#b93743" strokeWidth="2.5" strokeLinecap="round" />
          <polygon className="arrowhead" points="362.7,12.6 353.4,25.1 347,12.7" fill="#b93743" />
        </svg>
      </div>
      <div className={`mt-2 flex ${fluid ? "gap-[3.2%]" : "gap-[12px]"}`}>
        {YEARS.map((y) => (
          <span key={y} className={`${fluid ? "flex-1" : "w-[52px]"} text-center font-mono text-[12px] tracking-wide text-[#3b252a]/70`}>{y}</span>
        ))}
      </div>
    </div>
  );
}
