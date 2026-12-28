import Link from "next/link";
import banner from "@/media/office/banner.jpg";
import { HeroVideo } from "./HeroVideo";
import { PageTitle } from "./PageTitle";

const shade =
  "after:absolute after:inset-0 after:bg-[linear-gradient(78deg,#0a1020e0_0%,#0a10209c_38%,#0a102000_72%),linear-gradient(0deg,#0a102080,#0a102000_45%)] max-[761px]:after:bg-[linear-gradient(0deg,#0a1020eb_20%,#0a102000_85%)]";

export function Hero() {
  return (
    <section
      className={`hero relative flex min-h-[clamp(540px,48vw,860px)] items-end overflow-hidden rounded-panel bg-[#1b1f27] text-white max-[761px]:min-h-[min(620px,82vh)] ${shade}`}
    >
      <HeroVideo poster={banner} label="Moving views of the reception, workspace and meeting room" />
      <div className="relative z-1 grid w-[min(100%,1080px)] gap-6 px-panel-x py-[clamp(24px,4.4vw,72px)] max-[761px]:pb-[84px]">
        <PageTitle hero lines={["We’re the Kochi team", "behind GS in Dubai"]} />
        <p className="max-w-[46ch] text-[clamp(17px,1.5vw,21px)]">
          We’re Global Surf IT. If you’ve worked with GS in the UAE, there’s a good chance some of that work came from
          our desks in Infopark.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link className="btn" href="/about">
            About us
          </Link>
          <Link className="btn btn-hero" href="/contact">
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}
