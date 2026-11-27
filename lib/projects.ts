import { i, v, shot } from "./media";
import type { Project, Category } from "./types";
import { latestProjects } from "./projects-latest";
import { latestSites } from "./sites-latest";

/*
 * Every project, in portfolio order. Copy is factual: statuses say what
 * actually happened (Delivered / Live / Pilot / Staged / Concept), and no
 * performance numbers are quoted because none have been measured yet.
 */

const coreProjects: Project[] = [
  /* ───────────────────────── 01 ───────────────────────── */
  {
    slug: "treasure-egypt",
    no: "01",
    title: "Treasure Egypt Tours — One Journey, Many Worlds",
    short: "Treasure Egypt",
    client: "Treasure Egypt Tours & Travel",
    year: "2025 — 2026",
    category: "Campaigns",
    disciplines: ["Campaign direction", "Video advertising", "Social system", "Print"],
    status: "Delivered",
    accent: "#F07C00",
    tint: "#0B0A1F",
    url: "https://treasureegypttours.com/",
    tagline: "Four countries, one operator, one visual language — from 9:16 hooks to a trade-show wall.",
    cover: i("te/key3-h_petra"),
    thumb: "/m/te/threedest-cover.webp",
    blocks: [
      {
        t: "lede",
        text: "Treasure Egypt sells Egypt, Jordan, Dubai and Turkey. The brief was to make four very different destinations feel like one trip — and to make a thumb stop on it.",
        aside: "I lead marketing at Treasure Egypt. This page collects the campaign films, the social system and the print work produced in-house in 2025–26.",
      },
      {
        t: "brief",
        items: [
          { k: "Brief", v: "Turn a multi-country operator into a single, premium story that works in Reels, Feed and Stories." },
          { k: "Idea", v: "“One journey. Many worlds.” Every film moves one traveller through several destinations with hard, matched cuts." },
          { k: "Deliverables", v: "3 campaign films × 3 placements, a destination promo, 31 feed posts + stories, booth panels and print." },
          { k: "Role", v: "Creative direction, scripting, AI-assisted production, edit, sound, copy." },
        ],
      },
      {
        t: "film",
        title: "3 Destinations. One Journey.",
        caption: "20 s · Egypt → Jordan → Dubai. 19 keyframes, 18 clips cut to a 150 BPM grid, original score with a Hijaz oud motif. Shown in 4:5 — also cut for 9:16 and 1:1.",
        media: v("te/threedest-45", { sound: true }),
        status: "Delivered",
      },
      {
        t: "reels",
        title: "Same idea, three openings",
        caption: "Each film opens on a different hook — a question, a promise, a place — so the campaign can be tested on the first second, not just the offer.",
        items: [
          v("te/threedest-916", { label: "“Where will you go next?”", sound: true }),
          v("te/fourworlds-916", { label: "“How many worlds in one trip?”", sound: true }),
          v("te/onejourney-916", { label: "“One journey. Four worlds.”", sound: true }),
        ],
      },
      {
        t: "statement",
        text: "Hook in one second, place in three, brand by the end card. Nothing on screen that the trip can’t deliver.",
      },
      {
        t: "keyframes",
        title: "One traveller, four worlds",
        caption: "For “Four Worlds” a single anchor frame locks the traveller; every next keyframe swaps only the environment — Giza, Petra, Dubai, Istanbul. Clips are generated between consecutive keyframes so each cut lands on the same pose.",
        items: ["k0", "k1", "k2", "k3", "k4"].map((k) => i(`te/key4-${k}`)),
        result: v("te/fourworlds-45", { sound: true }),
      },
      {
        t: "gallery",
        title: "The social system",
        caption: "31 feed posts and matching stories across Egypt, Dubai, Jordan, Turkey and a combined trip — bright, sunlit, logo always in its original navy and orange on a white plate.",
        layout: "masonry",
        items: [
          i("te/egypt-01_giza"), i("te/egypt-02_felucca"), i("te/jordan-01_petra"), i("te/egypt-03_abusimbel"),
          i("te/dubai-01_burj"), i("te/turkey-01_balloons"), i("te/egypt-06_karnak"), i("te/jordan-03_wadirum"),
          i("te/egypt-10_trust"), i("te/turkey-02_bluemosque"), i("te/egypt-05_philae"), i("te/combo-01_three"),
        ],
      },
      {
        t: "reels",
        title: "Stories",
        items: [i("te/story-01_giza"), i("te/story-02_felucca"), i("te/story-04_camels"), i("te/story-06_karnak"), i("te/story-09_offer")],
      },
      {
        t: "film",
        title: "One trusted partner. Six countries.",
        caption: "83 s promo built around the company website — Egypt, Jordan, the Gulf and the Nile cruise, mapped as one network.",
        media: v("te/promo-169", { sound: true }),
        status: "Delivered",
      },
      {
        t: "gallery",
        title: "Off-screen: booth & print",
        caption: "Floor-to-ceiling panels (≈ 38 × 91 in) for the company’s exhibition stand — Egypt, the dahabiya by day, the dahabiya at sunset.",
        layout: "trio",
        items: [i("te/print-a"), i("te/print-b"), i("te/print-c")],
      },
      {
        t: "links",
        items: [{ label: "treasureegypttours.com", href: "https://treasureegypttours.com/", note: "Client website" }],
      },
    ],
  },

  /* ───────────────────────── 02 ───────────────────────── */
  {
    slug: "egypt-campaigns",
    no: "02",
    title: "Egypt, Handled. — Destination campaigns",
    short: "Egypt, Handled.",
    client: "Treasure Egypt Tours & Travel",
    year: "2026",
    category: "Campaigns",
    disciplines: ["Campaign concept", "Documentary-style ads", "Short-form video", "Localisation"],
    status: "Delivered",
    accent: "#D8A657",
    tint: "#14100A",
    tagline: "Selling the people who make Egypt easy — not just the pyramids.",
    cover: v("egypt/reel02"),
    thumb: "/m/egypt/ad-02.webp",
    blocks: [
      {
        t: "lede",
        text: "Demand for Egypt is already there. What stops people booking is doubt: safety, hassle, being taken for a ride. So the campaign doesn’t sell the monuments — it sells the person waiting at arrivals.",
        aside: "Big idea: “Egypt, Handled.” Built for Treasure Egypt as the hero platform of its 2026 paid-social plan.",
      },
      {
        t: "brief",
        items: [
          { k: "Insight", v: "The barrier isn’t desire, it’s trust. Show the hand-off, not the postcard." },
          { k: "Territories", v: "Aspiration · Safety & the guide · Honeymoon on the Nile · Social proof · Risk reversal" },
          { k: "Audiences", v: "Couples, families, first-timers 30–65, culture travellers; Portuguese and Spanish versions for Europe." },
          { k: "Formats", v: "4:5 hero stills, 9:16 Reels, localised PT / ES feed ads" },
        ],
      },
      {
        t: "reels",
        title: "The human side of travel",
        caption: "Five 5-second Reels animated from the hero stills — a guide meeting a couple at the airport, a walk at Giza, a dahabiya at sunset.",
        items: [
          v("egypt/reel16", { label: "Airport welcome" }),
          v("egypt/reel02", { label: "The guide" }),
          v("egypt/reel07", { label: "Couple at the Sphinx" }),
          v("egypt/reel04", { label: "Honeymoon on the Nile" }),
          v("egypt/reel01", { label: "Pyramids, POV" }),
        ],
      },
      {
        t: "gallery",
        title: "Five hero frames",
        caption: "Each still owns one doubt and answers it. Text is never baked into the image, so every frame can be re-cut per market.",
        layout: "masonry",
        items: [i("egypt/ad-01", { label: "Aspiration & trust" }), i("egypt/ad-02", { label: "Safety & the guide" }), i("egypt/ad-04", { label: "Honeymoon dahabiya" }), i("egypt/ad-07", { label: "Social proof" }), i("egypt/ad-16", { label: "Risk reversal" })],
      },
      {
        t: "statement",
        text: "Make it feel documentary. Real light, real distance, people who look like they’re on holiday — not in an advert.",
      },
      {
        t: "gallery",
        title: "Localised for Europe",
        caption: "Portuguese and Spanish feed ads for the plan’s priority markets.",
        layout: "grid",
        items: [i("egypt/eu-w1_felucca_pt"), i("egypt/eu-w4_giza_es"), i("egypt/eu-w5_dahabiya_pt"), i("egypt/eu-w6_karnak_pt"), i("egypt/eu-w2_felucca_es"), i("egypt/eu-w3_giza_pt")],
      },
      {
        t: "gallery",
        title: "Travel-guide posters",
        caption: "Discover Egypt · Land of Pharaohs · Sail the Nile in style — poster series for organic social.",
        layout: "trio",
        items: [i("egypt/poster-1"), i("egypt/poster-2"), i("egypt/poster-3")],
      },
      {
        t: "keyframes",
        title: "Egypt keyframes",
        caption: "Destination keyframes developed for the multi-country films — one couple reused as a reference across every lifestyle shot.",
        items: ["e_pyramids", "e_sphinx", "e_nile", "e_luxor", "e_market", "e_redsea"].map((k) => i(`te/key3-${k}`)),
      },
    ],
  },

  /* ───────────────────────── 03 ───────────────────────── */
  {
    slug: "dahabiyat",
    no: "03",
    title: "Dahabiyat — The Nile, at its own pace.",
    short: "Dahabiyat",
    client: "Dahabiyat · Cleopatra fleet",
    year: "2026",
    category: "Film",
    disciplines: ["Brand film", "Itinerary storytelling", "Art direction", "Web"],
    status: "Delivered",
    accent: "#C9A46A",
    tint: "#071313",
    url: "https://www.dahabiyat.com/en",
    tagline: "A 60-second film where the boat is the way in, not the whole story.",
    cover: v("dhb/aerial-shot4-orbit"),
    thumb: "/m/dhb/az-hero-sail-dusk.webp",
    blocks: [
      {
        t: "lede",
        text: "A dahabiya is slow on purpose. The film had to be too: river first, people second, the boat as the frame they look out of.",
        aside: "Brand film for Dahabiyat, the Esna-built sailing fleet, delivered in 16:9, 4:5 and 9:16. Boat shots are animated from the real Azhar photographs, so the vessel never changes shape.",
      },
      {
        t: "film",
        title: "The Nile, at its own pace.",
        caption: "60 s · 17 segments, one grade, film grain, nine voice-over lines and an original score (pad, oud, frame drum). Captions in the site’s own typefaces.",
        media: v("dhb/film-169", { sound: true }),
        status: "Delivered",
      },
      {
        t: "brief",
        items: [
          { k: "Brief", v: "Sell a slow, boutique way of seeing Egypt to French, Italian and English travellers." },
          { k: "Approach", v: "Atmosphere, heritage, human moments. The boat appears as arrival, shelter and view — never as a product shot." },
          { k: "Rule", v: "Never let a model invent the vessel. Every boat shot starts from a real photograph of the real boat." },
          { k: "Formats", v: "16:9 web & YouTube · 4:5 feed · 9:16 Reels" },
        ],
      },
      {
        t: "route",
        title: "Five days, Esna to Aswan",
        caption: "The itinerary the storytelling is built on — each stop a chapter, each chapter one feeling.",
        stops: [
          { day: "Day 1", name: "Esna", note: "Boarding from the bow. Lunch under canvas." },
          { day: "Day 1", name: "El Hegz Island", note: "First mooring. Village life on the bank." },
          { day: "Day 2", name: "El Kab", note: "Rock tombs and an empty desert valley." },
          { day: "Day 2", name: "Edfu", note: "The Temple of Horus by late light." },
          { day: "Day 3", name: "Gebel el-Silsila", note: "Ancient quarries; the river narrows." },
          { day: "Day 4", name: "Kom Ombo", note: "The double temple above the water." },
          { day: "Day 4", name: "Daraw", note: "Camel market and Nubian colour." },
          { day: "Day 5", name: "Aswan", note: "Granite, feluccas, the end of the line." },
        ],
      },
      {
        t: "reels",
        title: "Recomposed, not cropped",
        caption: "Every segment has its own focus point per format, so the vertical cut keeps the people in frame.",
        items: [v("dhb/film-916", { label: "9:16", sound: true }), v("dhb/film-45", { label: "4:5", sound: true })],
      },
      {
        t: "gallery",
        title: "Atmosphere, heritage, human moments",
        caption: "Keyframes for the people and detail shots — tea, rope, hands, a temple, a sandbank, dinner on deck.",
        layout: "masonry",
        items: ["k01_river", "k04_rope", "k04_tea", "k07_temple", "k04_hand", "k08_sandbank", "k09_dinner", "k10_sunset", "k_cabin_couple"].map((k) => i(`dhb/key-${k}`)),
      },
      {
        t: "reels",
        title: "Real boat, moving camera",
        caption: "Drone and deck moves generated from the Azhar’s own photographs.",
        items: [v("dhb/aerial-shot1-bow-pushin", { label: "Bow push-in" }), v("dhb/aerial-shot4-orbit", { label: "Orbit" }), v("dhb/shot3-lattice-cranedown", { label: "Lattice crane-down" }), v("dhb/aerial-shot3-sundeck-cranedown", { label: "Sun deck" })],
      },
      {
        t: "film",
        title: "Website film — Cleopatra fleet",
        caption: "“Four boats, hand-built in Esna.” A 52 s promo that animates the fleet website itself — its type, the Esna → Aswan route, the rates — for social and launch.",
        media: v("dhb/cleopatra-promo", { sound: true }),
        status: "Delivered",
      },
      {
        t: "gallery",
        title: "Editorial photography direction",
        caption: "Selection and grading of the fleet’s photography for web and print.",
        layout: "grid",
        items: [i("dhb/az-car-aerial-sail"), i("dhb/az-hero-twilight-lit"), i("dhb/az-gastro-table"), i("dhb/az-car-deck-sunset"), i("dhb/cl-fleet-queen-sunset"), i("dhb/az-car-cabin-double")],
      },
      {
        t: "links",
        items: [
          { label: "dahabiyat.com", href: "https://www.dahabiyat.com/en", note: "Fleet website (built by me — see Web)" },
          { label: "dahabiyatours.com", href: "https://dahabiyatours.com", note: "Azhar single-boat site" },
        ],
      },
    ],
  },

  /* ───────────────────────── 04 ───────────────────────── */
  {
    slug: "alta-vida",
    no: "04",
    title: "Alta Vida Tours — Journeys for the high life.",
    short: "Alta Vida",
    client: "Alta Vida Tours",
    year: "2026",
    category: "Film",
    disciplines: ["Itinerary films", "Social", "Meta ads", "Website"],
    status: "Delivered",
    accent: "#E11414",
    tint: "#120808",
    url: "https://altavidatours.com",
    tagline: "Each itinerary told as its own short film — day by day, place by place.",
    cover: v("av/classical-loop"),
    thumb: "/m/av/feed-01_highlife.webp",
    blocks: [
      {
        t: "lede",
        text: "Alta Vida is a boutique private-travel house for Egypt, Jordan and Dubai. Its ads don’t list monuments — they walk you through the days.",
        aside: "Alta Vida Tours is powered by Treasure Egypt Tours & Travel. I built the website, the itinerary films, the social set and the first Meta campaign.",
      },
      {
        t: "links",
        items: [
          { label: "10 Days Classical Egypt", href: "/work/alta-vida-10-days", note: "Itinerary film · case study" },
          { label: "7 Days Egypt Classic", href: "/work/alta-vida-7-days", note: "Reel series + ads pack · case study" },
        ],
      },
      {
        t: "palette",
        title: "Brand, taken from the logo",
        colors: [
          { name: "Alta Red", hex: "#E11414", use: "Logo disc, italic accent line" },
          { name: "Ink", hex: "#0C0C0E", use: "Canvas, gradients" },
          { name: "Cream", hex: "#F6F1E9", use: "Type, frames" },
        ],
        type: [
          { name: "Display", family: "var(--f-serif)", sample: "Journeys for the high life." },
        ],
      },
      {
        t: "gallery",
        title: "Social set",
        caption: "13 feed posts + 13 stories in the website’s voice: a roman cream line, a red italic line, a thin frame.",
        layout: "masonry",
        items: ["01_highlife", "02_abusimbel", "05_honeymoon", "06_petra", "03_aswan", "09_dubai", "07_wadirum", "04_luxor", "12_three"].map((k) => i(`av/feed-${k}`)),
      },
      {
        t: "reels",
        title: "Egyptian Mystery",
        caption: "A mood reel for the brand account.",
        items: [v("av/mystery-916", { sound: true }), i("av/story-01_highlife"), i("av/story-06_petra")],
      },
    ],
  },
  {
    slug: "alta-vida-10-days",
    no: "04.1",
    title: "10 Days Classical Egypt",
    short: "10 Days",
    client: "Alta Vida Tours",
    year: "2026",
    category: "Film",
    disciplines: ["Itinerary film", "Localisation"],
    status: "Delivered",
    accent: "#E11414",
    tint: "#120808",
    parent: "alta-vida",
    url: "https://altavidatours.com/tours/10-days-09-nights-classical-egypt",
    tagline: "Cairo, a dahabiya, Luxor — ten days in 75 seconds.",
    cover: v("av/classical-loop"),
    thumb: "/m/av/classical-169.webp",
    blocks: [
      {
        t: "lede",
        text: "A best-seller that is hard to summarise: four cities, a three-night dahabiya and ten days. The film follows one couple and lets the transitions do the itinerary.",
      },
      {
        t: "film",
        title: "10 Days Classical Egypt",
        caption: "75 s · English master. Arrival with a private driver, Giza, an Egyptologist at the temple wall, the dahabiya, Karnak.",
        media: v("av/classical-169", { sound: true }),
        status: "Delivered",
      },
      {
        t: "days",
        title: "The itinerary on screen",
        media: i("web/altavida-tour10-d"),
        days: [
          { day: "01", title: "Arrival in Cairo", text: "Met at the airport, driven to the hotel." },
          { day: "02", title: "Giza & the Sphinx", text: "The pyramids, then a flight south to Aswan." },
          { day: "03", title: "Philae, the Nile begins", text: "Board the dahabiya; Kom Ombo and Gebel el-Silsila." },
          { day: "04", title: "Edfu", text: "The Temple of Horus, sailing on toward Luxor." },
          { day: "05", title: "El Kab & Esna", text: "Cliff tombs, then Esna." },
          { day: "06", title: "Luxor temples", text: "Karnak and Luxor Temple." },
          { day: "07", title: "Valley of the Kings", text: "Royal tombs, Hatshepsut, back to Cairo." },
          { day: "08–10", title: "Cairo, Alexandria, home", text: "A free day, an optional coast trip, departure." },
        ],
      },
      {
        t: "film",
        title: "Versión en español",
        caption: "The same cut in Spanish, for the Spain and Latin America campaigns.",
        media: v("av/classical-es-169", { sound: true }),
        status: "Delivered",
      },
      {
        t: "links",
        items: [{ label: "View the tour page", href: "https://altavidatours.com/tours/10-days-09-nights-classical-egypt", note: "altavidatours.com" }, { label: "Back to Alta Vida", href: "/work/alta-vida" }],
      },
    ],
  },
  {
    slug: "alta-vida-7-days",
    no: "04.2",
    title: "7 Days Egypt Classic",
    short: "7 Days",
    client: "Alta Vida Tours",
    year: "2026",
    category: "Campaigns",
    disciplines: ["Reel series", "Meta ads pack", "Copy EN / ES"],
    status: "Staged",
    accent: "#E11414",
    tint: "#120808",
    parent: "alta-vida",
    url: "https://altavidatours.com/tours/07-days-06-nights-egypt-classic",
    tagline: "Egypt in a week — the way you’d actually want to see it.",
    cover: v("av/classic-loop"),
    thumb: "/m/av/reel-7-days.webp",
    blocks: [
      {
        t: "lede",
        text: "The entry-level classic, sold one chapter at a time: Giza at dawn, three nights on the Nile, the temples. Then a ready-to-launch ads pack that points every placement at the tour page.",
      },
      {
        t: "reels",
        title: "A four-part reel series",
        caption: "4:5 reels, each one a day of the trip, ending on the same brand card.",
        items: [v("av/reel-7-days", { label: "7 days", sound: true }), v("av/reel-giza", { label: "Giza", sound: true }), v("av/reel-nile", { label: "3 nights on the Nile", sound: true }), v("av/reel-temples", { label: "Temples", sound: true })],
      },
      {
        t: "reels",
        title: "The ads pack",
        caption: "One message cut for every placement: 16:9, 1:1, 4:5 (15 s) and 9:16 (30 s and 60 s).",
        items: [v("av/pack-916", { label: "Reels · 30 s", sound: true }), v("av/pack-45", { label: "Feed · 15 s", sound: true }), v("av/classic-916", { label: "Reels · 60 s", sound: true })],
      },
      {
        t: "table",
        title: "Campaign build",
        caption: "Prepared as a paste-ready Ads Manager sheet. Not launched yet, so there are no results to report.",
        head: ["Level", "Setting"],
        rows: [
          ["Objective", "Traffic → tour page, tracked with UTMs and the pixel"],
          ["Audience", "35–65+, US · UK · CA · ES · MX, English + Spanish"],
          ["Interests", "Ancient Egypt · Nile · Luxury travel · Archaeology · Cultural tourism"],
          ["Placements", "Instagram Feed + Reels only, per-placement media"],
          ["Ads", "EN and ES versions of one video ad"],
          ["Checks", "Day 3 landing events · Day 5 CTR · Day 7 leads · Day 10 placement split"],
        ],
      },
      {
        t: "statement",
        text: "Private Egyptologist. The Pyramids before the crowds. The Nile sailed between Aswan and Luxor. One planner, every detail arranged.",
        by: "Primary text, English ad",
      },
      {
        t: "links",
        items: [{ label: "View the tour page", href: "https://altavidatours.com/tours/07-days-06-nights-egypt-classic", note: "altavidatours.com" }, { label: "Back to Alta Vida", href: "/work/alta-vida" }],
      },
    ],
  },

  /* ───────────────────────── 05 ───────────────────────── */
  {
    slug: "hajj-umrah",
    no: "05",
    title: "Hajj & Umrah — رحلتك… ورعايتنا",
    short: "Hajj & Umrah",
    client: "Treasure Egypt · Religious tourism",
    year: "2026",
    category: "Arabic",
    disciplines: ["Arabic campaign", "Brand system", "Social ads", "Art direction"],
    status: "Delivered",
    accent: "#E9A23B",
    tint: "#05062A",
    tagline: "Your journey — and our care. Arabic campaigns built on facts, from a no-price pilot to dated departures.",
    cover: i("umrah/plate-madinah_umbrellas"),
    thumb: "/m/umrah/c06a-feed.webp",
    blocks: [
      {
        t: "lede",
        text: "A pilgrimage is not a holiday, and it shouldn’t be sold like one. The campaign speaks to families with calm, respect and proof — licence, duration, supervisor, visa — before it ever mentions a price.",
        aside: "Arabic-only work for Treasure Egypt’s religious-tourism department. The pilot (3 concepts × 3 tones × 3 sizes = 27 creatives) shows no prices; the November click-to-WhatsApp campaign and the Ramadan 1448 programmes that followed do, because they sell dated departures.",
      },
      {
        t: "rtl",
        title: "Headlines",
        lines: [
          { ar: "اجعل عمرتك رحلةً لا تُنسى", en: "Make your Umrah a journey you never forget" },
          { ar: "في المدينة… تجد السكينة", en: "In Madinah, you find stillness" },
          { ar: "جاهز لعمرة أكتوبر؟", en: "Ready for an October Umrah?" },
          { ar: "صلّ في المسجد النبوي", en: "Pray in the Prophet’s Mosque" },
        ],
      },
      {
        t: "gallery",
        title: "Three tones, one system",
        caption: "A — emotional · B — premium · C — performance. The same concept, three ways in, so the account can learn which voice the audience trusts.",
        layout: "trio",
        items: [i("umrah/c02a-feed", { label: "A · Emotional" }), i("umrah/c02b-feed", { label: "B · Premium" }), i("umrah/c02c-feed", { label: "C · Performance" })],
      },
      {
        t: "palette",
        title: "Built from the logo",
        colors: [
          { name: "Treasure Navy", hex: "#020181", use: "Logo, panels" },
          { name: "Night Ink", hex: "#070834", use: "Overlays" },
          { name: "Treasure Orange", hex: "#F07C00", use: "CTA only" },
          { name: "Ihram Cream", hex: "#F7F1E6", use: "Text on photos" },
          { name: "Haram Sand", hex: "#D9C6A5", use: "Sublines, tags" },
        ],
        type: [
          { name: "Amiri Bold — emotional & premium headlines", family: "var(--f-amiri)", sample: "رحلتك… ورعايتنا", rtl: true },
          { name: "Tajawal — performance & body", family: "var(--f-tajawal)", sample: "تأشيرة بباركود · مشرف ذو خبرة", rtl: true },
        ],
      },
      {
        t: "gallery",
        title: "Makkah & Madinah",
        caption: "Text never covers the Kaaba, a face or a raised hand. When the Kaaba sits mid-frame, the headline moves to the sky.",
        layout: "masonry",
        items: [i("umrah/c06a-feed"), i("umrah/c11b-feed"), i("umrah/c06b-feed"), i("umrah/c11a-feed"), i("umrah/c06c-feed"), i("umrah/c11c-feed")],
      },
      {
        t: "reels",
        title: "Stories",
        caption: "1080 × 1920 with nothing in the top 250 px or the bottom 340 px.",
        items: [i("umrah/c02a-story"), i("umrah/c06b-story"), i("umrah/c11c-story"), i("umrah/c06a-story")],
      },
      {
        t: "gallery",
        title: "Square",
        layout: "grid",
        items: [i("umrah/c02b-square"), i("umrah/c06c-square"), i("umrah/c11a-square")],
      },
      {
        t: "gallery",
        title: "Second series — five chapters",
        caption: "Makkah · Umrah · Family · Madinah · The complete journey — each in 1:1, 4:5 and 9:16.",
        layout: "masonry",
        items: [i("umrah/tel-01-45"), i("umrah/tel-02-45"), i("umrah/tel-03-45"), i("umrah/tel-04-45"), i("umrah/tel-05-45")],
      },
      {
        t: "gallery",
        title: "November 2026 — click-to-WhatsApp",
        caption: "Dated departures from Cairo, a hero trip and one action: message on WhatsApp. Built to the department’s own plan and weekly budget, in every placement size.",
        layout: "masonry",
        items: [i("um2/ad1-4x5"), i("um2/ad2-4x5"), i("um2/ad2-9x16"), i("um2/ad1-1x1")],
      },
      {
        t: "gallery",
        title: "Sha’ban, Ramadan & winter programmes",
        caption: "Supplier price sheets rebuilt as Treasure Egypt programme posts — hotels, dates and prices by room type, with the department’s licence and phone lines.",
        layout: "masonry",
        items: [i("um2/ramadan-price-feed"), i("um2/shaaban-info-feed"), i("um2/novdec-price-feed"), i("um2/ramadan-offer-story"), i("um2/novdec-info-feed")],
      },
      {
        t: "note",
        text: "The client logo is used as supplied — navy on a white plate, never recoloured, never placed over the Kaaba. All Arabic type is set in HTML and rendered in Chrome so the shaping is correct.",
      },
    ],
  },

  /* ───────────────────────── 06 ───────────────────────── */
  {
    slug: "meta-advertising",
    no: "06",
    title: "Digital marketing & Meta advertising",
    short: "Meta & Growth",
    client: "Treasure Egypt · Alta Vida · Novera · RMA Studio",
    year: "2024 — 2026",
    category: "Strategy",
    disciplines: ["Campaign architecture", "Funnels", "Creative testing", "Copy"],
    status: "Staged",
    accent: "#8FA8FF",
    tint: "#080B16",
    tagline: "The thinking behind the ads: structure, funnel, tests, hooks — and the creative that carries them.",
    cover: v("egypt/reel16"),
    thumb: "/m/egypt/ad-07.webp",
    blocks: [
      {
        t: "lede",
        text: "Good creative in a bad structure is wasted money. Every campaign here starts with the same three questions: where is the doubt, what’s the next step, and how will we know.",
        aside: "Strategy and builds for Treasure Egypt and Alta Vida, plus social work for an AI agency brand and an architecture studio. Campaigns below are built and staged; none have run long enough to quote results, so none are quoted.",
      },
      {
        t: "steps",
        title: "Funnel: from Reel to booked call",
        items: [
          { k: "01", title: "Stop", text: "9:16 and 4:5 video with a one-second hook. Three openings per idea so the first frame can be tested." },
          { k: "02", title: "Reassure", text: "Trust frames — the guide, the licence, the risk reversal — retarget video viewers." },
          { k: "03", title: "Capture", text: "Instant Form or Click-to-WhatsApp. The ask is a free custom itinerary in 24 h, not a booking." },
          { k: "04", title: "Follow up", text: "Leads land in a CRM that scores them and runs WhatsApp + email follow-ups automatically.", status: "Local build" },
        ],
      },
      {
        t: "table",
        title: "Campaign architecture — Treasure Egypt",
        caption: "Built in Ads Manager and left paused: the account still needs a linked Facebook Page and billing before lead and WhatsApp objectives can go live.",
        head: ["Level", "Name", "Goal", "Geo / budget"],
        rows: [
          ["Campaign", "TET | Leads | Prospecting", "Leads (ABO)", "—"],
          ["Ad set 1", "Instant Form", "Lead form", "US · GB · CA · AU — $10/day"],
          ["Ad set 2", "Click-to-WhatsApp", "Conversations", "US · GB · CA · AU — $10/day"],
          ["Ad set 3", "Instant Form — GCC & EU", "Lead form", "AE · SA · QA · DE · FR · IT — $8/day"],
        ],
      },
      {
        t: "steps",
        title: "Plan: 12 months, bootstrapped",
        items: [
          { k: "Bet 1", title: "Fix the leaks first", text: "Publish real prices and gather fresh reviews before spending a dollar on traffic." },
          { k: "Bet 2", title: "Compounding organic", text: "Multilingual SEO, Reels and referrals — Portugal first, then Spain, Italy, France, Germany." },
          { k: "Bet 3", title: "A small paid test", text: "“Egypt, Handled.” on Meta only once 1 and 2 are in place. North star: qualified enquiries per week." },
        ],
      },
      {
        t: "table",
        title: "Hook bank",
        caption: "Openers written for testing — each one maps to a different doubt or desire.",
        head: ["Hook", "Angle"],
        rows: [
          ["Where will you go next?", "Curiosity · multi-country"],
          ["How many worlds in one trip?", "Value · variety"],
          ["Egypt in a week — the way you’d actually want to see it.", "Efficiency · private"],
          ["The morning you meet the Pyramids.", "Emotion · day-by-day"],
          ["جاهز لعمرة أكتوبر؟", "Urgency · Arabic performance"],
        ],
      },
      {
        t: "gallery",
        title: "Agency brand system — Novera",
        caption: "Launch social for Novera, an AI-automation agency MVP — explored as ChatGPT and Gemini image variants, then edited into one look.",
        layout: "masonry",
        items: [i("mk/novera-c-brand-scale"), i("mk/novera-c-problem"), i("mk/novera-c-what-we-do"), i("mk/novera-c-readytoscale"), i("mk/novera-gemini-website"), i("mk/novera-c-phone")],
      },
      {
        t: "gallery",
        title: "Seasonal social — architecture studio",
        caption: "Occasion posts for Rehab Manharawy Architects Studio (RMA), where I worked as marketing specialist. Imagery generated with Gemini.",
        layout: "grid",
        items: [i("mk/rma-1"), i("mk/rma-3"), i("mk/rma-eid")],
      },
    ],
  },

  /* ───────────────────────── 07 ───────────────────────── */
  {
    slug: "ai-production",
    no: "07",
    title: "AI-powered creative production",
    short: "AI Production",
    client: "Internal pipeline · used across clients",
    year: "2026",
    category: "AI production",
    disciplines: ["Pipeline design", "Prompt & art direction", "Compositing", "Sound"],
    status: "Delivered",
    accent: "#C9F25C",
    tint: "#0B0D07",
    tagline: "AI as a production crew — directed, constrained, and checked frame by frame.",
    cover: i("te/key4-k0"),
    thumb: "/m/te/key4-k2.webp",
    blocks: [
      {
        t: "lede",
        text: "The tools change every month. The craft doesn’t: a brief, a reference, a rule about what must stay real, and an edit that decides what survives.",
        aside: "How the films and campaigns in this portfolio were made. Each step is marked as delivered, or as a concept that hasn’t been produced yet.",
      },
      {
        t: "brief",
        items: [
          { k: "Orchestration", v: "Claude Code — writes and runs the build scripts, batch jobs and compositing." },
          { k: "Image", v: "Higgsfield: GPT Image 2.5, Nano Banana Pro, Recraft · Gemini" },
          { k: "Motion & voice", v: "Kling 3.0 image-to-video and start/end-frame clips · ElevenLabs voices" },
          { k: "Finishing", v: "ffmpeg, Python (PIL, numpy) for grade, captions, score and mix · headless Chrome for Arabic type" },
        ],
      },
      {
        t: "steps",
        title: "Workflow",
        items: [
          { k: "01", title: "Brief & rule", text: "What the piece must sell — and what must never be generated. The client’s boat, logo and landmarks always come from real references." },
          { k: "02", title: "Keyframes", text: "One anchor frame fixes the people. Every following frame changes only the environment.", media: i("te/key3-couple") },
          { k: "03", title: "Motion", text: "Clips are generated between consecutive keyframes so cuts land on matched poses. Each take is checked for direction, drift and morphing.", media: v("dhb/aerial-shot2-broadside-glide") },
          { k: "04", title: "Edit, sound, type", text: "Cut to a beat grid, graded as one film, scored and voiced, captioned in the brand’s own fonts — scripted, so a 9:16 and 4:5 recompose is one command." },
        ],
      },
      {
        t: "keyframes",
        title: "Case — 3 Destinations",
        caption: "19 keyframes (real photographs as landmark references, one couple anchor for every lifestyle shot) → 18 three-second clips → a 20-second cut on a 150 BPM grid.",
        items: ["e_pyramids", "j_siq", "h_petra", "d_burj", "d_marina", "j_wadirum"].map((k) => i(`te/key3-${k}`)),
        result: v("te/threedest-45", { sound: true }),
      },
      {
        t: "split",
        title: "Case — keeping the real boat real",
        text: "The first cut of the Dahabiyat film had a generated boat in the arrival shot. It looked plausible and it was wrong. Every boat shot was rebuilt from the client’s own photographs, and the opening sail shot was stabilised with a small tracker written for the job — roll and bob measured, then smoothed out (≈ 4.5 px → 1.5 px).",
        media: v("dhb/shot1-sunset-pushin"),
        status: "Delivered",
      },
      {
        t: "split",
        title: "Case — Arabic plates",
        text: "Six photoreal plates for the Umrah pilot, generated with no text in the image. All Arabic is set in HTML and rendered in Chrome, because image models and most image libraries can’t shape Arabic correctly.",
        media: i("umrah/plate-madinah_umbrellas"),
        flip: true,
        status: "Pilot",
      },
      {
        t: "gallery",
        title: "Case — interiors & transformations",
        caption: "Living-room concepts and timber-detail motion studies for N HAUS — exploration, not delivered rooms.",
        layout: "trio",
        items: [i("nh/living-1", { label: "Concept" }), v("nh/interior-slats", { label: "Concept" }), i("nh/living-3", { label: "Concept" })],
      },
      {
        t: "steps",
        title: "Planned — a 5-day dahabiya film",
        items: [
          { k: "Plan", title: "14-shot vertical shot list", text: "A 60 s, 9:16 film covering Esna → Aswan, with continuity tokens for the couple and the boat and a model chosen per shot.", status: "Concept" },
          { k: "Pre", title: "Reference-frame pass", text: "Three stills to lock the look before any motion: boat at golden hour, couple on deck, interior detail.", status: "Concept" },
        ],
      },
      {
        t: "note",
        text: "Concept = written, prompted or tested, not delivered to a client. Delivered = finished files handed over. No generated asset in this portfolio stands in for a real boat, a real logo or a real customer.",
      },
    ],
  },

  /* ───────────────────────── 08 ───────────────────────── */
  {
    slug: "nhaus",
    no: "08",
    title: "N HAUS — Wood, finished with intent.",
    short: "N HAUS",
    client: "N HAUS Furniture & Woodworks",
    year: "2026",
    category: "Craft & brand",
    disciplines: ["Brand presentation", "Website", "Project film", "Visual concepts"],
    status: "Live",
    accent: "#C9A06E",
    tint: "#16120D",
    url: "https://nhaus-v4.vercel.app",
    tagline: "Solid timber, real installs, believable proportions — presented like architecture.",
    cover: v("nh/pergola-render"),
    thumb: "/m/nh/work-104.webp",
    blocks: [
      {
        t: "lede",
        text: "N HAUS designs, builds and installs in solid wood — kitchens, joinery, pergolas, furniture, kitchenware. The work is real, so the presentation has to be: site photos, honest light, materials you can name.",
        aside: "Cairo craft house, est. 2019. I built the website, edited the project film and developed visual concepts across its three lines: Design & Build, Furniture & Woodworks, Kitchenware.",
      },
      {
        t: "film",
        title: "The pergola, from site to finished",
        caption: "A real build, documented and cut into a progression film: kiln-dried teak, steel, glass, landscape. The cut opens on the mark of Madera Home, N HAUS’s partner brand.",
        media: v("nh/pergola-film", { sound: true }),
        status: "Delivered",
      },
      {
        t: "gallery",
        title: "Build sequence",
        layout: "strip",
        items: ["build-1", "build-2", "build-3", "build-4", "build-5", "build-6"].map((k) => i(`nh/${k}`)),
      },
      {
        t: "gallery",
        title: "Installed work",
        caption: "From the 295-photo project archive on the site.",
        layout: "masonry",
        items: [i("nh/work-104"), i("nh/work-118"), i("nh/work-58"), i("nh/work-77"), i("nh/work-130"), i("nh/work-200"), i("nh/work-12"), i("nh/work-96"), i("nh/work-260")],
      },
      {
        t: "gallery",
        title: "Three lines, three heroes",
        caption: "Art-directed section images — Design & Build, Furniture, Kitchenware — warm, dark, tactile.",
        layout: "trio",
        items: [i("nh/ai-design-build", { label: "Design & Build" }), i("nh/ai-furniture", { label: "Furniture" }), i("nh/ai-kitchenware", { label: "Kitchenware" })],
      },
      {
        t: "split",
        title: "Outdoor living, rendered",
        text: "A pergola and garden-room concept, animated for social — slatted timber over stone, sized and detailed to be buildable.",
        media: v("nh/pergola-render"),
        status: "Concept",
      },
      {
        t: "gallery",
        title: "Living-room concepts",
        caption: "Living-room material studies: oak, linen, stone, low light.",
        layout: "trio",
        items: [i("nh/living-1"), i("nh/living-2"), i("nh/living-3")],
      },
      {
        t: "reels",
        title: "Interior transformations",
        caption: "Vertical studies for social — timber slats, cabinetry, window light.",
        items: [v("nh/interior-slats", { label: "Slat wall" }), v("nh/interior-window", { label: "Window & joinery" }), i("nh/kitchenware", { label: "Kitchenware" })],
      },
      {
        t: "links",
        items: [{ label: "nhaus-v4.vercel.app", href: "https://nhaus-v4.vercel.app", note: "Live website" }],
      },
    ],
  },

  /* ───────────────────────── 09 ───────────────────────── */
  {
    slug: "web",
    no: "09",
    title: "Web & digital experiences",
    short: "Web & Systems",
    client: "Tourism · healthcare · craft · operations",
    year: "2026",
    category: "Web & systems",
    disciplines: ["Next.js", "Multilingual", "CRM", "Internal tools"],
    status: "Live",
    accent: "#7FD6C2",
    tint: "#071211",
    tagline: "Sites that sell, and the systems behind them that quote, follow up and keep the books straight.",
    latest: true,
    cover: i("web/azhar-d"),
    thumb: "/m/web/dahabiyat-d.webp",
    blocks: [
      {
        t: "lede",
        text: "Twelve builds, all in production or in daily use: marketing sites in up to five languages, a shore-excursion site with its own CMS, a Cairo transport planner, a booking site with an owner dashboard, a sales CRM and an operations system for a tour operator.",
        aside: "Next.js (14–16), TypeScript, Tailwind, Postgres / SQLite, Vercel. Screens below are captured from the live sites; the CRM runs locally on demo data.",
      },
      {
        t: "sites",
        items: [
          ...latestSites,
          {
            name: "Dahabiyat",
            url: "https://www.dahabiyat.com/en",
            status: "Live",
            stack: "Next.js · 5 languages · AI chat",
            summary: "Marketing and booking site for a four-boat Nile fleet.",
            points: ["EN · FR · IT · ES · PT with hreflang and keyword landing pages", "Self-rolling departure schedule, Premium / Luxury tabs", "Claude-powered multilingual chatbot, WhatsApp booking"],
            desktop: shot("dahabiyat-d"),
            mobile: shot("dahabiyat-m"),
            full: shot("dahabiyat-full"),
          },
          {
            name: "Azhar Dahabiya",
            url: "https://dahabiyatours.com",
            status: "Live",
            stack: "Next.js 16 · Tailwind v4",
            summary: "Single-boat site for the Azhar on its own domain.",
            points: ["Interactive SVG deck plan — every room links to its section", "Five languages, real guest reviews, FAQ", "Enquiry form with WhatsApp fallback"],
            desktop: shot("azhar-d"),
            mobile: shot("azhar-m"),
            full: shot("azhar-full"),
          },
          {
            name: "Alta Vida Tours",
            url: "https://altavidatours.com",
            status: "Live",
            stack: "Next.js 14 · next-intl · 200 URLs",
            summary: "Private-travel house for Egypt, Jordan and Dubai.",
            points: ["32 multi-day tours with day-by-day itineraries", "Five locales, full structured data, FAQ rich results", "Lead route into the operator’s travel-management system; online payment"],
            desktop: shot("altavida-d"),
            mobile: shot("altavida-m"),
            full: shot("altavida-full"),
            extra: [shot("altavida-tour10-d"), shot("altavida-tour7-d")],
          },
          {
            name: "Egypt Lead Engine",
            status: "Local build",
            stack: "Next.js 16 · Prisma · Postgres · Claude",
            summary: "AI lead-generation and sales CRM for Treasure Egypt, in six languages.",
            points: ["Market landing pages → scored leads → pipeline", "Automated WhatsApp + email follow-up sequences", "Analytics, campaign attribution and an AI insights desk (demo data shown)"],
            desktop: shot("le-crm"),
            extra: [shot("le-pipeline"), shot("le-analytics"), shot("le-automations"), shot("le-campaigns"), shot("le-landing")],
          },
          {
            name: "Nile Ops",
            url: "https://nile-ops.vercel.app",
            status: "Live",
            stack: "Next.js 16 · Postgres · roles",
            summary: "Internal quote-to-cash system: sales → operations → finance.",
            points: ["Quotes freeze rates and FX when a client accepts", "Bookings, vouchers, supplier payments, invoices", "Each file sits on exactly one desk; margin hidden from ops", "Screens shown from a local copy with demo data — the live system is private"],
            desktop: shot("ops-quotes-67"),
            extra: [shot("ops-quotes"), shot("ops-operations"), shot("ops-finance")],
          },
          {
            name: "Nile Quote Desk",
            url: "https://quote-desk-rose.vercel.app",
            status: "Live",
            stack: "Vanilla JS · single file",
            summary: "Tour quotation calculator rebuilt from the operator’s pricing spreadsheet.",
            points: ["Matches the sheet’s worked example to the cent", "Group-size transport tiers, FX, margin, singles", "Saved quotes and CSV export in the browser"],
            desktop: shot("quotedesk-d"),
            mobile: shot("quotedesk-m"),
          },
          {
            name: "Lumi Dental Clinic",
            url: "https://lumi-dental-lime.vercel.app",
            status: "Live",
            stack: "Next.js 14 · Vercel Blob",
            summary: "Bilingual booking site for a Cairo dental clinic.",
            points: ["English / Arabic with full RTL", "WhatsApp booking, live Instagram offer", "Password-protected owner dashboard edits the offer without a developer"],
            desktop: shot("lumi-d"),
            mobile: shot("lumi-m"),
            full: shot("lumi-full"),
          },
          {
            name: "N HAUS",
            url: "https://nhaus-v4.vercel.app",
            status: "Live",
            stack: "Next.js 16 · Framer Motion",
            summary: "Three-line furniture and joinery brand site.",
            points: ["Data-driven category pages", "295-photo portfolio with masonry galleries", "Floating WhatsApp, partner strip, enquiry form"],
            desktop: shot("nhaus-d"),
            mobile: shot("nhaus-m"),
            full: shot("nhaus-full"),
          },
        ],
      },
    ],
  },
];

/** Insert each sub-project straight after its parent's family, without mutating the source lists. */
function withChildren(base: Project[], children: Project[]): Project[] {
  return children.reduce((list, child) => {
    const lastOfFamily = list.reduce((at, p, k) => (p.slug === child.parent || p.parent === child.parent ? k : at), -1);
    return lastOfFamily < 0 ? [...list, child] : [...list.slice(0, lastOfFamily + 1), child, ...list.slice(lastOfFamily + 1)];
  }, base);
}

/** Newest work first, then the original body of work with its new sub-projects in place. */
export const projects: Project[] = [
  ...latestProjects.filter((p) => !p.parent),
  ...withChildren(coreProjects, latestProjects.filter((p) => p.parent)),
];

export const categories: Category[] = ["Campaigns", "Film", "Arabic", "Strategy", "AI production", "Craft & brand", "Web & systems", "Publishing"];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

/** Top-level projects (itinerary sub-pages are reached from their parent). */
export const mainProjects = projects.filter((p) => !p.parent);

export const nextProject = (slug: string) => {
  const list = mainProjects;
  const p = getProject(slug)!;
  const idx = list.findIndex((x) => x.slug === (p.parent ?? slug));
  return list[(idx + 1) % list.length];
};
