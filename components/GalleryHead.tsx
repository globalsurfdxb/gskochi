type Props = { title: string; flush?: boolean; children: React.ReactNode };

export function GalleryHead({ title, flush, children }: Props) {
  return (
    <section
      className={`grid grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] items-end gap-x-column gap-y-4 px-[clamp(4px,1vw,12px)] pb-[clamp(8px,1.4vw,20px)] max-[761px]:grid-cols-[minmax(0,1fr)] ${flush ? "" : "pt-[clamp(20px,3.4vw,56px)]"}`}
    >
      <h1 tabIndex={-1}>{title}</h1>
      <p className="text-[18px] text-soft">{children}</p>
    </section>
  );
}
