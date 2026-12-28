import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="panel grid min-h-[50vh] content-center justify-items-start gap-6">
      <h1 tabIndex={-1}>We can’t find that page</h1>
      <Link className="btn" href="/">
        Back to home
      </Link>
    </section>
  );
}
