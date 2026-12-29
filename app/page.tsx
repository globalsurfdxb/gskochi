import Link from "next/link";
import { CompanyGrid } from "@/components/CompanyGrid";
import { Hero } from "@/components/Hero";
import { Reels } from "@/components/Reels";
import { PhotoWithBluePanel, SectionHead, TextWithPhoto } from "@/components/Sections";
import { Stats } from "@/components/Stats";
import { ogImage, pageMetadata } from "@/lib/metadata";
import awards from "@/media/events/quarterly-awards/awards.jpg";
import workspace from "@/media/office/workspace.jpg";

export const metadata = pageMetadata({
  description:
    "Global Surf IT is the Kochi office of GS. We’re developers, designers, marketers, testers and support engineers, working with four companies in Dubai.",
  path: "/",
  image: ogImage("home"),
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <section className="panel">
        <div className="grid grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] gap-x-column gap-y-6 max-[761px]:grid-cols-[minmax(0,1fr)]">
          <h2>A bit about us</h2>
          <div className="grid content-start gap-4 text-[18px] text-soft">
            <p>
              GS started in Dubai in 2013. Today there are four companies in the group, looking after IT, security, AV
              and digital marketing.
            </p>
            <p>
              Global Surf IT is the Kochi office. We’re developers, designers, marketers, testers and support engineers,
              and we talk to our colleagues in Dubai all day long.
            </p>
          </div>
        </div>
        <Stats />
      </section>
      <section className="panel">
        <SectionHead title="The companies we work for">
          They’re all in Dubai, and each does something different. We help all four.
        </SectionHead>
        <CompanyGrid />
      </section>
      <TextWithPhoto
        photo={{ image: workspace, alt: "Open workspace with rows of oak desks and dual monitors" }}
        title="What a normal day looks like"
        action={
          <Link className="btn" href="/about">
            Meet our teams
          </Link>
        }
      >
        Someone is fixing a website bug, someone is planning an ad campaign, and someone is helping a user in Dubai get
        back online. If you need an answer, you just walk over and ask.
      </TextWithPhoto>
      <PhotoWithBluePanel
        photo={{ image: awards, alt: "Gold and silver trophies in front of a stage screen showing the GS logo" }}
        title="We like to celebrate"
        action={
          <Link className="btn btn-light" href="/gallery">
            Open the gallery
          </Link>
        }
      >
        Every quarter we get everyone together and hand out awards to people who did something great. We also take our
        badminton quite seriously.
      </PhotoWithBluePanel>
      <Reels />
      <section className="flex flex-wrap items-center justify-between gap-x-10 gap-y-5 rounded-panel bg-card px-panel-x py-[clamp(26px,3vw,44px)]">
        <div>
          <h3>Looking for a job?</h3>
          <p className="mt-1.5 text-soft">We’re hiring in Kochi and Dubai. Have a look.</p>
        </div>
        <Link className="btn btn-light" href="/careers">
          View careers
        </Link>
      </section>
    </>
  );
}
