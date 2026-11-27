import { shot } from "./media";
import type { Site } from "./types";

/** Websites launched October–November 2026, shown first on the Web case study. */
export const latestSites: Site[] = [
  {
    name: "Cruise Ship Arrivals",
    url: "https://cruiseshiparrivals.com",
    status: "Live",
    stack: "Next.js 16 · Prisma · Neon · own CMS",
    summary: "Shore excursions for cruise passengers arriving in Egypt, for Narmer Tours.",
    points: [
      "English, Italian and Spanish, with excursions grouped by port",
      "Its own admin: the owner edits excursions, ports and boats without a developer",
      "Enquiries go straight to the operator’s inbox",
    ],
    desktop: shot("csa-d"),
    mobile: shot("csa-m"),
    full: shot("csa-full"),
  },
  {
    name: "Syaha Tour",
    url: "https://syahatours.com",
    status: "Live",
    stack: "Next.js 16 · on the client’s own domain",
    summary: "An Egypt tour company with stays on Aswan’s Elephantine Island, rebuilt from a template site.",
    points: [
      "Built only from facts the client confirmed — no invented prices or reviews",
      "Programmes, stays and planning guides for Cairo, Luxor and Aswan",
      "Enquiry form that opens WhatsApp pre-written and emails a copy",
    ],
    desktop: shot("syaha-d"),
    mobile: shot("syaha-m"),
    full: shot("syaha-full"),
  },
  {
    name: "WASALNY",
    url: "https://wasalny-delta.vercel.app",
    status: "Live",
    stack: "Next.js 16 · Postgres · routing engine",
    summary: "An Arabic-first journey planner for Cairo’s metro, monorail, buses and microbuses.",
    points: [
      "84 metro stations and 1,780 bus and microbus route-directions from open survey data",
      "Fare-aware routing that answers in well under a second",
      "Installable on a phone, right-to-left by default; non-commercial data licence for now",
    ],
    desktop: shot("wasalny-d"),
    mobile: shot("wasalny-m"),
  },
  {
    name: "Treasure Egypt — Dahabiya FAM trip",
    url: "https://treasure-egypt-dahabiya-italia.vercel.app/?lang=it",
    status: "Live",
    stack: "Next.js static export",
    summary: "An Italian one-pager for an 8-day Nile dahabiya trip, behind a printed QR flyer.",
    points: [
      "Built from the operator’s Italian programme document; gaps flagged, not guessed",
      "An English edition, with non-Italian visitors sent to it automatically",
      "Agent contact form and a matching A4 QR flyer",
    ],
    desktop: shot("te-italia-d"),
    mobile: shot("te-italia-m"),
    full: shot("te-italia-full"),
  },
];
