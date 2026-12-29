import type { Topic } from "./types";

// Vercel supplies its own production address, used until NEXT_PUBLIC_SITE_URL is set.
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || (vercelHost ? `https://${vercelHost}` : "http://localhost:3000");

export const site = {
  name: "Global Surf IT Kochi",
  legalName: "Global Surf IT Pvt Ltd",
  url: siteUrl.replace(/\/$/, ""),
  phone: { label: "+91 70126 05646", href: "tel:+917012605646" },
  email: "careers@gs-it.ae",
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=Transasia+Cyberpark+Infopark+Phase+2+Kakkanad+Kochi",
  kochiAddress: "Tower B-10G, Transasia Cyberpark, Infopark Phase 2, Kakkanad, Kochi 682303",
  kochiAddressLines: ["Tower B-10G, Transasia Cyberpark", "Infopark Phase 2, Kakkanad", "Kochi 682303, Kerala"],
  footerAddressLines: ["Transasia Cyberpark, Infopark Phase 2", "Kakkanad, Kochi 682303"],
  dubaiAddress: "901, SIT Tower, Dubai Silicon Oasis, P.O. Box 13653, Dubai",
  groupWebsites: [
    { label: "GS IT", href: "https://www.gs-it.ae/" },
    { label: "GS Digital", href: "https://www.globalsurf.ae/" },
  ],
  copyright: "© 2026 Global Surf IT Pvt Ltd.",
  /** Remove this line (set it to "") once real photos and video are in place. */
  imageNote:
    "The office video and all office and event images are 3D visualisations, shown until real footage is added.",
};

/** GS Digital's pages, used until the Kochi office has its own. */
export const social = {
  instagram: "https://www.instagram.com/globalsurf.digital/",
  linkedin: "https://www.linkedin.com/company/globalsurfdigital",
};

/** Words above the reels on the home and gallery pages. Update them when the Instagram account changes. */
export const reelsSection = {
  title: "Our latest reels",
  text: "Short videos from GS Digital’s Instagram.",
};

export const navigation = [
  { label: "Home", href: "/" },
  { label: "About us", href: "/about" },
  { label: "Gallery", href: "/gallery" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

export const stats = [
  { value: "2013", label: "The year GS started" },
  { value: "1,500+", label: "Clients so far" },
  { value: "150+", label: "People who know their field" },
];

export const teams = [
  { name: "Software and web development", description: "They build websites and web apps for clients, plus the tools we use ourselves every day." },
  { name: "Quality assurance", description: "They try to break things before a client does. Nothing goes live until they’re happy with it." },
  { name: "Digital marketing", description: "They handle SEO and ads for GS Digital’s clients and for our own companies, and explain what the numbers mean." },
  { name: "Content and design", description: "They write the words, design the pages and make the videos." },
  { name: "Remote IT support", description: "They pick up when someone in the UAE is stuck, and often sort it out without anyone having to drive over." },
  { name: "HR and recruitment", description: "They’ll be the first people you speak to if you apply, and the ones who help you settle in." },
];

/** Contact form topics and the address each one goes to. */
export const topics: [Topic, ...Topic[]] = [
  { id: "ask", label: "General enquiry", email: "careers@gs-it.ae" },
  { id: "it", label: "GS IT services", email: "hello@gs-it.ae" },
  { id: "dig", label: "GS Digital services", email: "hello@globalsurf.ae" },
  { id: "sec", label: "GS IT Security services", email: "hello@gs-it.ae" },
  { id: "av", label: "GS AV services", email: "hello@gs-it.ae" },
];
