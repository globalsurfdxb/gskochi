import type { GalleryEvent } from "./types";

import awards from "@/media/events/quarterly-awards/awards.jpg";
import trophy from "@/media/events/quarterly-awards/trophy.jpg";
import trophyRow from "@/media/events/quarterly-awards/trophy-row.jpg";
import stageSide from "@/media/events/quarterly-awards/stage-side.jpg";
import badmintonCourt from "@/media/events/badminton/badminton-court.jpg";
import badminton from "@/media/events/badminton/badminton.jpg";
import shuttle from "@/media/events/badminton/shuttle.jpg";
import net from "@/media/events/badminton/net.jpg";
import pookalam from "@/media/events/onam/pookalam.jpg";
import flowers from "@/media/events/onam/flowers.jpg";
import lamp from "@/media/events/onam/lamp.jpg";
import celebration from "@/media/events/birthdays/celebration.jpg";

// Newest first. To add an event: put its photos in media/events/<slug>/, import them above, and copy a block.
// Add  date: "YYYY-MM-DD"  to show the month. The year filter appears once dates cover more than one year.
export const events: GalleryEvent[] = [
  {
    slug: "quarterly-awards",
    title: "Quarterly awards",
    category: "Awards",
    description: "Four times a year we get together and thank the people who really stood out.",
    cover: awards,
    photos: [
      { image: awards, alt: "Award stage" },
      { image: trophy, alt: "Winner’s trophy" },
      { image: trophyRow, alt: "Trophies ready to present" },
      { image: stageSide, alt: "Before the ceremony" },
    ],
  },
  {
    slug: "badminton",
    title: "Badminton",
    category: "Sports",
    description: "Friendly matches, mostly. Some people take the score more seriously than others.",
    cover: badminton,
    photos: [
      { image: badmintonCourt, alt: "The court" },
      { image: badminton, alt: "Rackets ready" },
      { image: shuttle, alt: "Shuttlecock on the line" },
      { image: net, alt: "At the net" },
    ],
  },
  {
    slug: "onam",
    title: "Onam",
    category: "Celebrations",
    description: "Everyone helps with the pookalam, even those of us who can’t draw a circle.",
    cover: pookalam,
    photos: [
      { image: pookalam, alt: "Pookalam at reception" },
      { image: flowers, alt: "Pookalam up close" },
      { image: lamp, alt: "Nilavilakku" },
    ],
  },
  {
    slug: "birthdays",
    title: "Birthdays",
    category: "Celebrations",
    description: "Work stops for ten minutes and there’s cake.",
    cover: celebration,
    photos: [
      { image: celebration, alt: "Birthday table" },
    ],
  },
];
