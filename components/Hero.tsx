import Lines from "./Lines";
import TLink from "./TLink";

/** Opening screen: the name, set large and solid, with the practice line beside it. */
export default function Hero({ lines, count }: { lines: string[]; count: number }) {
  return (
    <section className="hero" aria-label="Introduction">
      <Lines as="h1" className="hero-name display" lines={lines} />

      <div className="hero-ui">
        <p className="hero-side serif" data-rv>
          Creative direction, campaigns &amp; the systems that make them sell.
        </p>
        <div className="hero-foot">
          <p className="mono muted">
            Cairo, Egypt — working worldwide
            <br />
            Travel · Hospitality · Craft · Faith tourism
          </p>
          <div className="scroll-cue mono muted" aria-hidden>
            Scroll
            <i />
          </div>
          <TLink href="/work" className="hero-now mono" data-cursor="Open">
            <span className="muted">Selected work 2024 — 2026</span>
            <b>{String(count).padStart(2, "0")} projects →</b>
          </TLink>
        </div>
      </div>
    </section>
  );
}
