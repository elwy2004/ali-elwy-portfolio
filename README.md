# Ali Elwy — Portfolio

Dark-editorial portfolio for creative direction, campaigns, film, Arabic advertising, AI-assisted production, craft and web work.
Next.js 16 (App Router, all routes static) · plain CSS · Lenis smooth scroll · no image CDN needed.

```bash
npm run dev      # http://localhost:3160
npm run build    # production build (stop the dev server first)
```

## Where things live

| What | File |
|---|---|
| Name, studio name, contact, disciplines | `lib/site.ts` |
| Every project, its blocks, captions and status | `lib/projects.ts` |
| Home page order and plate layouts | `app/page.tsx` (`plates`, `reels`) |
| Design tokens, all layout | `app/globals.css` |
| Case-study block renderer | `components/Blocks.tsx` |

**Rename the practice:** set `site.studio` in `lib/site.ts` (e.g. `"Studio Name"`). The header then shows the studio name, with your name beside it.
**Add a public email:** set `site.email`. It's empty on purpose.

## Statuses

Every project and step is tagged honestly: `Live`, `Delivered`, `Pilot`, `Staged` (built but not launched), `Concept` (written or tested, not delivered) or `Local build`.
No performance numbers are quoted anywhere, because no campaign has run long enough to measure. Add real results to the project's blocks only when you have them.

## Media pipeline

All media in `public/m/` is generated from the original project files on this Mac:

```bash
python3 scripts/media.py      # encode anything missing (web H.264 + webp posters/stills)
python3 scripts/manifest.py   # refresh lib/media.json (aspect ratios used by the layout)
```

To add an asset: add a line to `scripts/media.py`, run both scripts, then reference it in `lib/projects.ts` with `v("group/name")` for video or `i("group/name")` for an image.
Delete a file in `public/m` to rebuild it. Screenshots in `public/m/web/` were captured from the live sites; the Egypt Lead Engine and Nile Ops screens come from local copies running on demo data.

## Deploy

```bash
npx vercel@latest deploy --prod --yes
```

Then update `site.url` in `lib/site.ts` to the final domain (used for the sitemap, canonical URLs and OG tags).
`public/m` is about 250 MB, mostly film. If a host limit gets in the way, the first things to drop are the Spanish film (`av/classical-es-169`) and the 4:5 duplicates of the films.
