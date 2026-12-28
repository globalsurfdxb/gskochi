import { stats } from "@/content/site";

export function Stats() {
  return (
    <div className="mt-[clamp(32px,4.5vw,64px)] grid grid-cols-3 gap-6">
      {stats.map(({ value, label }) => (
        <div key={label}>
          <b className="block text-[clamp(34px,6.6vw,108px)] leading-none font-light tracking-[-.02em] text-gs-it [font-variation-settings:'opsz'_14]">
            {value}
          </b>
          <span className="mt-3 block leading-[1.35] text-soft">{label}</span>
        </div>
      ))}
    </div>
  );
}
