import { site } from "@/content/site";
import type { Job } from "@/content/types";

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.legalName,
    url: site.url,
    logo: `${site.url}/icon.svg`,
    email: site.email,
    telephone: site.phone.href.replace("tel:", ""),
    address: {
      "@type": "PostalAddress",
      streetAddress: "Tower B-10G, Transasia Cyberpark, Infopark Phase 2, Kakkanad",
      addressLocality: "Kochi",
      addressRegion: "Kerala",
      postalCode: "682303",
      addressCountry: "IN",
    },
  };
}

const escapeHtml = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const htmlList = (items: string[]) => `<ul>${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;

/** Returns nothing until the role has confirmed posting details. */
export function jobPostingJsonLd(job: Job) {
  const { posting } = job;
  if (!posting) return null;
  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: `<p>What you will do</p>${htmlList(job.duties)}<p>What we look for</p>${htmlList(job.requirements)}`,
    identifier: { "@type": "PropertyValue", name: posting.hiringOrganization, value: job.id },
    datePosted: posting.datePosted,
    validThrough: posting.validThrough,
    employmentType: posting.employmentType,
    hiringOrganization: { "@type": "Organization", name: posting.hiringOrganization },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        streetAddress: posting.address.street,
        addressLocality: posting.address.locality,
        addressRegion: posting.address.region,
        postalCode: posting.address.postalCode,
        addressCountry: posting.address.country,
      },
    },
  };
}
