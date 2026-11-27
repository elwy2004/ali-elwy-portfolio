import type { Media, Project } from "@/lib/types";
import { ReelItem } from "./Film";
import MediaView from "./MediaView";
import TLink from "./TLink";

export type PlateSpec = {
  slug: string;
  variant: "wide" | "tall" | "bleed" | "trip" | "seq" | "screens";
  flip?: boolean;
  media: Media[];
  line: string;
  rtl?: string;
};

function Meta({ p }: { p: Project }) {
  return (
    <dl className="plate-meta mono">
      <div>
        <dt>Client</dt>
        <dd>{p.client}</dd>
      </div>
      <div>
        <dt>Year</dt>
        <dd>{p.year}</dd>
      </div>
      <div>
        <dt>Status</dt>
        <dd>
          <span className="tag" data-s={p.status}>{p.status}</span>
        </dd>
      </div>
    </dl>
  );
}

function Title({ p, rtl }: { p: Project; rtl?: string }) {
  return (
    <>
      <p className="mono accent" style={{ marginBottom: 14 }}>
        {p.latest && <span className="tag" data-s="New" style={{ marginRight: 10 }}>New</span>}
        {p.category} — {p.disciplines.slice(0, 3).join(" · ")}
      </p>
      <h3 className="plate-title display" data-rv>
        <TLink href={`/work/${p.slug}`} color={p.accent} label={p.short}>
          {p.short}
        </TLink>
      </h3>
      {rtl && (
        <p dir="rtl" lang="ar" style={{ fontFamily: "var(--f-amiri)", fontWeight: 700, fontSize: "clamp(1.8rem,3.4vw,3.2rem)", marginTop: 8, lineHeight: 1.3 }}>
          {rtl}
        </p>
      )}
    </>
  );
}

function Cta({ p }: { p: Project }) {
  return (
    <TLink href={`/work/${p.slug}`} color={p.accent} label={p.short} className="plate-cta mono" data-magnetic>
      <span className="arrow" aria-hidden>→</span>
      Open case
    </TLink>
  );
}

