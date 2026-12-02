"use client";

import { usePathname } from "next/navigation";
import HomeFooter from "@/components/HomeFooter";
import CtaBanner from "@/components/CtaBanner";
import FloatingCta from "@/components/FloatingCta";

export default function SiteChrome() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin") || pathname?.startsWith("/unauthorized")) return null;

  // Same footer everywhere. The contact form and policy pages need no closing box.
  return (
    <>
      {pathname !== "/legal" && pathname !== "/contact" && <CtaBanner />}
      {pathname !== "/legal" && pathname !== "/contact" && <FloatingCta />}
      <HomeFooter />
    </>
  );
}
