import Link from "next/link";
import { companies } from "@/content/companies";
import { navigation, site, social } from "@/content/site";
import { CompanyLogo } from "./CompanyLogo";

const socialLinks = [
  {
    label: "Instagram",
    href: social.instagram,
    icon: "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5ZM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM17.5 6.5h.01",
  },
  {
    label: "LinkedIn",
    href: social.linkedin,
    icon: "M5 2h14a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3ZM7 10.5V17M7 7h.01M11.5 17v-6.5M11.5 13.5a2.75 2.75 0 0 1 5.5 0V17",
  },
];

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
        <ul className="flex flex-wrap gap-x-[26px] max-[561px]:grid max-[561px]:w-full max-[561px]:grid-cols-3 max-[561px]:gap-x-3 max-[561px]:border-t max-[561px]:border-line max-[561px]:pt-3">
          {navigation.map(({ label, href }) => (
            <li key={href}>
              <Link href={href} className="flex min-h-11 items-center text-ink no-underline hover:text-gs-it">
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      {/* One row on wide screens, label above the logos on tablets, two aligned columns on phones. */}
      <div className="flex items-center justify-between gap-x-10 gap-y-5 rounded-2xl border border-line px-[26px] py-[22px] [--k:1.08px] max-[901px]:flex-col max-[901px]:items-stretch max-[761px]:[--k:.9px] max-[561px]:px-[18px] max-[561px]:py-5 max-[561px]:[--k:clamp(.7px,calc(.28vw-.16px),1.08px)]">
        <span className="max-[561px]:text-[15px] max-[561px]:text-soft">Our group companies</span>
        <div className="contents max-[901px]:flex max-[901px]:justify-between max-[561px]:grid max-[561px]:grid-cols-[auto_auto] max-[561px]:gap-x-4 max-[561px]:gap-y-5">
          {companies.map(({ id, name }) => (
            <span key={id} role="img" aria-label={name} className="h-[calc(19*var(--k))]">
              <CompanyLogo company={id} />
            </span>
          ))}
        </div>
      </div>
      <div className="flex flex-wrap-reverse items-center justify-between gap-x-10 gap-y-4">
        <p className="text-[14px] text-soft">
          {site.copyright} {site.imageNote}
        </p>
        <ul className="flex gap-x-[26px]">
          {socialLinks.map(({ label, href, icon }) => (
            <li key={label}>
              <a href={href} className="flex min-h-11 items-center gap-2 text-ink no-underline hover:text-gs-it">
                <svg
                  viewBox="0 0 24 24"
                  className="size-5 fill-none stroke-current stroke-2 [stroke-linecap:round] [stroke-linejoin:round]"
                  aria-hidden="true"
                >
                  <path d={icon} />
                </svg>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
