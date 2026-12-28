import type { Company } from "./types";

export const companies: Company[] = [
  {
    id: "it",
    name: "GS IT",
    description: "Looks after a company’s IT, whether that’s the network, the cloud, Microsoft 365 or a laptop that won’t start.",
    link: { label: "Visit GS IT", href: "https://www.gs-it.ae/" },
  },
  {
    id: "digital",
    name: "GS Digital",
    description: "Gets businesses noticed online with SEO, ads, social media, branding, websites and apps.",
    link: { label: "Visit GS Digital", href: "https://www.globalsurf.ae/" },
  },
  {
    id: "security",
    name: "GS IT Security",
    description: "Keeps attackers out with firewalls and device protection, and watches for anything unusual.",
    link: { label: "Send an enquiry", href: "/contact?topic=sec" },
  },
  {
    id: "av",
    name: "GS AV",
    description: "Sets up meeting rooms where the screen, sound and video call simply work.",
    link: { label: "Send an enquiry", href: "/contact?topic=av" },
  },
];
