"use client";

import Link from "next/link";

export const APPLY_EVENT = "gs:apply";

/** Opens the application form with this role selected. */
export function ApplyLink({ role, title }: { role: string; title: string }) {
  return (
    <Link
      className="btn"
      href={`/careers?role=${role}#apply`}
      aria-label={`Apply for this role: ${title}`}
      onClick={() => window.dispatchEvent(new CustomEvent(APPLY_EVENT, { detail: role }))}
    >
      Apply for this role
    </Link>
  );
}
