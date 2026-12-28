import { teams } from "@/content/site";

export function TeamList() {
  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,max(290px,28%)),1fr))] gap-x-[clamp(24px,4vw,56px)]">
      {teams.map(({ name, description }) => (
        <div key={name} className="border-t border-line pt-6 pb-[34px]">
          <h3>{name}</h3>
          <p className="mt-2 text-soft">{description}</p>
        </div>
      ))}
    </div>
  );
}
