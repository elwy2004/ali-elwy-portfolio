import type { Block, Status } from "@/lib/types";
import { Film, ReelItem } from "./Film";
import MediaView from "./MediaView";
import TLink from "./TLink";

const Tag = ({ s }: { s?: Status }) => (s ? <span className="tag" data-s={s}>{s}</span> : null);

function Head({ title, caption, status }: { title?: string; caption?: string; status?: Status }) {
  if (!title && !caption) return null;
  return (
    <div className="b-head">
      {status && <Tag s={status} />}
      {title && <h2 className="display" data-rv>{title}</h2>}
      {caption && <p data-rv style={{ "--d": ".1s" } as React.CSSProperties}>{caption}</p>}
    </div>
  );
}

const isPortrait = (ratio: string) => {
  const [w, h] = ratio.split("/").map((x) => parseFloat(x));
  return h > w;
};

export default function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="blocks">
      {blocks.map((b, k) => (
        <section key={k}>{render(b)}</section>
      ))}
    </div>
  );
}

function render(b: Block) {
  switch (b.t) {
    case "lede":
      return (
        <div className="b-lede">
          <p data-rv>{b.text}</p>
          {b.aside && <p data-rv style={{ "--d": ".15s" } as React.CSSProperties}>{b.aside}</p>}
        </div>
      );

    case "brief":
      return (
        <div className="b-brief">
          {b.items.map((x, k) => (
            <div key={x.k} data-rv style={{ "--d": `${k * 0.07}s` } as React.CSSProperties}>
              <span className="mono accent">{x.k}</span>
              <p>{x.v}</p>
            </div>
          ))}
        </div>
      );

    case "film":
      return (
        <>
          <Head title={b.title} caption={b.caption} status={b.status} />
          <div className={`b-film ${isPortrait(b.media.ratio) ? "portrait" : ""}`} data-rv>
            <Film m={b.media} title={b.title} />
          </div>
        </>
      );

    case "reels":
      return (
        <>
          <Head title={b.title} caption={b.caption} />
          <div className="reels" data-n={b.items.length}>
            {b.items.map((m, k) => (
              <div key={m.src} data-rv style={{ "--d": `${k * 0.08}s` } as React.CSSProperties}>
                <ReelItem m={m} />
                {m.label && <p className="reel-cap mono">{m.label}</p>}
              </div>
            ))}
          </div>
        </>
      );

    case "gallery":
      return (
        <>
          <Head title={b.title} caption={b.caption} />
          <div className={`g g-${b.layout}`}>
            {b.items.map((m, k) => (
              <figure key={m.src} className="g-item" style={{ margin: 0 }} data-rv>
                <MediaView m={m} className="zoom" label={false} ratio={b.layout === "grid" ? "4 / 5" : undefined} />
                {m.label && <figcaption className="mono">{m.label}</figcaption>}
              </figure>
            ))}
          </div>
        </>
      );

    case "split":
      return (
        <div className={`b-split ${b.flip ? "flip" : ""}`}>
          <MediaView m={b.media} className="zoom" speed={0.06} />
          <div data-rv>
            <Tag s={b.status} />
            <h2>{b.title}</h2>
            <p>{b.text}</p>
          </div>
        </div>
      );

    case "statement":
      return (
        <div className="b-statement">
          <blockquote data-rv>{b.text}</blockquote>
          {b.by && <cite className="mono muted">— {b.by}</cite>}
        </div>
      );

    case "steps":
      return (
        <>
          <Head title={b.title} />
          <div className="steps" style={{ "--n": b.items.length } as React.CSSProperties}>
            {b.items.map((s, k) => (
              <div key={s.k} data-rv style={{ "--d": `${k * 0.08}s` } as React.CSSProperties}>
                <span className="mono accent">{s.k}</span>
                {s.status && <Tag s={s.status} />}
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                {s.media && <MediaView m={s.media} ratio="4 / 3" />}
              </div>
            ))}
          </div>
        </>
      );

    case "route":
      return (
        <>
          <Head title={b.title} caption={b.caption} />
          <ol className="route" style={{ listStyle: "none" }}>
            {b.stops.map((s, k) => (
              <li key={s.name} className="route-stop" data-rv style={{ "--d": `${k * 0.06}s` } as React.CSSProperties}>
                <span className="mono muted">{s.day}</span>
                <h3>{s.name}</h3>
                <p>{s.note}</p>
              </li>
            ))}
          </ol>
        </>
      );

    case "days":
      return (
        <>
          <Head title={b.title} />
          <div className="b-days">
            <ol>
              {b.days.map((d) => (
                <li key={d.day} data-rv>
                  <span className="mono accent">Day {d.day}</span>
                  <div>
                    <b>{d.title}</b>
                    <span>{d.text}</span>
                  </div>
                </li>
              ))}
            </ol>
            {b.media && (
              <div className="browser" data-rv>
                <div className="browser-bar"><i /><i /><i /><span>altavidatours.com</span></div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={b.media.src} alt="Tour page" loading="lazy" style={{ width: "100%" }} />
              </div>
            )}
          </div>
        </>
      );

    case "table":
      return (
        <>
          <Head title={b.title} caption={b.caption} />
          <div className="b-table" data-rv>
            <table>
              <thead>
                <tr>{b.head.map((h) => <th key={h}>{h}</th>)}</tr>
              </thead>
              <tbody>
                {b.rows.map((r, k) => (
                  <tr key={k}>
                    {r.map((c, j) => (
                      <td key={j} dir={/[؀-ۿ]/.test(c) ? "rtl" : undefined} style={/[؀-ۿ]/.test(c) ? { fontFamily: "var(--f-tajawal)", textAlign: "left" } : undefined}>
                        {c}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      );

    case "rtl":
      return (
        <>
          <Head title={b.title} />
          <div className="b-rtl">
            {b.lines.map((l) => (
              <div className="rtl-line" key={l.ar} data-rv>
                <p dir="rtl" lang="ar">{l.ar}</p>
                <p className="mono">{l.en}</p>
              </div>
            ))}
          </div>
        </>
      );

    case "palette":
      return (
        <>
          <Head title={b.title} />
          <div className="b-palette">
            <div className="swatches" style={{ "--n": b.colors.length } as React.CSSProperties}>
              {b.colors.map((c, k) => (
                <div
                  key={c.hex}
                  className="swatch"
                  data-rv
                  style={{ background: c.hex, color: lum(c.hex) > 0.55 ? "#111" : "#f5efe4", "--d": `${k * 0.06}s` } as React.CSSProperties}
                >
                  <b>{c.name}</b>
                  <span className="mono">{c.hex}</span>
                  <span style={{ fontSize: ".8rem", opacity: 0.75 }}>{c.use}</span>
                </div>
              ))}
            </div>
            {b.type && (
              <div className="specimens">
                {b.type.map((t) => (
                  <div className="specimen" key={t.name} data-rv>
                    <p className="mono muted">{t.name}</p>
                    <p dir={t.rtl ? "rtl" : undefined} style={{ fontFamily: t.family, fontWeight: t.rtl ? 700 : 400, fontStyle: t.rtl ? "normal" : "italic" }}>
                      {t.sample}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      );

    case "keyframes":
      return (
        <>
          <Head title={b.title} caption={b.caption} />
          <div className="b-keys">
            <div className={`keys ${b.result ? "" : "solo"}`}>
              {b.items.map((m, k) => (
                <figure key={m.src} data-rv style={{ "--d": `${k * 0.05}s` } as React.CSSProperties}>
                  <span className="mono">K{String(k + 1).padStart(2, "0")}</span>
                  <MediaView m={m} ratio="4 / 5" className="zoom" />
                </figure>
              ))}
            </div>
            {b.result && (
              <div className="keys-result" data-rv>
                <ReelItem m={b.result} />
                <p className="reel-cap mono">Result</p>
              </div>
            )}
          </div>
        </>
      );

    case "note":
      return (
        <div className="b-note" data-rv>
          <span className="mono accent">Note</span>
          <p>{b.text}</p>
        </div>
      );

    case "links":
      return (
        <div className="b-links">
          {b.items.map((l) =>
            l.href.startsWith("/") ? (
              <TLink key={l.href} href={l.href} data-cursor="Open">
                <span>{l.label}</span>
                <span className="mono">{l.note ?? "→"}</span>
              </TLink>
            ) : (
              <a key={l.href} href={l.href} target="_blank" rel="noreferrer" data-cursor="Visit">
                <span>{l.label} ↗</span>
                <span className="mono">{l.note}</span>
              </a>
            ),
          )}
        </div>
      );

    case "sites":
      return (
        <div className="sites">
          {b.items.map((s, k) => (
            <article className="site" key={s.name}>
              <div className="site-info" data-rv>
                <span className="mono muted">{String(k + 1).padStart(2, "0")} / {String(b.items.length).padStart(2, "0")}</span>
                <h3 className="display">{s.name}</h3>
                <span className="tag" data-s={s.status}>{s.status}</span>
                <p style={{ marginTop: 18 }}>{s.summary}</p>
                <p className="mono muted" style={{ marginTop: 10 }}>{s.stack}</p>
                <ul>
                  {s.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
                {s.url && (
                  <a className="btn" href={s.url} target="_blank" rel="noreferrer" data-magnetic>
                    Visit live site ↗
                  </a>
                )}
              </div>
              <div className="site-screens" data-rv>
                <Browser url={s.url ?? "localhost:3140"} desktop={s.desktop} full={s.full} />
                {s.mobile && (
                  <div className="phone-shot">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={s.mobile} alt={`${s.name} on mobile`} loading="lazy" />
                  </div>
                )}
                {s.extra && (
                  <div className="site-extra" style={{ "--n": s.extra.length > 3 ? 3 : s.extra.length } as React.CSSProperties}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    {s.extra.map((e) => <img key={e} src={e} alt="" loading="lazy" />)}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      );
  }
}

function Browser({ url, desktop, full }: { url: string; desktop: string; full?: string }) {
  return (
    <div className="browser" data-cursor={full ? "Hover" : undefined}>
      <div className="browser-bar">
        <i />
        <i />
        <i />
        <span>{url.replace(/^https?:\/\//, "")}</span>
      </div>
      <div className={`browser-view ${full ? "scrolls" : ""}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={full ?? desktop} alt={`Screenshot of ${url}`} loading="lazy" />
      </div>
    </div>
  );
}

function lum(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) / 255, g = ((n >> 8) & 255) / 255, b = (n & 255) / 255;
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
