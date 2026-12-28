import Image from "next/image";
import { ContactForm } from "@/components/ContactForm";
import { site, topics } from "@/content/site";
import { ogImage, pageMetadata } from "@/lib/metadata";
import frontDesk from "@/media/office/front-desk.jpg";

export const metadata = pageMetadata({
  title: "Contact",
  description: "Got a question for Global Surf IT in Kochi, or for one of the GS companies in Dubai? Write to us here.",
  path: "/contact",
  image: ogImage("contact"),
});

type Props = { searchParams: Promise<{ topic?: string | string[] }> };

function Detail({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="mb-1.5 text-[17px] font-semibold">{title}</h3>
      {children}
    </div>
  );
}

export default async function ContactPage({ searchParams }: Props) {
  const { topic } = await searchParams;
  const selected = topics.find(({ id }) => id === topic) ?? topics[0];

  return (
    <section className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] items-stretch gap-gutter max-[861px]:grid-cols-[minmax(0,1fr)] max-[861px]:[&>form]:-order-1">
      <div className="grid grid-rows-[auto_1fr] gap-gutter">
        <div className="rounded-panel bg-card px-panel-x py-[clamp(28px,4vw,52px)]">
          <h2>Where we are</h2>
          <div className="mt-7 grid grid-cols-2 gap-x-6 gap-y-7 max-[521px]:grid-cols-[minmax(0,1fr)] [&_a]:wrap-anywhere">
            <Detail title="Kochi office">
              <address className="not-italic">{site.kochiAddress}</address>
              <a href={site.mapUrl}>Open in Google Maps</a>
            </Detail>
            <Detail title="Call or email">
              <a href={site.phone.href}>{site.phone.label}</a>
              <br />
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </Detail>
            <Detail title="Dubai head office">
              <address className="not-italic">{site.dubaiAddress}</address>
            </Detail>
            <Detail title="Group websites">
              {site.groupWebsites.map(({ label, href }) => (
                <a key={href} href={href} className="block w-fit">
                  {label}
                </a>
              ))}
            </Detail>
          </div>
        </div>
        <div className="relative min-h-60 overflow-hidden rounded-panel bg-photo">
          <Image
            src={frontDesk}
            alt="Front desk seen from the side, with the GS sign on the wall"
            fill
            sizes="(max-width: 860px) 100vw, 48vw"
            className="object-[50%_22%]"
          />
        </div>
      </div>
      <ContactForm key={selected.id} topic={selected.id} />
    </section>
  );
}
