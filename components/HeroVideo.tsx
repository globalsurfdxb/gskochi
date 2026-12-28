"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";

type Props = { poster: StaticImageData; label: string };

/** Background video. The poster shows first; the video loads after the page and stays off with reduced motion. */
export function HeroVideo({ poster, label }: Props) {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const start = () => void video.current?.play().catch(() => {});
    if (document.readyState === "complete") {
      start();
      return;
    }
    window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, []);

  const toggle = () => {
    const element = video.current;
    if (!element) return;
    if (element.paused) void element.play().catch(() => {});
    else element.pause();
  };

  const media = "absolute inset-0 h-full w-full object-cover max-[761px]:object-[78%_50%]";

  return (
    <>
      <Image src={poster} alt="" fill preload fetchPriority="high" sizes="100vw" className={media} />
      <video
        ref={video}
        muted
        loop
        playsInline
        preload="none"
        aria-label={label}
        className={media}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        <source src="/video/office-small.mp4" type="video/mp4" media="(max-width: 760px)" />
        <source src="/video/office.mp4" type="video/mp4" />
      </video>
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause video" : "Play video"}
        className="absolute right-[clamp(14px,2vw,28px)] bottom-[clamp(14px,2vw,28px)] z-2 grid size-12 place-items-center rounded-full border border-[#ffffffb3] bg-[#0a102080] text-white"
      >
        <svg viewBox="0 0 18 18" className="size-[18px] fill-current" aria-hidden="true">
          <path d={playing ? "M3 2h4v14H3ZM11 2h4v14h-4Z" : "M4 1.5 16 9 4 16.5Z"} />
        </svg>
      </button>
    </>
  );
}
