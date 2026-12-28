import Link from "next/link";
import { companies } from "@/content/companies";
import { navigation, site } from "@/content/site";
import { CompanyLogo } from "./CompanyLogo";

export function Footer() {
  return (
    <footer className="grid gap-8 rounded-panel bg-card px-panel-x pt-[clamp(28px,4vw,56px)] pb-6">
      <div className="flex flex-wrap justify-between gap-x-12 gap-y-6">
        <p>
          <b className="font-semibold">{site.legalName}</b>
          {site.footerAddressLines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </p>
        <ul className="flex flex-wrap gap-x-[26px]">
          {navigation.map(({ label, href }) => (
            <li key={href}>
              <Link href={href} className="flex min-h-11 items-center text-ink no-underline hover:text-gs-it">
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-5 rounded-2xl border border-line px-[26px] py-[22px] [--k:1.08px]">
        <span>Our group companies</span>
        {companies.map(({ id, name }) => (
          <span key={id} role="img" aria-label={name} className="h-[calc(19*var(--k))]">
            <CompanyLogo company={id} />
          </span>
        ))}
      </div>
      <p className="text-[14px] text-soft">
        {site.copyright} {site.imageNote}
      </p>
    </footer>
  );
}
