import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Lines from "@/components/Lines";
import WorkGrid from "@/components/WorkGrid";
import { categories, projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Work",
  description: "Campaigns, films, Arabic advertising, Meta strategy, AI-assisted production, craft and web — all projects.",
};

export default function Work() {
  return (
    <>
      <div id="top" />
      <section className="page-top">
        <p className="mono muted" data-rv>Archive · {projects.length} entries</p>
        <Lines as="h1" className="display" lines={["All the", <span key="w" className="serif">work</span>]} />
      </section>
      <WorkGrid items={projects} categories={categories} />
      <Footer />
    </>
  );
}
