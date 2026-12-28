import Link from "next/link";
import { site } from "@/content/site";
import { GsLogo } from "./GsLogo";
import { MainNav } from "./MainNav";

export function Header() {
  return (
    <header className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1.5 rounded-panel bg-card px-[clamp(16px,2vw,26px)] py-3.5">
      <Link href="/" aria-label={`${site.name}, home`} className="flex min-h-12 items-center text-ink no-underline">
        <GsLogo />
      </Link>
      <MainNav />
    </header>
  );
}
