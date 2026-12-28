import type { MetadataRoute } from "next";
import { events } from "@/content/events";
import { navigation, site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...navigation.map(({ href }) => href), ...events.map(({ slug }) => `/gallery/${slug}`)];
  return paths.map((path) => ({ url: `${site.url}${path === "/" ? "" : path}` }));
}
