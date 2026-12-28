"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Photo } from "@/content/types";

type Props = {
  title: string;
  photos: Photo[];
  start: number;
  /** Receives the photo that was showing, so focus can return to it. */
  onClose: (last: number) => void;
};

const round =
  "grid size-[50px] flex-none place-items-center rounded-full border border-[#ffffff73] bg-[#0b0f1799] text-white hover:bg-white hover:text-viewer";

function Icon({ path }: { path: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      className="size-5 fill-none stroke-current stroke-2 [stroke-linecap:round] [stroke-linejoin:round]"
      aria-hidden="true"
    >
      <path d={path} />
    </svg>
  );
}

export function Lightbox({ title, photos, start, onClose }: Props) {
  const [current, setCurrent] = useState(start);
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const nextButton = useRef<HTMLButtonElement>(null);
  const thumbs = useRef<HTMLDivElement>(null);
  const swipeStart = useRef<number | null>(null);

  const count = photos.length;
  const several = count > 1;
  const photo = photos[current]!;
  const move = (step: number) => setCurrent((index) => (index + step + count) % count);

  useEffect(() => {
    const element = dialog.current;
    const root = document.documentElement;
    if (element && !element.open) element.showModal();
    (nextButton.current ?? closeButton.current)?.focus();
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    thumbs.current?.children[current]?.scrollIntoView({ block: "nearest", inline: "center" });
  }, [current]);

  return (
    <dialog
      ref={dialog}
      aria-label="Photo viewer"
      onClose={() => onClose(current)}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") move(-1);
        if (event.key === "ArrowRight") move(1);
      }}
      className="viewer h-dvh max-h-none w-screen max-w-none grid-rows-[auto_minmax(0,1fr)_auto] bg-viewer text-white backdrop:bg-viewer open:grid"
    >
      <div className="flex items-center gap-4 px-[clamp(14px,2vw,28px)] py-3.5">
        <p aria-live="polite" className="max-w-none flex-1 font-medium">
          {photo.alt}
          <span className="block text-[15px] font-normal text-[#c3cad6]">
            {title}, {current + 1} of {count}
          </span>
        </p>
        <button
          ref={closeButton}
          type="button"
          aria-label="Close"
          className={round}
          onClick={() => dialog.current?.close()}
        >
          <Icon path="M4 4l12 12M16 4 4 16" />
        </button>
      </div>
      <div
        className="relative touch-pan-y"
        onPointerDown={(event) => {
          swipeStart.current = event.clientX;
        }}
        onPointerCancel={() => {
          swipeStart.current = null;
        }}
        onPointerUp={(event) => {
          const from = swipeStart.current;
          swipeStart.current = null;
          if (from !== null && Math.abs(event.clientX - from) > 50) move(event.clientX < from ? 1 : -1);
        }}
      >
        {several && (
          <button
            type="button"
            aria-label="Previous photo"
            onClick={() => move(-1)}
            className={`${round} absolute top-1/2 left-[clamp(10px,2vw,28px)] z-1 -mt-[25px] max-[601px]:top-auto max-[601px]:bottom-1.5`}
          >
            <Icon path="M12.5 3.5 6 10l6.5 6.5" />
          </button>
        )}
        <Image
          src={photo.image}
          alt={photo.alt}
          loading="eager"
          sizes="100vw"
          draggable={false}
          className="absolute inset-0 m-auto h-auto max-h-full w-auto max-w-[calc(100%-clamp(20px,13vw,200px))] rounded-xl max-[601px]:max-w-[calc(100%-20px)]"
        />
        {several && (
          <button
            ref={nextButton}
            type="button"
            aria-label="Next photo"
            onClick={() => move(1)}
            className={`${round} absolute top-1/2 right-[clamp(10px,2vw,28px)] z-1 -mt-[25px] max-[601px]:top-auto max-[601px]:bottom-1.5`}
          >
            <Icon path="M7.5 3.5 14 10l-6.5 6.5" />
          </button>
        )}
      </div>
      <div
        ref={thumbs}
        className="flex gap-2 overflow-x-auto px-[clamp(14px,2vw,28px)] pt-4 pb-5 [scrollbar-width:thin]"
      >
        {photos.map(({ image, alt }, index) => (
          <button
            key={image.src}
            type="button"
            aria-label={alt}
            aria-current={index === current ? "true" : undefined}
            onClick={() => setCurrent(index)}
            className="h-[62px] w-[92px] flex-none overflow-hidden rounded-lg opacity-50 first:ml-auto last:mr-auto hover:opacity-85 aria-[current]:opacity-100 aria-[current]:shadow-[0_0_0_2px_#fff] max-[601px]:h-[50px] max-[601px]:w-[72px]"
          >
            <Image src={image} alt="" sizes="92px" />
          </button>
        ))}
      </div>
    </dialog>
  );
}
