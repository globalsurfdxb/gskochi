import { getReels } from "@/lib/instagram";

/**
 * Serves reel covers from our own address, so visitors' browsers never contact Instagram
 * and covers keep working after Instagram's temporary image links expire.
 */
export async function GET(_request: Request, { params }: RouteContext<"/reels/[id]/cover">) {
  const { id } = await params;
  const reel = (await getReels().catch(() => [])).find((item) => item.id === id);
  if (!reel) return new Response("Not found", { status: 404 });

  const image = await fetch(reel.cover, { cache: "no-store", signal: AbortSignal.timeout(8000) }).catch(() => null);
  const type = image?.headers.get("content-type") ?? "";
  if (!image?.ok || !/^image\/(jpeg|png|webp)\b/.test(type)) return new Response("Not available", { status: 502 });
  return new Response(image.body, {
    headers: { "Content-Type": type, "Cache-Control": "public, max-age=86400, s-maxage=604800" },
  });
}
