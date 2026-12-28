"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/** After moving to another page, puts focus on its title so keyboard and screen reader users start there. */
export function RouteFocus() {
  const pathname = usePathname();
  const previous = useRef(pathname);
  useEffect(() => {
    if (previous.current === pathname) return;
    previous.current = pathname;
    if (window.location.hash) return;
    document.querySelector<HTMLElement>("main h1")?.focus({ preventScroll: true });
  }, [pathname]);
  return null;
}
