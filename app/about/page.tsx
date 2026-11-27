import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Lines from "@/components/Lines";
import Marquee from "@/components/Marquee";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `${site.name} — creative direction, digital marketing and web development, based in ${site.base}.`,
};

const experience = [
  { b: "Marketing Team Leader — Treasure Egypt Tours & Travel", s: "2025 — present · Cairo. Campaign planning, Meta ad accounts, content and team coordination." },
  { b: "AI Automation Developer — Freelance", s: "2025 — present. Booking assistants, WhatsApp chatbots and lead-response tools for clinics, agencies and tour operators." },
  { b: "Marketing Specialist — RMA Studio", s: "2024 — 2026. Social and paid campaigns, content and creative production, performance tracking." },
];

const tools = [
  { b: "Creative", s: "Art direction, scripting, editing, captions & motion type, sound design, Arabic & RTL layout" },
  { b: "AI production", s: "Claude Code, Higgsfield (Kling, GPT Image, Nano Banana, Recraft), Gemini, ElevenLabs voices" },
  { b: "Marketing", s: "Meta Ads (Facebook & Instagram), funnels & lead capture, WhatsApp Business, SEO & multilingual content" },
  { b: "Web & data", s: "Next.js, React, TypeScript, Tailwind, Postgres / Supabase, SQLite, Prisma, Vercel, ffmpeg, Python" },
];

const education = [
  { b: "B.Sc. Business Information Systems — dual degree", s: "Arab Academy for Science, Technology & Maritime Transport (Egypt) and University of Northampton (UK), 2022 — 2026" },
  { b: "Languages", s: "Arabic (native) · English (professional)" },
];

export default function About() {
  return (
    <>
      <div id="top" />
      <section className="page-top">
        <p className="mono muted" data-rv>About — {site.base}</p>
        <Lines as="h1" className="display" lines={["One person,", <span key="s" className="serif">the whole chain.</span>]} />
      </section>
      <section className="about-grid">
        <p className="about-lead" data-rv>
          I’m {site.name}, a creative and developer in Cairo. Most of my work is for travel, hospitality, craft and faith-tourism brands:
          I write the idea, direct and produce the film or the campaign, and build the website, CRM and automations that catch what it brings in.
        </p>
        <p className="muted" style={{ gridColumn: "8 / 13", marginTop: 40 }} data-rv>
          AI is part of the production kit — keyframes, motion, voice — but never a substitute for a brief, a reference or an editor’s judgement.
          A real client’s boat, logo and customers are never generated.
        </p>
        <div className="cv">
          {[
            ["Experience", experience],
            ["Toolkit", tools],
            ["Education", education],
          ].map(([h, list]) => (
            <div key={h as string} data-rv>
              <h2 className="mono accent">{h as string}</h2>
              <ul>
                {(list as { b: string; s: string }[]).map((x) => (
                  <li key={x.b}>
                    <b>{x.b}</b>
                    <span>{x.s}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
      <div style={{ marginTop: "clamp(100px,12vw,180px)" }}>
        <Marquee items={site.disciplines} />
      </div>
      <Footer />
    </>
  );
}
