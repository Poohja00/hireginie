"use client";

import { useEffect } from "react";

// Arriving from another page with /legal#section does not scroll by itself here, so do it once the page is ready.
export default function JumpToSection() {
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;
    const timer = setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "instant", block: "start" }), 100);
    return () => clearTimeout(timer);
  }, []);
  return null;
}
