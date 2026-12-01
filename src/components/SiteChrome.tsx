"use client";

import { usePathname } from "next/navigation";
import HomeFooter from "@/components/HomeFooter";
import CtaBanner from "@/components/CtaBanner";

export default function SiteChrome() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin") || pathname?.startsWith("/unauthorized")) return null;

  // Same footer everywhere. Home, About and the policy page have no CTA box.
  return (
    <>
      {pathname !== "/" && pathname !== "/about" && pathname !== "/legal" && <CtaBanner />}
      <HomeFooter />
    </>
  );
}
