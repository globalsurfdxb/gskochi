"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { cardWidth, eventYears, formatMonth, photoCount, type CardWidth } from "@/lib/gallery";
import { EventFilters } from "./EventFilters";

export type EventSummary = {
  slug: string;
  title: string;
  category: string;
  date?: string;
  cover: StaticImageData;
  photoCount: number;
};

const FIRST = 8;
const MORE = 9;

const spans: Record<CardWidth, string> = {
  third: "col-span-4 max-[901px]:col-span-6 max-[481px]:col-span-full",
  half: "col-span-6 max-[481px]:col-span-full",
  wide: "col-span-8",
  full: "col-span-full",
};

export function EventGrid({ events }: { events: EventSummary[] }) {
  const [category, setCategory] = useState("All");
  const [year, setYear] = useState("All");
  const [limit, setLimit] = useState(FIRST);
  const grid = useRef<HTMLDivElement>(null);
  const focusCard = useRef<number | null>(null);

  // After "Show more events", continue from the first new card.
  useEffect(() => {
    if (focusCard.current === null) return;
    (grid.current?.children[focusCard.current] as HTMLElement | undefined)?.focus();
    focusCard.current = null;
  }, [limit]);

  const matching = events.filter(
    (event) => (category === "All" || event.category === category) && (year === "All" || event.date?.startsWith(year)),
  );
  const visible = matching.slice(0, limit);

  return (
    <>
      <EventFilters
        categories={["All", ...new Set(events.map((event) => event.category))]}
        category={category}
        onCategory={(name) => {
          setCategory(name);
          setLimit(FIRST);
        }}
        years={eventYears(events)}
        year={year}
        onYear={(name) => {
          setYear(name);
          setLimit(FIRST);
        }}
      />
      <div
        ref={grid}
        className="mt-[clamp(4px,.6vw,10px)] grid grid-cols-12 gap-x-gutter gap-y-[clamp(26px,2.6vw,44px)]"
      >
        {visible.map((event, index) => (
          <Link
            key={event.slug}
            href={`/gallery/${event.slug}`}
            className={`group block text-ink no-underline max-[901px]:first:col-span-full ${spans[cardWidth(index, visible.length)]}`}
          >
            <div className="h-[clamp(230px,27vw,480px)] overflow-hidden rounded-panel bg-photo max-[901px]:h-[34vw] max-[901px]:group-first:h-[56vw] max-[481px]:h-[62vw] max-[481px]:group-first:h-[62vw]">
              <Image
                src={event.cover}
                alt=""
                preload={index === 0}
                sizes={index === 0 ? "(max-width: 900px) 100vw, 66vw" : "(max-width: 480px) 100vw, 50vw"}
                className="transition-transform duration-600 ease-[cubic-bezier(.2,0,.1,1)] group-hover:scale-[1.035]"
              />
            </div>
            <h2 className="mt-[18px] text-[clamp(22px,1.9vw,30px)] group-hover:text-gs-it">{event.title}</h2>
            <p className="mt-1 text-soft">
              {[formatMonth(event.date), photoCount(event.photoCount)].filter(Boolean).join(", ")}
            </p>
          </Link>
        ))}
      </div>
      {matching.length > limit && (
        <button
          type="button"
          className="btn btn-light justify-self-center"
          onClick={() => {
            focusCard.current = limit;
            setLimit(limit + MORE);
          }}
        >
          Show more events
        </button>
      )}
    </>
  );
}
