import Link from "next/link";
import Reveal from "@/components/Reveal";

// Closing box on every page: type the role and the hiring form opens with it filled in.
export default function CtaBanner() {
  return (
    <section className="bg-white px-5 pb-14 pt-2 lg:px-8">
      <Reveal>
        <div className="mx-auto flex max-w-[1136px] flex-col gap-5 rounded-2xl border border-[#f2d3d8] bg-[#fff5f6] px-6 py-7 lg:flex-row lg:items-center lg:justify-between lg:px-9">
          <div className="text-center lg:text-left">
            <h2 className="text-[22px] font-semibold leading-snug tracking-[-0.02em]">Tell us the role. We reply in a day.</h2>
            <p className="mt-1 text-[14px] text-[#5a484d]">
              Looking for a job? <Link href="/contact?for=job" className="font-medium text-[#a52f3a] underline underline-offset-4">Send us your CV</Link>
            </p>
          </div>
          <form action="/contact" className="flex w-full flex-col gap-2 sm:flex-row lg:max-w-[480px]">
            <input type="hidden" name="for" value="hire" />
            <input name="role" maxLength={200} aria-label="Role you want to fill" placeholder="Which role are you hiring for?" className="min-w-0 flex-1 rounded-xl border border-[#e3c4ca] bg-white px-4 py-2.5 text-[15px] text-[#2a1d21] outline-none placeholder:text-[#6f5d62] focus:border-[#b93743] focus:ring-4 focus:ring-[#b93743]/15" />
            <button type="submit" className="shrink-0 rounded-xl bg-[#b93743] px-5 py-2.5 text-[15px] font-medium text-white transition-colors hover:bg-[#a52f3a]">Start hiring</button>
          </form>
        </div>
      </Reveal>
    </section>
  );
}
