import { EventGrid } from "@/components/EventGrid";
import { GalleryHead } from "@/components/GalleryHead";
import { Reels } from "@/components/Reels";
import { events } from "@/content/events";
import { ogImage, pageMetadata } from "@/lib/metadata";

const intro = "Awards nights, badminton and a few celebrations at the office.";

export const metadata = pageMetadata({
  title: "Gallery",
  description: `${intro} Photos from Global Surf IT in Kochi.`,
  path: "/gallery",
  image: ogImage("gallery"),
});

export default function GalleryPage() {
  return (
    <>
      <GalleryHead title="Gallery">{intro} Pick one to see the photos.</GalleryHead>
      <EventGrid
        events={events.map(({ slug, title, category, date, cover, photos }) => ({
          slug,
          title,
          category,
          date,
          cover,
          photoCount: photos.length,
        }))}
      />
      <Reels />
    </>
  );
}
