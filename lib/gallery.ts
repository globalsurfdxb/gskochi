import type { GalleryEvent } from "@/content/types";

/** "2026-08-28" becomes "August 2026". */
export const formatMonth = (date?: string) =>
  date
    ? new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(date))
    : "";

export const photoCount = (count: number) => `${count} ${count === 1 ? "photo" : "photos"}`;

/** Years to filter by, newest first. Empty unless events cover more than one year. */
export function eventYears(events: Pick<GalleryEvent, "date">[]) {
  const years = [...new Set(events.flatMap(({ date }) => (date ? [date.slice(0, 4)] : [])))].sort().reverse();
  return years.length > 1 ? years : [];
}

export type CardWidth = "third" | "half" | "wide" | "full";

/** Card widths that always fill every row: first card wide, the last row stretched. */
export function cardWidth(index: number, count: number): CardWidth {
  if (count === 1) return "full";
  if (count === 2) return "half";
  if (index === 0) return "wide";
  const rest = (count - 2) % 3;
  if (rest && index >= count - rest) return rest === 1 ? "full" : "half";
  return "third";
}

/** Splits photos into rows of similar height, whatever their number or shape. Returns photo indexes per row. */
export function photoRows(ratios: number[], width: number): number[][] {
  const height = Math.min(430, Math.max(width < 600 ? 190 : 240, width * 0.27));
  const total = ratios.reduce((sum, ratio) => sum + ratio, 0);
  const count = Math.min(ratios.length, Math.max(1, Math.round((total * height) / width)));
  const rows: number[][] = Array.from({ length: count }, () => []);
  let used = 0;
  ratios.forEach((ratio, index) => {
    const row = Math.min(count - 1, Math.floor((used + ratio / 2) / (total / count)));
    used += ratio;
    rows[row]?.push(index);
  });
  return rows.filter((row) => row.length > 0);
}
