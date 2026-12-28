import type { StaticImageData } from "next/image";

/** A local import, or the same fields (src, width, height) from a CMS. */
export type Photo = { image: StaticImageData; alt: string };

export type GalleryEvent = {
  /** Used in the address: /gallery/<slug> */
  slug: string;
  title: string;
  category: string;
  /** YYYY-MM-DD, or leave out if not known. */
  date?: string;
  description: string;
  cover: StaticImageData;
  photos: [Photo, ...Photo[]];
};

/** Details search engines need before a role can appear in job search. */
export type JobPostingDetails = {
  /** YYYY-MM-DD */
  datePosted: string;
  /** YYYY-MM-DD */
  validThrough?: string;
  employmentType: "FULL_TIME" | "PART_TIME" | "CONTRACTOR" | "TEMPORARY" | "INTERN";
  hiringOrganization: string;
  address: { street: string; locality: string; region: string; postalCode?: string; country: "IN" | "AE" };
};

export type Job = {
  id: string;
  title: string;
  place: string;
  experience: string;
  /** Applications for this role go here. */
  email: string;
  duties: string[];
  requirements: string[];
  /** Structured data is published only when this is filled in. */
  posting?: JobPostingDetails;
};

export type CompanyId = "it" | "digital" | "security" | "av";

export type Company = {
  id: CompanyId;
  name: string;
  description: string;
  link: { label: string; href: string };
};

export type Topic = { id: string; label: string; email: string };
