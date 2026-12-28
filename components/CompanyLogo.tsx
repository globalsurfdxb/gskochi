import type { CSSProperties } from "react";
import type { CompanyId } from "@/content/types";

const logos: Record<CompanyId, { symbol: string; width: number; height: number }> = {
  it: { symbol: "l-it", width: 63, height: 19 },
  digital: { symbol: "l-dig", width: 111, height: 24 },
  security: { symbol: "l-sec", width: 161, height: 23 },
  av: { symbol: "l-av", width: 71, height: 19 },
};

/** Decorative: give the parent the accessible name. Its size follows --k on the parent. */
export function CompanyLogo({ company }: { company: CompanyId }) {
  const { symbol, width, height } = logos[company];
  return (
    <svg
      className="company-logo"
      style={{ "--w": width, "--h": height } as CSSProperties}
      viewBox={`0 0 ${width} ${height}`}
      aria-hidden="true"
    >
      <use href={`#${symbol}`} />
    </svg>
  );
}
