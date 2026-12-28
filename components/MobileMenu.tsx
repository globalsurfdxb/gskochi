"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type Props = { links: { label: string; href: string; current: boolean }[] };

const round = "grid size-12 flex-none place-items-center rounded-full border border-line text-ink hover:border-gs-it hover:text-gs-it";

function Icon({ path }: { path: string }) {
  return (
    <svg viewBox="0 0 20 20" className="size-5 fill-none stroke-current stroke-2 [stroke-linecap:round]" aria-hidden="true">
      <path d={path} />
    </svg>
  );
}

/** Slides in from the right. The dialog element keeps focus inside and closes on Escape. */
export function MobileMenu({ links }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const close = () => dialog.current?.close();

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const wide = window.matchMedia("(min-width: 761px)");
    const closeWhenWide = () => wide.matches && dialog.current?.close();
    root.style.overflow = "hidden";
    wide.addEventListener("change", closeWhenWide);
    return () => {
      root.style.overflow = "";
      wide.removeEventListener("change", closeWhenWide);
    };
  }, [open]);

  return (
    <div className="min-[761px]:hidden">
      <button
        type="button"
        aria-label="Open menu"
        aria-haspopup="dialog"
        aria-expanded={open}
        className={round}
        onClick={() => {
          dialog.current?.showModal();
          setOpen(true);
        }}
      >
        <Icon path="M3 6h14M3 14h14" />
      </button>
      <dialog
        ref={dialog}
        aria-label="Menu"
        onClose={() => setOpen(false)}
        // The panel covers the whole dialog, so a click on the dialog itself is a click outside.
        onClick={(event) => event.target === event.currentTarget && close()}
        className="slide-menu"
      >
        <div className="flex min-h-full flex-col gap-4 px-6 py-[clamp(26px,calc(2vw+14px),30px)]">
          <button type="button" aria-label="Close menu" className={`${round} self-end`} onClick={close}>
            <Icon path="M4 4l12 12M16 4 4 16" />
          </button>
          <nav aria-label="Main" className="flex flex-col">
            {links.map(({ label, href, current }) => (
              <Link
                key={href}
                href={href}
                onClick={close}
                aria-current={current ? "page" : undefined}
                className={
                  href === "/contact"
                    ? "btn mt-7"
                    : "flex min-h-[60px] items-center border-b border-line text-[22px] text-ink no-underline hover:text-gs-it aria-[current]:font-semibold aria-[current]:text-gs-it"
                }
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
      </dialog>
    </div>
  );
}
