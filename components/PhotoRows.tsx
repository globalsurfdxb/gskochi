"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Photo } from "@/content/types";
import { photoRows } from "@/lib/gallery";
import { Lightbox } from "./Lightbox";

type Props = { title: string; photos: Photo[] };

/** All photos of one event in even rows. Each opens the photo viewer. */
export function PhotoRows({ title, photos }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState<number | null>(null);
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    const element = box.current;
    if (!element) return;
    const observer = new ResizeObserver(() => setWidth(element.clientWidth));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const ratios = photos.map(({ image }) => image.width / image.height);
  const single = photos.length === 1;

  const layout = (rows: number[][], className = "") =>
    rows.map((row) => (
      <div key={row.join()} className={`flex gap-[clamp(8px,.9vw,16px)] ${className}`}>
        {row.map((index) => {
          const photo = photos[index]!;
          const ratio = ratios[index]!;
          return (
            <button
              key={index}
              type="button"
              data-photo={index}
              aria-label={`Open photo: ${photo.alt}`}
              onClick={() => setOpen(index)}
              style={single ? { width: "min(100%, 1100px)", aspectRatio: ratio } : { flex: `${ratio} 1 0`, aspectRatio: ratio }}
              className="block cursor-zoom-in overflow-hidden rounded-[clamp(10px,1vw,16px)] bg-photo hover:[&_img]:brightness-106"
            >
              <Image
                src={photo.image}
                alt={photo.alt}
                sizes={single ? "(max-width: 1100px) 100vw, 1100px" : `(max-width: 760px) 100vw, ${Math.ceil(100 / row.length)}vw`}
              />
            </button>
          );
        })}
      </div>
    ));

  return (
    <>
      <div ref={box} className="grid gap-[clamp(8px,.9vw,16px)]">
        {width === null ? (
          // Before the real width is known, show the usual phone and desktop arrangements so nothing jumps.
          <>
            {layout(photoRows(ratios, 366), "min-[761px]:hidden")}
            {layout(photoRows(ratios, 1380), "max-[761px]:hidden")}
          </>
        ) : (
          layout(photoRows(ratios, width))
        )}
      </div>
      {open !== null && (
        <Lightbox
          title={title}
          photos={photos}
          start={open}
          onClose={(last) => {
            setOpen(null);
            box.current?.querySelector<HTMLElement>(`[data-photo="${last}"]`)?.focus();
          }}
        />
      )}
    </>
  );
}
