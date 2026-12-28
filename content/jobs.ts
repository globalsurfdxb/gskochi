import type { Job } from "./types";

// Open roles. Add, change or remove a block here; the page, form and email routing follow.
export const jobs: Job[] = [
  {
    id: "seo",
    title: "SEO Specialist",
    place: "Kochi, on site",
    experience: "3+ years",
    email: "talent@globalsurf.ae",
    duties: [
      "Find out what’s holding a website back in search, and fix it",
      "Work out what customers search for and what competitors are doing",
      "Share the results each month and join calls with clients in the GCC",
    ],
    requirements: [
      "Ahrefs or SEMrush, Screaming Frog",
      "Search Console, GA4 and Tag Manager",
      "Strong written English",
    ],
  },
  {
    id: "content",
    title: "Content Writer",
    place: "Kochi",
    experience: "3–4 years",
    email: "talent@globalsurf.ae",
    duties: [
      "Write website copy, blogs, case studies and reports",
      "Make it easy to find on Google without sounding like it was written for Google",
      "Edit other people’s drafts so each brand sounds like itself",
    ],
    requirements: [
      "A portfolio of long-form work",
      "Strong English",
      "Experience with SEO and AI writing tools",
    ],
  },
  {
    id: "hr",
    title: "HR Manager",
    place: "Kochi",
    experience: "5–8 years",
    email: "careers@gs-it.ae",
    duties: [
      "Run day-to-day HR for the office",
      "Be someone both employees and management can talk to",
      "Plan the things that make people enjoy working here",
    ],
    requirements: [
      "Indian employment law and statutory benefits",
      "Payroll coordination",
      "Conflict resolution and HR reporting",
    ],
  },
  {
    id: "cam",
    title: "Client Account Manager",
    place: "Dubai, relocation needed",
    experience: "2–4 years",
    email: "talent@globalsurf.ae",
    duties: [
      "Be the person our SEO and marketing clients call first",
      "Get new clients started and go through results with them each month",
      "Keep our teams and the client on the same page",
    ],
    requirements: [
      "Agency client servicing",
      "GA4, Google Ads and Meta Ads",
      "UAE or GCC B2B experience preferred",
    ],
  },
];

/** For people who cannot see the right job. */
export const futureRole = { id: "future", title: "Future role", email: "careers@gs-it.ae" };

export const applicationRoles = [...jobs.map(({ id, title, email }) => ({ id, title, email })), futureRole];
