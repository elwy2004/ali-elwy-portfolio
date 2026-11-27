import { site, waLink } from "@/lib/site";
import Lines from "./Lines";

export default function Footer() {
  return (
    <footer id="contact">
      <section className="contact">
        <p className="mono muted" data-rv>Contact — {site.base}</p>
        <a href={waLink()} target="_blank" rel="noreferrer" data-cursor="Say hi" style={{ display: "block", marginTop: 24 }}>
          <Lines
            as="div"
            className="contact-big display"
            lines={["Have a place,", "a product, a launch?", <span key="s" className="serif">Let’s make it stop thumbs.</span>]}
          />
        </a>
        <div className="contact-row">
          <a className="btn btn-solid" href={waLink()} target="_blank" rel="noreferrer" data-magnetic>
            WhatsApp {site.whatsappDisplay}
          </a>
          {site.email && (
            <a className="btn" href={`mailto:${site.email}`} data-magnetic>
              {site.email}
            </a>
          )}
          {site.links
            .filter((l) => l.label !== "WhatsApp")
            .map((l) => (
              <a key={l.href} className="btn" href={l.href} target="_blank" rel="noreferrer" data-magnetic>
                {l.label} ↗
              </a>
            ))}
        </div>
      </section>
      <div className="foot mono">
        <span>© {new Date().getFullYear()} {site.name}</span>
        <span className="muted">{site.coords}</span>
        <span className="muted">Built by hand — Next.js, ffmpeg, a lot of footage</span>
        <a href="#top" style={{ justifySelf: "end" }}>Back to top ↑</a>
      </div>
    </footer>
  );
}
