import { afterEach, describe, expect, it, vi } from "vitest";
import { formatReelDate, getReels, pickReels } from "@/lib/instagram";

const video = (id: number) => ({
  id: String(id),
  media_type: "VIDEO",
  permalink: `https://www.instagram.com/reel/${id}/`,
  thumbnail_url: `https://scontent.cdninstagram.com/${id}.jpg`,
  timestamp: "2026-08-28T10:00:00+0000",
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("reels", () => {
  it("keeps the four newest videos and skips photos and broken entries", () => {
    const photo = { ...video(9), media_type: "IMAGE" };
    const noCover = { ...video(8), thumbnail_url: undefined };
    const elsewhere = { ...video(7), permalink: "javascript:alert(1)" };
    const data = [photo, video(1), noCover, video(2), elsewhere, video(3), video(4), video(5)];
    expect(pickReels({ data }).map(({ id }) => id)).toEqual(["1", "2", "3", "4"]);
  });
  it("shows nothing with fewer than three", () => {
    expect(pickReels({ data: [video(1), video(2)] })).toEqual([]);
    expect(pickReels({ data: [video(1), video(2), video(3)] })).toHaveLength(3);
  });
  it("does not contact Instagram until it is connected", async () => {
    const fetch = vi.fn();
    vi.stubGlobal("fetch", fetch);
    vi.stubEnv("INSTAGRAM_ACCOUNT_ID", "");
    vi.stubEnv("INSTAGRAM_ACCESS_TOKEN", "");
    expect(await getReels()).toEqual([]);
    expect(fetch).not.toHaveBeenCalled();
  });
  it("passes errors on when live, but never fails a build", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => new Response("{}", { status: 400 })));
    vi.stubEnv("INSTAGRAM_ACCOUNT_ID", "100");
    vi.stubEnv("INSTAGRAM_ACCESS_TOKEN", "secret-token");
    await expect(getReels()).rejects.toThrow("Instagram answered 400");
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    vi.stubEnv("NEXT_PHASE", "phase-production-build");
    expect(await getReels()).toEqual([]);
    expect(JSON.stringify(warn.mock.calls)).not.toContain("secret-token");
  });
  it("shows the full date", () => expect(formatReelDate("2026-08-28")).toBe("28 August 2026"));
});
