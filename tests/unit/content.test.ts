import { describe, expect, it } from "vitest";
import { jobs } from "@/content/jobs";
import { cardWidth, eventYears, formatMonth, photoRows } from "@/lib/gallery";
import { jobPostingJsonLd } from "@/lib/structured-data";

describe("gallery", () => {
  it("fills every row of cards for any number of events", () => {
    const columns = { third: 4, half: 6, wide: 8, full: 12 };
    for (let count = 1; count <= 30; count++) {
      let row = 0;
      for (let index = 0; index < count; index++) {
        row += columns[cardWidth(index, count)];
        expect(row).toBeLessThanOrEqual(12);
        if (row === 12) row = 0;
      }
      expect(row).toBe(0);
    }
  });
  it("places every photo once, in order, for any number of photos", () => {
    for (let count = 1; count <= 40; count++) {
      const ratios = Array.from({ length: count }, (_, index) => [1.5, 0.67, 1.78, 1][index % 4]!);
      for (const width of [300, 760, 1740])
        expect(photoRows(ratios, width).flat()).toEqual(ratios.map((_, index) => index));
    }
  });
  it("offers years only when events cover more than one", () => {
    expect(eventYears([{ date: "2026-01-01" }, { date: "2026-05-01" }, {}])).toEqual([]);
    expect(eventYears([{ date: "2025-01-01" }, { date: "2026-05-01" }])).toEqual(["2026", "2025"]);
  });
  it("shows the month and year", () => expect(formatMonth("2026-08-28")).toBe("August 2026"));
});

describe("job structured data", () => {
  it("is left out until posting details are confirmed", () => {
    expect(jobPostingJsonLd({ ...jobs[0]!, posting: undefined })).toBeNull();
  });
});
