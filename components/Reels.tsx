import Image from "next/image";
import { reelsSection, social } from "@/content/site";
import { formatReelDate, getReels } from "@/lib/instagram";
import { SectionHead } from "./Sections";

/** The latest reels. Shows nothing until Instagram is connected; see README. */
export async function Reels() {
  const reels = await getReels();
  if (reels.length === 0) return null;
  return (
    <section className="panel">
      <SectionHead title={reelsSection.title}>{reelsSection.text}</SectionHead>
      {/* One row on wide screens, a row to swipe on tablets and phones. */}
      <ul className="grid auto-cols-fr grid-flow-col gap-gutter max-[901px]:-mx-panel-x max-[901px]:snap-x max-[901px]:scroll-px-panel-x max-[901px]:auto-cols-[min(62vw,250px)] max-[901px]:overflow-x-auto max-[901px]:px-panel-x max-[901px]:py-1.5">
        {reels.map(({ id, permalink, date }) => (
          <li key={id} className="snap-start">
            <a
              href={permalink}
              aria-label={`${formatReelDate(date)}, watch this reel on Instagram`}
              className="group block text-[15px] text-soft no-underline"
            >
              <span className="relative block aspect-9/16 overflow-hidden rounded-2xl bg-photo">
                <Image src={`/reels/${id}/cover`} alt="" fill sizes="(max-width: 900px) 250px, 23vw" />
                <span className="absolute bottom-3.5 left-3.5 grid size-11 place-items-center rounded-full border border-[#ffffffb3] bg-[#0a102080] text-white">
                  <svg viewBox="0 0 18 18" className="size-4 fill-current" aria-hidden="true">
                    <path d="M4 1.5 16 9 4 16.5Z" />
                  </svg>
                </span>
              </span>
              <span className="mt-2.5 block group-hover:text-gs-it">{formatReelDate(date)}</span>
            </a>
          </li>
        ))}
      </ul>
      <a className="btn mt-8" href={social.instagram}>
        Follow us on Instagram
      </a>
    </section>
  );
}
