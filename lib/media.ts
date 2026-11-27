import dims from "./media.json";
import type { Media } from "./types";

const D = dims as Record<string, number[]>;
const PNG = new Set(["te/logo", "nh/logo"]);

export const ratioOf = (p: string) => {
  const d = D[p];
  if (!d) throw new Error(`media not found: ${p}`);
  return `${d[0]} / ${d[1]}`;
};

/** Video (mp4 + webp poster built by scripts/media.py). */
export const v = (p: string, o: Partial<Media> = {}): Media => ({
  src: `/m/${p}.mp4`,
  poster: `/m/${p}.webp`,
  ratio: ratioOf(p),
  ...o,
});

/** Still image. */
export const i = (p: string, o: Partial<Media> = {}): Media => ({
  src: `/m/${p}.${PNG.has(p) ? "png" : "webp"}`,
  ratio: ratioOf(p),
  ...o,
});

/** Screenshot from public/m/web. */
export const shot = (p: string) => `/m/web/${p}.webp`;

export const isVideo = (m: Media) => m.src.endsWith(".mp4");
