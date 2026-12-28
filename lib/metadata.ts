import type { Metadata } from "next";
import { site } from "@/content/site";

type PageMeta = {
  /** Leave out on the home page. */
  title?: string;
  description: string;
  path: string;
  image: { url: string; width: number; height: number };
};

export const ogImage = (name: string) => ({ url: `/og/${name}.jpg`, width: 1200, height: 630 });

export function pageMetadata({ title, description, path, image }: PageMeta): Metadata {
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      title: title ?? site.name,
      description,
      url: path,
      images: [image],
    },
    twitter: { card: "summary_large_image" },
  };
}
