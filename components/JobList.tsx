import { jobs } from "@/content/jobs";
import { ApplyLink } from "./ApplyLink";

const summary = [
  "grid list-none grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_minmax(0,1fr)_24px] items-center gap-x-6 gap-y-1 py-6",
  "[&::-webkit-details-marker]:hidden hover:[&_h2]:text-gs-it",
  "after:text-right after:text-[32px] after:leading-none after:font-light after:text-gs-it after:content-['+'] group-open:after:content-['–']",
  "max-[761px]:grid-cols-[minmax(0,1fr)_24px] max-[761px]:after:col-start-2 max-[761px]:after:row-start-1",
].join(" ");

function Points({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="text-[17px] font-semibold">{title}</h3>
      <ul className="mt-2 list-disc pl-5">
        {items.map((item) => (
          <li key={item} className="my-1 text-soft">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function JobList() {
  return jobs.map((job, index) => (
    <details key={job.id} open={index === 0} className="group border-t border-line last:border-b">
      <summary className={summary}>
        <h2 className="text-[clamp(23px,2.5vw,34px)] max-[761px]:col-start-1">{job.title}</h2>
        <span className="text-soft max-[761px]:col-start-1">{job.place}</span>
        <span className="text-soft max-[761px]:col-start-1">{job.experience}</span>
      </summary>
      <div className="grid grid-cols-2 gap-x-[clamp(24px,4vw,64px)] gap-y-6 pt-1 pb-9 max-[761px]:grid-cols-[minmax(0,1fr)]">
        <Points title="What you will do" items={job.duties} />
        <Points title="What we look for" items={job.requirements} />
        <div className="col-span-full">
          <ApplyLink role={job.id} title={job.title} />
        </div>
      </div>
    </details>
  ));
}
