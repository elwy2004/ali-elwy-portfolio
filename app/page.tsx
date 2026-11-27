import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import IndexList from "@/components/IndexList";
import Lines from "@/components/Lines";
import Marquee from "@/components/Marquee";
import Plate, { type PlateSpec } from "@/components/Plate";
import { i, shot, v } from "@/lib/media";
import { getProject, mainProjects, projects } from "@/lib/projects";
import { site } from "@/lib/site";

const plates: PlateSpec[] = [
  {
    slug: "te-brand-films",
    variant: "bleed",
    line: "Three minutes, five countries — and a two-minute film for Egypt alone.",
    media: [v("tef/wiw-loop")],
  },
  {
    slug: "anime-in-viaggio",
    variant: "tall",
    line: "An Italian campaign that sounds like the woman leading the trip, not a tour operator.",
    media: [v("aiv/reel-30"), i("aiv/f13-partenza-marzo")],
  },
  {
    slug: "treasure-egypt",
    variant: "trip",
    line: "Four countries made to feel like one trip — three films, three hooks, one traveller.",
    media: [v("te/threedest-916", { label: "3 Destinations" }), v("te/fourworlds-916", { label: "Four Worlds" }), v("te/onejourney-916", { label: "One Journey" })],
  },
  {
    slug: "trade-shows",
    variant: "wide",
    line: "The wall agents walk up to, the folder they take home, the film for everyone who missed it.",
    media: [v("trade/rimini-169")],
  },
  {
    slug: "alta-vida-campaign",
    variant: "tall",
    flip: true,
    line: "35 concepts, four formats, posted every day for five weeks.",
    media: [i("av2/p03"), v("av2/v4")],
  },
  {
    slug: "dahabiyat",
    variant: "bleed",
    line: "A 60-second film where the river leads and the boat is the window.",
    media: [v("dhb/film-loop")],
  },
  {
    slug: "alta-vida",
    variant: "wide",
    line: "Itineraries told day by day — a film for the ten-day classic, a reel series for the seven.",
    media: [v("av/classical-loop")],
  },
  {
    slug: "egypt-campaigns",
    variant: "tall",
    line: "Not the pyramids — the person waiting for you at arrivals.",
    media: [v("egypt/reel02"), i("egypt/ad-04")],
  },
  {
    slug: "hajj-umrah",
    variant: "tall",
    flip: true,
    rtl: "رحلتك… ورعايتنا",
    line: "Respect over urgency, facts before prices — from a pilot to dated departures, set properly right to left.",
    media: [i("umrah/c06a-feed"), i("umrah/c02b-feed")],
  },
  {
    slug: "ai-products",
    variant: "screens",
    line: "WhatsApp assistants for restaurants, brokers, sales teams and tour operators — live demos, not slides.",
    media: [
      { src: shot("restaurants-demo-d"), ratio: "16 / 10", label: "Restaurant Autopilot — demo" },
      { src: shot("realtors-demo-d"), ratio: "16 / 10", label: "Realtor Autopilot — demo" },
      { src: shot("te-quote-d"), ratio: "16 / 10", label: "Treasure Egypt Instant Quote" },
    ],
  },
  {
    slug: "meta-advertising",
    variant: "tall",
    line: "Structure first: where the doubt is, what the next step is, how we’ll know.",
    media: [v("av/pack-11"), i("mk/novera-c-brand-scale")],
  },
  {
    slug: "ai-production",
    variant: "seq",
    line: "Keyframes, motion, edit, score — AI as a crew that takes direction.",
    media: [i("te/key4-k0"), i("te/key4-k1"), i("te/key4-k2"), i("te/key4-k3"), i("te/key4-k4"), v("te/fourworlds-45")],
  },
  {
    slug: "nhaus",
    variant: "bleed",
    line: "Solid timber and real installs, filmed and presented like architecture.",
    media: [v("nh/pergola-render")],
  },
  {
    slug: "web",
    variant: "screens",
    line: "Twelve builds — a cruise-excursion CMS, a Cairo transit planner, sites in five languages, a CRM, an ops system.",
    media: [
      { src: shot("csa-d"), ratio: "16 / 10", label: "cruiseshiparrivals.com" },
      { src: shot("le-pipeline"), ratio: "16 / 10", label: "Egypt Lead Engine — pipeline" },
      { src: shot("dahabiyat-d"), ratio: "16 / 10", label: "dahabiyat.com" },
    ],
  },
];

export default function Home() {
  return (
    <>
      <div id="top" />
      <Hero lines={site.name.toUpperCase().split(" ")} count={mainProjects.length} />

      <section className="manifesto">
        <p className="manifesto-k mono muted" data-rv>
          (Practice)
          <br />
          {site.base}
        </p>
        <p className="manifesto-t" data-rv>
          I make travel, hospitality and craft brands{" "}
          <span className="serif">impossible to scroll past</span>
          <span className="chip"><video src="/m/egypt/reel07.mp4" autoPlay muted loop playsInline aria-hidden /></span> — then build the
          sites, CRMs and{" "}
          <span className="chip">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/m/web/le-pipeline.webp" alt="" />
          </span>{" "}
          automations that turn the attention into{" "}
          <span className="serif">booked&nbsp;trips.</span> Film, Arabic campaigns, Meta ads, AI production and code, under one roof.
        </p>
      </section>

      <section aria-labelledby="sel">
        <div className="shead">
          <Lines as="h2" className="display" lines={["Selected", <span key="w" className="serif">work</span>]} />
          <p data-rv>
            {mainProjects.length} bodies of work from 2024–26, newest first. Each is marked for what it really is — live, delivered, a pilot, staged or a concept.
          </p>
        </div>
        <h2 id="sel" className="mono" style={{ position: "absolute", left: -9999 }}>Selected work</h2>
        <div className="plates">
          {plates.map((s) => (
            <Plate key={s.slug} p={getProject(s.slug)!} spec={s} />
          ))}
        </div>
      </section>

      <Marquee items={site.disciplines} />

      <section id="index" style={{ paddingTop: "clamp(100px, 14vw, 200px)" }}>
        <div className="shead">
          <Lines as="h2" className="display" lines={["Index"]} />
          <p data-rv>Everything in one list, including the itinerary sub-projects.</p>
        </div>
        <IndexList items={projects} />
      </section>

      <section style={{ paddingTop: "clamp(100px, 14vw, 200px)" }}>
        <div className="shead">
          <Lines as="h2" className="display" lines={["How", <span key="w" className="serif">it’s made</span>]} />
          <p data-rv>The same four moves on every job, whether it ends as a Reel, a booth wall or a database.</p>
        </div>
        <div className="approach">
          {[
            ["01", "Find the doubt", "What stops this person saying yes? Safety, price, effort, faith, taste. The idea answers that, not the brief’s adjectives."],
            ["02", "Direct the look", "References, palette, type, rules about what must stay real — the client’s boat, logo and landmarks are never invented."],
            ["03", "Produce at speed", "Real footage first, AI where it earns its place, scripted edits so every format is one command away."],
            ["04", "Wire it to sales", "Landing pages, tracking, WhatsApp, CRM and follow-ups — so the creative has somewhere to send people."],
          ].map(([k, h, t], n) => (
            <div key={k} data-rv style={{ "--d": `${n * 0.08}s` } as React.CSSProperties}>
              <span className="mono accent">{k}</span>
              <h3>{h}</h3>
              <p>{t}</p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}
