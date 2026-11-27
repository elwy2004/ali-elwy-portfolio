import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Blocks from "@/components/Blocks";
import Footer from "@/components/Footer";
import Lines from "@/components/Lines";
import MediaView from "@/components/MediaView";
import TLink from "@/components/TLink";
import { getProject, nextProject, projects } from "@/lib/projects";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  const img = p.cover.poster ?? p.cover.src;
  return {
    title: p.title,
    description: p.tagline,
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: { title: `${p.title} — ${site.name}`, description: p.tagline, images: [{ url: img }] },
  };
}

/** Split a title into display lines at its dash, so long titles break where the meaning breaks. */
function titleLines(t: string) {
  const [a, b] = t.split(" — ");
  return b ? [a, <span key="b" className="serif" style={{ fontSize: ".62em", display: "block", marginTop: ".12em" }}>{b}</span>] : [a];
}

export default async function Case({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const next = nextProject(p.slug);
  const parent = p.parent ? getProject(p.parent) : undefined;
  const hasArabic = /[؀-ۿ]/.test(p.title);

  return (
    <article className="case" style={{ "--p-accent": p.accent, "--p-tint": p.tint } as React.CSSProperties}>
      <div id="top" />
      <header className="case-hero">
        <div className="case-hero-media">
          <MediaView m={p.cover} fill eager speed={0.18} label={false} />
        </div>
        <div className="case-hero-text">
          <div className="case-crumb mono">
            <TLink href="/work" className="muted">Work</TLink>
            {parent && (
              <TLink href={`/work/${parent.slug}`} className="muted" color={parent.accent} label={parent.short}>
                / {parent.short}
              </TLink>
            )}
            <span className="accent">/ {p.no}</span>
            <span className="tag" data-s={p.status}>{p.status}</span>
          </div>
          {hasArabic ? (
            <>
              <Lines as="h1" className="case-title display" lines={[p.title.split(" — ")[0]]} />
              <p className="case-title rtl" dir="rtl" lang="ar" style={{ fontSize: "clamp(2.4rem, 7vw, 7rem)", marginTop: 6 }}>
                {p.title.split(" — ")[1]}
              </p>
            </>
          ) : (
            <Lines as="h1" className="case-title display" lines={titleLines(p.title)} />
          )}
          <p className="case-tagline" data-rv>{p.tagline}</p>
        </div>
        <dl className="case-facts mono">
          <div>
            <dt className="muted">Client</dt>
            <dd>{p.client}</dd>
          </div>
          <div>
            <dt className="muted">Year</dt>
            <dd>{p.year}</dd>
          </div>
          <div>
            <dt className="muted">Discipline</dt>
            <dd>{p.disciplines.join(", ")}</dd>
          </div>
          <div>
            <dt className="muted">{p.url ? "Link" : "Category"}</dt>
            <dd>
              {p.url ? (
                <a href={p.url} target="_blank" rel="noreferrer" className="accent">
                  {p.url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")} ↗
                </a>
              ) : (
                p.category
              )}
            </dd>
          </div>
        </dl>
      </header>

      <Blocks blocks={p.blocks} />

      <TLink
        href={`/work/${next.slug}`}
        color={next.accent}
        label={next.short}
        className="next"
        data-cursor="Next"
        style={{ "--next-accent": next.accent } as React.CSSProperties}
      >
        <span className="mono muted">Next project — {next.no}</span>
        <div className="next-title display">{next.short}</div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="next-img" src={next.thumb} alt="" loading="lazy" />
      </TLink>

      <Footer />
    </article>
  );
}
