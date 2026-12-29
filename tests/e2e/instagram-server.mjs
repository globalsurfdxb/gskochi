// Stand-in for Instagram: five videos and one photo, with covers cut from the site's own pictures.
import { createServer } from "node:http";
import sharp from "sharp";

const pictures = ["office/workspace", "events/quarterly-awards/awards", "office/front-desk"];
const covers = await Promise.all(
  pictures.map((name) => sharp(`media/${name}.jpg`).resize(640, 1136, { fit: "cover" }).jpeg().toBuffer()),
);
const data = [1, 2, 3, 4, 5, 6].map((id) => ({
  id: String(id),
  media_type: id === 2 ? "IMAGE" : "VIDEO",
  permalink: `https://www.instagram.com/reel/test${id}/`,
  thumbnail_url: `http://localhost:4302/cover/${id}`,
  timestamp: `2026-08-${20 - id}T10:00:00+0000`,
}));

createServer((request, response) => {
  const { pathname } = new URL(request.url, "http://localhost");
  if (pathname === "/") return response.end("ready");
  if (pathname.startsWith("/cover/")) {
    response.setHeader("Content-Type", "image/jpeg");
    return response.end(covers[Number(pathname.slice(7)) % covers.length]);
  }
  if (pathname !== "/100/media" || request.headers.authorization !== "Bearer test-token") {
    response.statusCode = 400;
    return response.end("{}");
  }
  response.setHeader("Content-Type", "application/json");
  response.end(JSON.stringify({ data }));
}).listen(4302);
