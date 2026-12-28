"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigation } from "@/content/site";
import { MobileMenu } from "./MobileMenu";

/** Links in a row from 761px up, and a slide-in menu on smaller screens. */
export function MainNav() {
  const pathname = usePathname();
  const links = navigation.map((item) => ({
    ...item,
    current: item.href === "/" ? pathname === "/" : pathname === item.href || pathname.startsWith(`${item.href}/`),
  }));

  return (
    <>
      <nav aria-label="Main" className="flex items-center gap-x-[clamp(14px,2.2vw,32px)] max-[761px]:hidden">
        {links.map(({ label, href, current }) => (
          <Link
            key={href}
            href={href}
            aria-current={current ? "page" : undefined}
            className={`flex min-h-11 items-center no-underline ${href === "/contact" ? "btn-nav" : "text-ink hover:text-gs-it aria-[current]:font-semibold aria-[current]:text-gs-it"}`}
          >
            {label}
          </Link>
        ))}
      </nav>
      <MobileMenu links={links} />
    </>
  );
}
