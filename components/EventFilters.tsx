type Props = {
  categories: string[];
  category: string;
  onCategory: (category: string) => void;
  years: string[];
  year: string;
  onYear: (year: string) => void;
};

const control = "min-h-12 rounded-full border px-5 font-medium text-[16px] leading-normal";

export function EventFilters({ categories, category, onCategory, years, year, onYear }: Props) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 px-[clamp(4px,1vw,12px)]">
      <div role="group" aria-label="Type of event" className="flex flex-wrap gap-2">
        {categories.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={name === category}
            onClick={() => onCategory(name)}
            className={`${control} border-line bg-card text-ink hover:border-gs-it aria-pressed:border-gs-it aria-pressed:bg-gs-it aria-pressed:text-white`}
          >
            {name}
          </button>
        ))}
      </div>
      {years.length > 0 && (
        <select
          aria-label="Year"
          value={year}
          onChange={(event) => onYear(event.target.value)}
          className={`${control} border-line bg-card text-ink`}
        >
          <option value="All">All years</option>
          {years.map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
      )}
    </div>
  );
}
