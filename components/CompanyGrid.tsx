import Link from "next/link";
import { companies } from "@/content/companies";
import { CompanyLogo } from "./CompanyLogo";

// Four columns, then two (up to 1020px), then one (up to 520px).
const cell = [
  "flex flex-col gap-[18px] border-line border-l px-[clamp(16px,2vw,30px)] pt-1",
  "first:border-l-0 first:pl-0",
  "max-[1021px]:[&:nth-child(3)]:border-l-0 max-[1021px]:[&:nth-child(3)]:pl-0",
  "max-[521px]:gap-2.5 max-[521px]:border-t max-[521px]:border-l-0 max-[521px]:px-0 max-[521px]:pt-6 max-[521px]:pb-[18px]",
].join(" ");

export function CompanyGrid() {
  return (
    <div className="grid grid-cols-4 [--k:clamp(1.05px,.105vw,1.6px)] max-[1021px]:grid-cols-2 max-[1021px]:gap-y-9 max-[1021px]:[--k:1.4px] max-[521px]:grid-cols-1 max-[521px]:gap-y-0">
      {companies.map(({ id, name, description, link }) => {
        const linkClass = "inline-flex min-h-11 items-center";
        return (
          <div key={id} className={cell}>
            <h3 aria-label={name} className="h-[calc(26*var(--k))]">
              <CompanyLogo company={id} />
            </h3>
            <p className="flex-1 text-soft">{description}</p>
            {link.href.startsWith("/") ? (
              <Link href={link.href} aria-label={`${link.label}: ${name}`} className={linkClass}>
                {link.label}
              </Link>
            ) : (
              <a href={link.href} className={linkClass}>
                {link.label}
              </a>
            )}
          </div>
        );
      })}
    </div>
  );
}
