import Image from "next/image";
import type { Photo } from "@/content/types";
import { PageTitle } from "./PageTitle";

/** Title and introduction at the top of About and Careers. */
export function PageIntro({ lines, children }: { lines: [string, string]; children: React.ReactNode }) {
  return (
    <section className="panel grid grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] items-end gap-x-column gap-y-5 max-[901px]:grid-cols-[minmax(0,1fr)]">
      <PageTitle lines={lines} />
      <p className="text-[18px] text-soft">{children}</p>
    </section>
  );
}

export function SectionHead({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-[clamp(28px,4vw,52px)] grid grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] items-end gap-x-column gap-y-[18px] max-[761px]:grid-cols-[minmax(0,1fr)]">
      <h2>{title}</h2>
      <p className="text-[18px] text-soft">{children}</p>
    </div>
  );
}

type SplitProps = { photo: Photo; title: string; children: React.ReactNode; action: React.ReactNode };

/** White panel: text on the left, photo on the right. */
export function TextWithPhoto({ photo, title, children, action }: SplitProps) {
  return (
    <section className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] overflow-hidden rounded-panel bg-card max-[761px]:grid-cols-[minmax(0,1fr)]">
      <div className="grid content-center gap-[22px] px-panel-x py-panel-y">
        <h2>{title}</h2>
        <p className="text-[18px] text-soft">{children}</p>
        <div className="flex flex-wrap gap-3">{action}</div>
      </div>
      <Image
        src={photo.image}
        alt={photo.alt}
        sizes="(max-width: 760px) 100vw, 54vw"
        className="min-h-[300px] max-[761px]:-order-1 max-[761px]:aspect-[1.5] max-[761px]:min-h-0"
      />
    </section>
  );
}

/** Photo beside a blue panel. */
export function PhotoWithBluePanel({ photo, title, children, action }: SplitProps) {
  return (
    <section className="grid grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] gap-gutter max-[761px]:grid-cols-[minmax(0,1fr)]">
      <div className="relative min-h-[clamp(260px,38vw,680px)] overflow-hidden rounded-panel bg-photo">
        <Image src={photo.image} alt={photo.alt} fill sizes="(max-width: 760px) 100vw, 57vw" />
      </div>
      <div className="panel panel-blue flex flex-col items-start justify-between gap-8">
        <div>
          <h2>{title}</h2>
          <p className="mt-4">{children}</p>
        </div>
        {action}
      </div>
    </section>
  );
}
