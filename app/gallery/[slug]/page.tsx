import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GalleryHead } from "@/components/GalleryHead";
import { PhotoRows } from "@/components/PhotoRows";
import { events } from "@/content/events";
import { formatMonth } from "@/lib/gallery";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export const generateStaticParams = () => events.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const event = events.find((item) => item.slug === slug);
  if (!event) return {};
  return pageMetadata({
    title: event.title,
    description: event.description,
    path: `/gallery/${slug}`,
    image: { url: event.cover.src, width: event.cover.width, height: event.cover.height },
  });
}

export default async function EventPage({ params }: Props) {
  const { slug } = await params;
  const index = events.findIndex((item) => item.slug === slug);
  const event = events[index];
  if (!event) notFound();
  const next = events[(index + 1) % events.length]!;

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-gutter">
      <Link
        href="/gallery"
        className="ml-[clamp(4px,1vw,12px)] inline-flex min-h-11 items-center gap-2 justify-self-start font-medium"
      >
        <svg
          viewBox="0 0 20 20"
          className="size-[18px] fill-none stroke-current stroke-2 [stroke-linecap:round] [stroke-linejoin:round]"
          aria-hidden="true"
        >
          <path d="M12.5 3.5 6 10l6.5 6.5" />
        </svg>
        All events
      </Link>
      <GalleryHead title={event.title} flush>
        {event.description}
        {event.date && (
          <>
            <br />
            {formatMonth(event.date)}
          </>
        )}
      </GalleryHead>
      <PhotoRows key={slug} title={event.title} photos={event.photos} />
      {next !== event && (
        <section className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 rounded-panel bg-card px-panel-x py-[clamp(26px,3vw,44px)]">
          <h2>{next.title}</h2>
          <Link className="btn" href={`/gallery/${next.slug}`}>
            Open next event
          </Link>
        </section>
      )}
    </div>
  );
}
