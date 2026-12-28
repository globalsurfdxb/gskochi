import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { PageIntro, PhotoWithBluePanel, SectionHead, TextWithPhoto } from "@/components/Sections";
import { TeamList } from "@/components/TeamList";
import { site } from "@/content/site";
import { ogImage, pageMetadata } from "@/lib/metadata";
import badmintonCourt from "@/media/events/badminton/badminton-court.jpg";
import meetingRoom from "@/media/office/meeting-room.jpg";
import teamFloor from "@/media/office/team-floor.jpg";

export const metadata = pageMetadata({
  title: "About us",
  description:
    "We’re not an agency. We’re part of GS, based in Kochi and working with Dubai. Meet the six teams in our Infopark office.",
  path: "/about",
  image: ogImage("about"),
});

export default function AboutPage() {
  return (
    <>
      <PageIntro lines={["Based in Kochi,", "working with Dubai"]}>
        We’re not an agency. We’re part of GS, so when a project goes live we’re still here to look after it.
      </PageIntro>
      <div className="relative aspect-[2.1] overflow-hidden rounded-panel bg-photo max-[761px]:aspect-[1.4]">
        <Image
          src={teamFloor}
          alt="Workspace seen from the window side, with desks, monitors and plants"
          fill
          preload
          sizes="100vw"
          className="object-[50%_60%]"
        />
      </div>
      <section className="panel">
        <SectionHead title="Who does what">
          There are six teams in the office. Most projects need more than one of them, so it helps that we sit close to
          each other.
        </SectionHead>
        <TeamList />
      </section>
      <PhotoWithBluePanel
        photo={{
          image: meetingRoom,
          alt: "Meeting room with a long oak table, wood slat walls and a dashboard on the wall screen",
        }}
        title="Come and see us"
        action={
          <a className="btn btn-light" href={site.mapUrl}>
            Open in Google Maps
          </a>
        }
      >
        {site.kochiAddressLines.map((line, index) => (
          <Fragment key={line}>
            {index > 0 && <br />}
            {line}
          </Fragment>
        ))}
      </PhotoWithBluePanel>
      <TextWithPhoto
        photo={{ image: badmintonCourt, alt: "Indoor badminton court with a net and the GS sign on the far wall" }}
        title="When we’re not working"
        action={
          <Link className="btn" href="/gallery">
            Open the gallery
          </Link>
        }
      >
        There’s usually a badminton match being planned. We also have our quarterly awards, and any excuse for cake.
      </TextWithPhoto>
    </>
  );
}