export default function Plate({ p, spec }: { p: Project; spec: PlateSpec }) {
  const style = { "--accent": p.accent } as React.CSSProperties;
  const link = (m: Media, cls = "", extra: Partial<Parameters<typeof MediaView>[0]> = {}) => (
    <TLink href={`/work/${p.slug}`} color={p.accent} label={p.short} className={cls} data-cursor="View" tabIndex={-1} aria-hidden>
      <MediaView m={m} className="zoom" label={false} {...extra} />
    </TLink>
  );

  switch (spec.variant) {
    case "wide":
      return (
        <article className="plate v-wide" style={style}>
          <div className="plate-no" aria-hidden>{p.no}</div>
          <div className="plate-media" data-rv>{link(spec.media[0], "", { ratio: "16 / 9", speed: 0.08 })}</div>
          <div className="plate-text">
            <div>
              <Title p={p} rtl={spec.rtl} />
              <Meta p={p} />
            </div>
            <div>
              <p className="plate-line" data-rv>{spec.line}</p>
              <Cta p={p} />
            </div>
          </div>
        </article>
      );

    case "tall":
      return (
        <article className={`plate v-tall ${spec.flip ? "flip" : ""}`} style={style}>
          <div className="plate-text">
            <Title p={p} rtl={spec.rtl} />
            <p className="plate-line" style={{ marginTop: 22 }} data-rv>{spec.line}</p>
            <Meta p={p} />
            <Cta p={p} />
          </div>
          <div className="plate-media" data-rv>{link(spec.media[0], "", { ratio: "4 / 5", speed: 0.06 })}</div>
          {spec.media[1] && (
            <div className="plate-media-2" data-rv style={{ "--d": ".15s" } as React.CSSProperties}>
              {link(spec.media[1], "", { ratio: "4 / 5" })}
            </div>
          )}
          <div className="plate-no" aria-hidden>{p.no}</div>
        </article>
      );

    case "bleed":
      return (
        <article className="plate v-bleed" style={style}>
          <div className="plate-media">{link(spec.media[0], "", { fill: true, speed: 0.12 })}</div>
          <div className="plate-no" aria-hidden>{p.no}</div>
          <div className="plate-over">
            <div className="plate-title display">
              <p className="mono" style={{ marginBottom: 14, color: "var(--accent)" }}>
                {p.latest && <span className="tag" data-s="New" style={{ marginRight: 10 }}>New</span>}
                {p.category} — {p.disciplines.slice(0, 3).join(" · ")}
              </p>
              <TLink href={`/work/${p.slug}`} color={p.accent} label={p.short}>{p.short}</TLink>
            </div>
            <div className="plate-side">
              <p className="plate-line">{spec.line}</p>
              <Meta p={p} />
              <Cta p={p} />
            </div>
          </div>
        </article>
      );

    case "trip":
      return (
        <article className="plate v-trip" style={style}>
          <div className="plate-text">
            <div className="plate-no" aria-hidden>{p.no}</div>
            <div style={{ marginTop: 30 }}>
              <Title p={p} />
            </div>
            <p className="plate-line" style={{ marginTop: 22 }} data-rv>{spec.line}</p>
            <Meta p={p} />
            <Cta p={p} />
          </div>
          <div className="plate-reels">
            {spec.media.map((m, k) => (
              <div key={m.src} data-rv style={{ "--d": `${k * 0.1}s` } as React.CSSProperties}>
                <ReelItem m={m} />
                {m.label && <p className="reel-cap mono">{m.label}</p>}
              </div>
            ))}
          </div>
        </article>
      );

    case "seq":
      return (
        <article className="plate v-seq" style={style}>
          <div className="plate-text">
            <Title p={p} />
            <p className="plate-line" style={{ marginTop: 22 }} data-rv>{spec.line}</p>
            <Meta p={p} />
            <Cta p={p} />
          </div>
          <div className="plate-no" aria-hidden>{p.no}</div>
          <div className="seq">
            {spec.media.map((m, k) => (
              <div key={m.src} data-rv style={{ "--d": `${k * 0.07}s` } as React.CSSProperties}>
                <p className="mono muted" style={{ marginBottom: 8 }}>{k < spec.media.length - 1 ? `K0${k + 1}` : "→ Film"}</p>
                {link(m, "", { ratio: k < spec.media.length - 1 ? "3 / 4" : "4 / 5" })}
              </div>
            ))}
          </div>
        </article>
      );

    case "screens":
      return (
        <article className="plate v-screens" style={style}>
          <div className="plate-text">
            <div className="plate-no" aria-hidden>{p.no}</div>
            <div style={{ marginTop: 30 }}>
              <Title p={p} />
            </div>
            <p className="plate-line" style={{ marginTop: 22 }} data-rv>{spec.line}</p>
            <Meta p={p} />
            <Cta p={p} />
          </div>
          <TLink href={`/work/${p.slug}`} color={p.accent} label={p.short} className="screens" data-cursor="View" tabIndex={-1} aria-hidden>
            {spec.media.map((m, k) => (
              <div
                key={m.src}
                className="browser"
                data-rv
                style={{
                  position: "absolute",
                  width: k === 0 ? "78%" : "62%",
                  left: k === 0 ? "0" : k === 1 ? "38%" : "16%",
                  top: k === 0 ? "0" : k === 1 ? "30%" : "58%",
                  zIndex: k + 1,
                  "--d": `${k * 0.12}s`,
                } as React.CSSProperties}
              >
                <div className="browser-bar"><i /><i /><i /><span>{m.label}</span></div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={m.src} alt="" loading="lazy" style={{ width: "100%" }} />
              </div>
            ))}
          </TLink>
        </article>
      );
  }
}
