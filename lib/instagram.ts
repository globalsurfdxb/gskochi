import { z } from "zod";

export type Reel = { id: string; permalink: string; cover: string; date: string };

const MAX_REELS = 4;
/** Fewer than this and the section stays hidden. */
const MIN_REELS = 3;
const ONE_HOUR = 3600;

const videoSchema = z.object({
  id: z.string().regex(/^\d+$/),
  media_type: z.literal("VIDEO"),
  permalink: z.string().startsWith("https://www.instagram.com/"),
  thumbnail_url: z.url({ protocol: /^https?$/ }),
  timestamp: z.string().regex(/^\d{4}-\d{2}-\d{2}T/),
});

/** The newest videos in an Instagram media list, or none if there are too few to show. */
export function pickReels(response: unknown): Reel[] {
  const { data } = z.object({ data: z.array(z.unknown()) }).parse(response);
  const reels = data.flatMap((item) => {
    const video = videoSchema.safeParse(item);
    if (!video.success) return [];
    const { id, permalink, thumbnail_url, timestamp } = video.data;
    return [{ id, permalink, cover: thumbnail_url, date: timestamp.slice(0, 10) }];
  });
  return reels.length < MIN_REELS ? [] : reels.slice(0, MAX_REELS);
}

async function fetchReels(account: string, token: string) {
  const api = process.env.INSTAGRAM_API_URL || "https://graph.facebook.com/v27.0";
  const fields = "id,media_type,permalink,thumbnail_url,timestamp";
  const response = await fetch(`${api}/${account}/media?fields=${fields}&limit=30`, {
    headers: { Authorization: `Bearer ${token}` },
    next: { revalidate: ONE_HOUR },
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error(`Instagram answered ${response.status}. The access token may have expired.`);
  return pickReels(await response.json());
}

/**
 * The latest reels, checked about once an hour. Empty until Instagram is connected.
 * On the live site an error is passed on, so Next.js keeps serving the last good page.
 * While building or developing there is no such page, so the section is left out instead.
 */
export async function getReels(): Promise<Reel[]> {
  const { INSTAGRAM_ACCOUNT_ID: account, INSTAGRAM_ACCESS_TOKEN: token } = process.env;
  if (!account || !token) return [];
  try {
    return await fetchReels(account, token);
  } catch (error) {
    if (process.env.NEXT_PHASE !== "phase-production-build" && process.env.NODE_ENV !== "development") throw error;
    console.warn("Reels left out:", error instanceof Error ? error.message : "unknown error");
    return [];
  }
}

export const formatReelDate = (date: string) =>
  new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(date),
  );
