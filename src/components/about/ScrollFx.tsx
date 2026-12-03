"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";

// A thin crimson line along the top edge that fills as the page is read.
export function ScrollBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.3 });
  return <motion.div aria-hidden style={{ scaleX }} className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#b93743]" />;
}

// Drifts its child gently against the scroll, so blocks move at slightly different speeds.
export function Float({ children, amount = 24, className = "" }: { children: ReactNode; amount?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [amount, -amount]);
  return <motion.div ref={ref} style={{ y }} className={className}>{children}</motion.div>;
}

// A pathway line that fills as it scrolls into view, with a milestone at each stop.
export function PathTrack({ steps }: { steps: { t: string; d: string }[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 90%", "center 50%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 90, damping: 22 });
  return (
    <div ref={ref} className="relative">
      <div className="absolute left-0 right-0 top-[14px] hidden h-[3px] rounded bg-[#b93743]/15 md:block" />
      <motion.div style={{ scaleX: fill }} className="absolute left-0 right-0 top-[14px] hidden h-[3px] origin-left rounded bg-[#b93743] md:block" />
      <ol className="relative grid gap-6 md:grid-cols-4 md:gap-4">
        {steps.map((s, i) => (
          <li key={s.t} className="flex gap-4 md:block">
            <span className="relative grid h-[31px] w-[31px] shrink-0 place-items-center rounded-full border-2 border-[#b93743] bg-white font-mono text-[12px] text-[#b93743]">{i + 1}</span>
            <div className="md:mt-3">
              <b className="block text-[17px] font-semibold leading-[24px] text-[#3b252a]">{s.t}</b>
              <span className="mt-1 block text-[14px] leading-[21px] text-[#555]">{s.d}</span>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

// A vertical line that fills in as its block scrolls through the screen.
export function DrawLine({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 55%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 22, mass: 0.4 });
  return (
    <div ref={ref} aria-hidden className={`absolute w-[2px] bg-[#b93743]/15 ${className}`}>
      <motion.div style={{ scaleY }} className="h-full w-full origin-top bg-[#b93743]" />
    </div>
  );
}

// A big two-line statement. The second line slides in and sharpens as the section scrolls into view.
export function Statement({ first, second }: { first: string; second: string }) {
  const ref = useRef<HTMLDivElement>(null);
  // Measured live from the element's position, so layout shifts above it cannot leave it stale.
  const scrollYProgress = useMotionValue(0);
  useEffect(() => {
    const update = () => {
      const r = ref.current?.getBoundingClientRect();
      if (!r) return;
      const vh = window.innerHeight;
      const start = vh * 0.9; // top edge at 90% of viewport
      const end = vh * 0.55 - r.height / 2; // center at 55% of viewport, expressed as top
      scrollYProgress.set(Math.min(1, Math.max(0, (start - r.top) / (start - end))));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [scrollYProgress]);
  const o2= useTransform(scrollYProgress, [0.15, 0.85], [0, 1]);
  const x2 = useTransform(scrollYProgress, [0.15, 0.85], [80, 0]);
  const blur2 = useTransform(scrollYProgress, [0.15, 0.85], [10, 0]);
  const filter2 = useTransform(blur2, (b) => `blur(${b}px)`);
  const line = useTransform(scrollYProgress, [0.5, 1], [0, 1]);
  const o1 = useTransform(scrollYProgress, [0, 0.4], [0.2, 1]);
  return (
    <div ref={ref} className="relative overflow-hidden rounded-[28px] bg-[#fbe3e6] px-5 py-12 text-center lg:py-[72px]">
      <motion.p style={{ opacity: o1 }} className="relative text-[40px] font-bold leading-[1.02] tracking-[-0.02em] text-[#3b252a] lg:text-[88px]">{first}</motion.p>
      <motion.p style={{ opacity: o2, x: x2, filter: filter2 }} className="kw relative mt-2 !text-[28px] !font-medium !leading-[1.1] sm:!text-[40px] lg:!text-[60px] xl:!text-[72px]">{second}</motion.p>
      <motion.span aria-hidden style={{ scaleX: line }} className="relative mx-auto mt-6 block h-[3px] w-[120px] origin-left bg-[#b93743]" />
    </div>
  );
}

// A vertical timeline whose red line fills as you scroll down through the steps.
export function StepsTimeline({ items, hd }: { items: { t: string; tag: string; d: string }[]; hd: React.CSSProperties }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 65%", "end 55%"] });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return (
    <ol ref={ref} className="relative mx-auto max-w-[860px]">
      <span aria-hidden className="absolute bottom-3 left-[19px] top-3 w-[2px] bg-[#e6dadd]" />
      <motion.span aria-hidden style={{ scaleY }} className="absolute bottom-3 left-[19px] top-3 w-[2px] origin-top bg-[#b93743]" />
      {items.map((it, i) => (
        <li key={it.t} className="relative flex gap-5 pb-8 last:pb-0">
          <span className="relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 border-[#b93743] bg-white font-mono text-[13px] text-[#b93743]">0{i + 1}</span>
          <div className="pt-1">
            <h3 style={hd} className="text-[22px] font-semibold leading-[28px] lg:text-[26px]">{it.t}</h3>
            <p className="kw mt-1 !text-[16px]">{it.tag}</p>
            <p className="mt-2 max-w-[640px] text-[16px] leading-[26px] text-[#444]">{it.d}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
