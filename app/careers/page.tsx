import { ApplicationForm } from "@/components/ApplicationForm";
import { HiringSteps } from "@/components/HiringSteps";
import { JobList } from "@/components/JobList";
import { JsonLd } from "@/components/JsonLd";
import { PageIntro } from "@/components/Sections";
import { applicationRoles, futureRole, jobs } from "@/content/jobs";
import { ogImage, pageMetadata } from "@/lib/metadata";
import { jobPostingJsonLd } from "@/lib/structured-data";

export const metadata = pageMetadata({
  title: "Careers",
  description: "Come and work with us. See what we’re hiring for in Kochi and Dubai right now, and send us your CV.",
  path: "/careers",
  image: ogImage("careers"),
});

type Props = { searchParams: Promise<{ role?: string | string[] }> };

export default async function CareersPage({ searchParams }: Props) {
  const { role } = await searchParams;
  const selected = applicationRoles.find(({ id }) => id === role) ?? applicationRoles[0] ?? futureRole;
  const postings = jobs.map(jobPostingJsonLd).filter((posting) => posting !== null);

  return (
    <>
      <PageIntro lines={["Come and", "work with us"]}>
        Here’s what we’re hiring for right now. Open a role to see what the job involves. If it sounds like you, send us
        your CV.
      </PageIntro>
      <section className="panel">
        <JobList />
      </section>
      <section className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)] gap-gutter max-[961px]:grid-cols-[minmax(0,1fr)]">
        <HiringSteps />
        <ApplicationForm role={selected.id} />
      </section>
      {postings.map((posting) => (
        <JsonLd key={posting.identifier.value} data={posting} />
      ))}
    </>
  );
}
