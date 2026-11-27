import { isVideo } from "@/lib/media";
import type { Media } from "@/lib/types";
import LazyVideo from "./LazyVideo";

/** Renders a still or a lazy loop inside a ratio box. */
export default function MediaView({
  m,
  className = "",
  ratio,
  fill = false,
  eager = false,
  speed,
  cursor,
  label = true,
}: {
  m: Media;
  className?: string;
  ratio?: string;
  fill?: boolean;
  eager?: boolean;
  speed?: number;
  cursor?: string;
  label?: boolean;
}) {
  const style = fill ? undefined : { aspectRatio: ratio ?? m.ratio };
  const inner = isVideo(m) ? (
    <LazyVideo src={m.src} poster={m.poster} eager={eager} />
  ) : (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={m.src} alt={m.alt ?? m.label ?? ""} loading={eager ? "eager" : "lazy"} decoding="async" />
  );
  return (
    <div className={`media ${className}`} style={style} data-cursor={cursor}>
      {speed ? (
        <div data-speed={speed} style={{ position: "absolute", inset: "-12% 0", height: "124%" }}>
          {inner}
        </div>
      ) : (
        inner
      )}
      {label && m.label && <span className="media-label mono">{m.label}</span>}
    </div>
  );
}
