#!/usr/bin/env python3
"""Build web-ready media for the portfolio from the original project files.

    python3 scripts/media.py          # build everything that's missing
    python3 scripts/media.py --force  # rebuild all

Images  -> public/m/<group>/<name>.webp  (long side <= 1800, q80)
Videos  -> public/m/<group>/<name>.mp4   (H.264, long side <= 1280, faststart)
           + <name>.webp poster.
Loops are muted; "film" entries keep an AAC track.
Sources never change; delete a file in public/m to rebuild it.
"""
import os, sys, subprocess, glob, json
from concurrent.futures import ThreadPoolExecutor
from PIL import Image

H = os.path.expanduser("~")
D = f"{H}/Desktop"
DL = f"{H}/Downloads"
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = f"{ROOT}/public/m"
FORCE = "--force" in sys.argv

IMG, LOOP, FILM = "img", "loop", "film"
M = []  # (group, name, kind, src, opts)


def add(group, name, kind, src, **o):
    M.append((group, name, kind, src, o))


def imgs(group, pattern, prefix="", limit=None, rename=None):
    for i, f in enumerate(sorted(glob.glob(pattern))[:limit]):
        n = rename(f, i) if rename else prefix + os.path.splitext(os.path.basename(f))[0].lower().replace(" ", "-")
        add(group, n, IMG, f)


# ── 01 Treasure Egypt ────────────────────────────────────────────
for k, d in [("threedest", "TE-ThreeDest/out/TreasureEgypt_3Destinations"),
             ("fourworlds", "TE-FourWorlds/out/TreasureEgypt_FourWorlds"),
             ("onejourney", "TE-OneJourney/out/TreasureEgypt_OneJourney")]:
    add("te", f"{k}-45", FILM, f"{D}/{d}_4x5.mp4")
    add("te", f"{k}-916", FILM, f"{D}/{d}_9x16.mp4")
    add("te", f"{k}-11", LOOP, f"{D}/{d}_1x1.mp4", t=6)
    add("te", f"{k}-cover", IMG, glob.glob(f"{D}/{d}_cover_4x5.jpg")[0] if glob.glob(f"{D}/{d}_cover_4x5.jpg") else f"{D}/{os.path.dirname(d)}/{os.path.basename(d)}_cover_4x5.jpg")
add("te", "promo-169", FILM, f"{DL}/treasure-egypt-promo UPDATED.mp4", poster=41.4)
add("te", "reel-branded", LOOP, f"{D}/TE_reel_branded.mp4", t=12)
add("te", "logo", IMG, f"{D}/treasure-logo.png", png=True)
tidy = lambda f, i: os.path.basename(f)[3:-4].replace("_feed_", "-").replace("feed_", "egypt-").replace("story_", "story-")
imgs("te", f"{D}/Treasure-Egypt-Creatives-2026-09-27/egypt/*.jpg", rename=tidy)
imgs("te", f"{D}/Treasure-Egypt-Creatives-2026-09-27/story/*.jpg", rename=tidy)
for s in ["dubai", "jordan", "turkey", "combo"]:
    imgs("te", f"{D}/Treasure-Egypt-Creatives-2026-09-27/{s}/{s}_feed/*.jpg", rename=tidy)
imgs("te", f"{D}/TE-ThreeDest/keys/*.png", "key3-")
imgs("te", f"{D}/TE-FourWorlds/keys/*.png", "key4-")
add("te", "booth-preview", IMG, f"{D}/Treasure-Egypt-Booth-Panels/_All-Panels-Preview.png")
imgs("te", f"{DL}/Treasure_Egypt_Print_Ready_Panels/[ABC]_*.jpg", "", rename=lambda f, i: "print-" + "abc"[i])
imgs("te", f"{D}/turnkey3-panels/*.jpg", "", rename=lambda f, i: "turnkey-" + "abc"[i])
imgs("te", f"{D}/treasure-egypt-panels/panel_[ABC]_*_logo.png", "", rename=lambda f, i: "panel-" + "abc"[i])

# ── 02 Egypt tourism ─────────────────────────────────────────────
for n in ["01_pyramids-pov", "02_guide-safety", "04_dahabiya-honeymoon", "07_couple-sphinx", "16_airport-welcome"]:
    add("egypt", "reel" + n.split("_")[0], LOOP, f"{D}/TE_reel{n}.mp4")
imgs("egypt", f"{D}/TE_ad*.png", "", rename=lambda f, i: "ad-" + os.path.basename(f)[5:7])
imgs("egypt", f"{D}/hf_20260907_*.png", "", rename=lambda f, i: "poster-" + str(i + 1))
add("egypt", "gem-1", IMG, f"{D}/PHOTO-2026-09-14-12-40-09.jpg")
add("egypt", "gem-2", IMG, f"{D}/PHOTO-2026-09-14-12-40-10.jpg")
add("egypt", "gem-3", IMG, f"{D}/PHOTO-2026-09-14-12-40-10 2.jpg")
add("egypt", "luxor-night", IMG, f"{D}/PHOTO-2026-09-14-12-40-09 2.jpg")
add("egypt", "cairo-street", IMG, f"{D}/egypt-cities.jpg")
add("egypt", "petra", IMG, f"{D}/d9b26141c2f2c11699ab5f1cf06b05a8.jpg")
add("egypt", "egypt-ig", IMG, f"{D}/TreasureEgypt-EGYPT-instagram-1080x1350.png")
add("egypt", "egypt-logo-ad", IMG, f"{D}/إعلان مصر مع الشعار.png")
add("egypt", "discover-ad", IMG, f"{DL}/Egypt travel advertisement.png")
imgs("egypt", f"{H}/marketing-plans/treasure-egypt/outputs/2026-09-09/finished/*.png", "eu-")

# ── 03 Dahabiyat ─────────────────────────────────────────────────
F = f"{D}/Dahabiyat-Film/out/Dahabiyat_TheNileAtItsOwnPace"
add("dhb", "film-169", FILM, f"{F}_16x9.mp4", w=1600, poster=39.9)
add("dhb", "film-916", FILM, f"{F}_9x16.mp4", poster=49.9)
add("dhb", "film-45", FILM, f"{F}_4x5.mp4", poster=39.9)
add("dhb", "film-loop", LOOP, f"{F}_16x9.mp4", ss=37, t=14, w=1600)
add("dhb", "cleopatra-promo", FILM, f"{DL}/cleopatra-promo.mp4", poster=8.6)
for c in ["aerial-shot1-bow-pushin", "aerial-shot2-broadside-glide", "aerial-shot3-sundeck-cranedown",
          "aerial-shot4-orbit", "shot1-sunset-pushin", "shot3-lattice-cranedown"]:
    add("dhb", c, LOOP, f"{D}/azhar-clips/{c}.mp4")
imgs("dhb", f"{D}/Dahabiyat-Film/keys/*.png", "key-")
for n in ["hero-sail-dusk-hd", "hero-twilight-lit-hd", "car-aerial-sail", "car-aerial-sundeck", "car-deck-sunset",
          "car-dining", "car-cabin-double", "gastro-table", "gastro-plate", "exterior-golden-hd", "sailing-day-hd",
          "canopy-sunset-hd", "loungers-sunset", "deck-detail", "sail-deck-sunset", "salon"]:
    add("dhb", "az-" + n.replace("-hd", ""), IMG, f"{D}/azhar-website/public/media/{n}.jpg")
for n in ["fleet-queen-sunset", "fleet-royal", "fleet-princess", "dahabiya-sunset", "experiences-sunset"]:
    add("dhb", "cl-" + n, IMG, f"{D}/cleopatra-dahabiyat/public/media/{n}.jpg")

# ── 04 Alta Vida ─────────────────────────────────────────────────
add("av", "classical-169", FILM, f"{D}/AltaVida_ClassicalEgypt_16x9_v2.mp4", w=1600, poster=37.5)
add("av", "classical-es-169", FILM, f"{D}/AltaVida_ClassicalEgypt_ES_16x9.mp4", poster=25)
add("av", "classical-loop", LOOP, f"{D}/AltaVida_ClassicalEgypt_16x9_v2.mp4", ss=12, t=13, w=1600)
add("av", "classic-loop", LOOP, f"{DL}/alta-vida-egypt-classic-9x16.mp4", ss=25, t=11)
add("av", "classic-916", FILM, f"{DL}/alta-vida-egypt-classic-9x16.mp4", poster=10)
add("av", "mystery-916", FILM, f"{DL}/AltaVida_Egypt_Reel_v3_EgyptianMystery.mp4", poster=4.2)
for n in ["7-days", "giza", "nile", "temples"]:
    add("av", f"reel-{n}", FILM, f"{D}/alta-vida-reel-{n}-4x5.mp4")
add("av", "pack-45", FILM, f"{D}/altavida-ads-pack-oct26/03-feed-4x5-15s.mp4")
add("av", "pack-916", FILM, f"{D}/altavida-ads-pack-oct26/04-reels-9x16-30s.mp4")
add("av", "pack-11", LOOP, f"{D}/altavida-ads-pack-oct26/02-feed-1x1-15s.mp4")
add("av", "pack-poster", IMG, f"{D}/altavida-ads-pack-oct26/06-poster-1200x630.jpg")
add("av", "logo", IMG, f"{D}/altavida-tours/public/images/logo.jpg")
imgs("av", f"{D}/AltaVida-Creatives-2026-09-27/feed/*.jpg", "", rename=lambda f, i: "feed-" + os.path.basename(f)[8:-4])
imgs("av", f"{D}/AltaVida-Creatives-2026-09-27/story/*.jpg", "", rename=lambda f, i: "story-" + os.path.basename(f)[9:-4])

# ── 05 Hajj & Umrah ──────────────────────────────────────────────
U = f"{D}/Umrah-Creatives-2026-09-29"
imgs("umrah", f"{U}/book/img/TE-Umrah_*.jpg", "", rename=lambda f, i: os.path.basename(f).split("_")[1].lower() + "-" + os.path.basename(f).split("_")[2])
imgs("umrah", f"{U}/src/*.png", "plate-")
for c in ["01-makkah", "02-umrah", "03-family", "04-madinah", "05-complete-journey"]:
    for fm, suf in [("1x1_1080x1080", "11"), ("4x5_1080x1350", "45"), ("9x16_1080x1920", "916")]:
        add("umrah", f"tel-{c[:2]}-{suf}", IMG, f"{D}/hajj-umrah-campaign-tel/{c}/{c[:2]}_{fm}.png")

# ── 08 N HAUS ────────────────────────────────────────────────────
add("nh", "pergola-film", FILM, f"{DL}/pergola-progression-60s.mp4", poster=20.6)
add("nh", "pergola-loop", LOOP, f"{DL}/pergola-progression-60s.mp4", ss=1, t=14)
add("nh", "pergola-render", LOOP, f"{DL}/hf_20260630_171141_465a1832-04f6-44f8-a2ff-79a2e47fbd17.mp4", w=1600)
add("nh", "interior-slats", LOOP, f"{DL}/hf_20260627_130137_3d820506-93c4-47cf-a2bb-a6d5bb8d55f4.mp4")
add("nh", "interior-window", LOOP, f"{DL}/hf_20260627_131336_d8b7e53e-6da1-4266-9953-9a4d6acacf04.mp4")
imgs("nh", f"{DL}/hf_20260628_*.png", "", rename=lambda f, i: "living-" + str(i + 1))
add("nh", "kitchenware", IMG, f"{DL}/manadel 1.png")
for t, n in [(4.5, "build-1"), (8, "build-2"), (15, "build-3"), (22, "build-4"), (29, "build-5"), (37, "build-6")]:
    add("nh", n, "still", f"{DL}/pergola-progression-60s.mp4", at=t)

# ── 06/07 marketing + AI ─────────────────────────────────────────
DD = f"{DL}/drive-download-20260502T153657Z-3-001"
for n in ["C_Brand Scale", "C_Brand Trust", "C_Problem", "C_ReadyToScale", "C_StuckToScale", "C_what we do",
          "G_Brand Scale", "G_Problem", "Gemini_Brand Trust", "Gemini_Website", "ChatGPT Website", "C_Phone"]:
    add("mk", "novera-" + n.lower().replace(" ", "-").replace("_", "-"), IMG, f"{DD}/{n}.png")
add("mk", "novera-logo", IMG, f"{DL}/Main Logo.png")
imgs("mk", f"{DL}/Gemini_Generated_Image_*.png", "", rename=lambda f, i: "rma-" + str(i + 1))
add("mk", "rma-eid", IMG, f"{DL}/eid adha.png")

# ══ Added 2026-11 — latest work ══════════════════════════════════

# ── Treasure Egypt brand films ───────────────────────────────────
W = f"{D}/TE-WorldIsWaiting/out/TreasureEgypt_WorldIsWaiting"
add("tef", "wiw-169", FILM, f"{W}_16x9_1080p_preview.mp4", w=1280, crf=29, poster=33.8)
add("tef", "wiw-916", FILM, f"{W}_9x16.mp4", crf=29, poster=56)
add("tef", "wiw-loop", LOOP, f"{W}_16x9_1080p_preview.mp4", ss=28, t=12, w=1600)
E = f"{D}/TE-EgyptIsCalling/out/treasure-egypt-tours-ad"
add("tef", "eic-169", FILM, f"{E}.mp4", w=1280, crf=29, poster=112)
add("tef", "eic-916", FILM, f"{E}_9x16.mp4", crf=29, poster=37.5)
add("tef", "eic-loop", LOOP, f"{E}.mp4", ss=108, t=10, w=1600)

# ── Anime in Viaggio (Italy) ─────────────────────────────────────
A = f"{D}/anime-in-viaggio-campaign"
for n in ["F01_hero", "F02_piramidi", "F03_luxor", "F04_assuan", "F05_nilo", "F06_incontri", "F07_sapori",
          "F08_cairo", "F09_primo_viaggio", "F10_scegli", "F11_ricordi", "F13_partenza_marzo", "F14_chi_sono"]:
    add("aiv", n.lower().replace("_", "-"), IMG, f"{A}/feed/{n}.png")
for n in ["S01_si_vive", "S03_sondaggio", "S05_koshari", "S07_partenza_marzo"]:
    add("aiv", n.lower().replace("_", "-"), IMG, f"{A}/stories/{n}.png")
imgs("aiv", f"{D}/anime-in-viaggio-parole/Le_parole_di_Silvia_v6/*.jpg", "parole-")
imgs("aiv", f"{D}/anime-in-viaggio-meta-mar27/creatives/carousel/*.png", "car-")
add("aiv", "reel-30", FILM, f"{D}/anime-in-viaggio-ad/out/anime-in-viaggio_reel_30s_slow_vo.mp4", poster=13)
add("aiv", "reel-15", FILM, f"{D}/anime-in-viaggio-meta-mar27/creatives/reels/ad_reel_15s_viaggio_anima.mp4", poster=6.3)

# ── Alta Vida campaign + Meta pack ───────────────────────────────
AV = f"{D}/alta-vida-creative-campaign/exports/instagram-feed"
for n in ["a1-giza-more-than-a-destination", "a3-nile-soul-of-the-nile", "b1-tour-8-days-egypt-classic", "c2-immersive-look-up",
          "e1-curiosity-karnak", "g01-season-nile", "g05-tour-6-days-cairo-alexandria", "g08-fact-abu-simbel", "h01-fact-valley-of-kings",
          "h04-tour-8-days-wadi-rum-dead-sea", "h06-tour-5-days-dahabiya", "h10-three-countries"]:
    f = glob.glob(f"{AV}/{n}*_feed_1080x1350.jpg")
    if f:
        add("av2", n.split("-")[0], IMG, f[0])
for n in ["p01-giza-crowned", "p02-karnak-forest", "p03-nile-golden-hour", "p04-petra-candlelight", "p05-wadi-rum-stars", "p07-abu-simbel-sun", "p09-valley-kings", "p10-philae-isis"]:
    f = sorted(glob.glob(f"{D}/alta-vida-creative-campaign/posters/out/feed/{n}*"))
    if f:
        add("av2", n.split("-")[0], IMG, f[0])
AVM = f"{D}/altavida-meta-campaign-nov26/creatives/upload"
for n in ["k1-egypt-in-order", "k2-cairo-giza", "k3-aswan-philae", "k4-under-sail", "k5-luxor", "k6-your-dates"]:
    add("av2", n.split("-")[0], IMG, f"{AVM}/{n}_feed_1080x1350.jpg")
for n in ["s1-first-time-unhurried", "s2-sail-not-cruise"]:
    add("av2", n.split("-")[0], IMG, f"{AVM}/{n}_feed_1080x1350.jpg")
add("av2", "v3", FILM, f"{AVM}/v3-first-time-motion_1080x1920.mp4", poster=6.2)
add("av2", "v4", FILM, f"{AVM}/v4-sail-motion_1080x1920.mp4", poster=8.8)

# ── Cleopatra Dahabiyat Instagram ────────────────────────────────
C = f"{D}/cleopatra-instagram/out"
imgs("cli", f"{C}/feed/*.jpg", "feed-")
imgs("cli", f"{C}/carousel_fleet/*", "fleet-")
add("cli", "reel-fleet", LOOP, f"{C}/reels/02_meet_the_fleet.mp4")
add("cli", "reel-day", LOOP, f"{C}/reels/03_a_day_on_board.mp4")
add("cli", "fleet-composite", IMG, f"{D}/dahabiyat-fleet-image/output/dahabiyat-fleet-real-composite-4k.jpg")

# ── Trade shows & print ──────────────────────────────────────────
R = f"{D}/Rimini-Fiera-Recap"
add("trade", "rimini-169", FILM, f"{R}/output/Remini_Fiera_Italy_Recap.mp4", poster=16.9)
add("trade", "rimini-916", FILM, f"{R}/output/Remini_Fiera_Italy_Recap_9x16.mp4", poster=10)
for n in ["feed_02_bringing_egypt_to_rimini", "feed_03_our_stand", "feed_04_conversations", "feed_06_egypt_pavilion", "carousel_1_cover", "story_01_were_at_ttg"]:
    add("trade", "rimini-" + n.split("_", 2)[2].replace("_", "-"), IMG, f"{R}/creatives/{n}.png")
add("trade", "turnkey3", IMG, f"{D}/turnkey3-booth-panels/_preview_all_panels.jpg", max=2400)
add("trade", "itb-front", IMG, f"{D}/itb-berlin-folder/export/front.png")
add("trade", "flyer", IMG, f"{D}/dual-brand-flyer/export/flyer-A4-preview.png")

# ── Umrah: November WhatsApp campaign + Ramadan 1448 programmes ──
UM = f"{D}/treasure-egypt-umrah-meta-campaign/assets/static"
for f in sorted(glob.glob(f"{UM}/*ad1*")) + sorted(glob.glob(f"{UM}/*ad2*")):
    b = os.path.basename(f)
    add("um2", b.split("_")[1] + "-" + b.split("_")[3], IMG, f)
RA = f"{D}/TE-Umrah-Ramadan-1448/out"
for n in ["ramadan_price_feed", "shaaban_info_feed", "novdec_price_feed", "ramadan_offer_story", "novdec_info_feed"]:
    add("um2", n.replace("_", "-"), IMG, f"{RA}/{n}.png")

# ── AI products & the book ───────────────────────────────────────
for n in ["r1", "r4", "r9"]:
    add("prod", "ig-" + n, LOOP, f"{D}/ali-builds-ai/reels/out/{n}.mp4", poster=10)
add("prod", "ebook-cover", IMG, f"{D}/ebook-project/publish/ebook_cover_kdp_1600x2560.jpg")


def run(cmd):
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode:
        raise RuntimeError(r.stderr[-600:])


def probe(src):
    r = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height",
                        "-of", "json", src], capture_output=True, text=True)
    s = json.loads(r.stdout)["streams"][0]
    return s["width"], s["height"]


def build(item):
    group, name, kind, src, o = item
    os.makedirs(f"{OUT}/{group}", exist_ok=True)
    if not os.path.exists(src):
        return f"MISSING {src}"
    if kind in (IMG, "still"):
        dst = f"{OUT}/{group}/{name}.{'png' if o.get('png') else 'webp'}"
        if os.path.exists(dst) and not FORCE:
            return None
        if kind == "still":
            tmp = dst + ".png"
            run(["ffmpeg", "-v", "error", "-y", "-ss", str(o["at"]), "-i", src, "-frames:v", "1", tmp])
            src = tmp
        im = Image.open(src)
        im = im.convert("RGBA" if o.get("png") else "RGB")
        im.thumbnail((o.get("max", 1800), o.get("max", 1800)), Image.LANCZOS)
        if o.get("png"):
            im.save(dst, optimize=True)
        else:
            im.save(dst, "WEBP", quality=80, method=5)
        if kind == "still":
            os.remove(src)
        return None
    dst = f"{OUT}/{group}/{name}.mp4"
    poster = f"{OUT}/{group}/{name}.webp"
    if os.path.exists(dst) and os.path.exists(poster) and not FORCE:
        return None
    if not os.path.exists(dst) or FORCE:
        encode(src, dst, kind, o)
    make_poster(dst, poster, kind, o)
    return None


def encode(src, dst, kind, o):
    w, h = probe(src)
    cap = o.get("w", 1280)
    vf = f"scale={cap}:-2" if w >= h else f"scale=-2:{cap}"
    if max(w, h) <= cap:
        vf = "scale=trunc(iw/2)*2:trunc(ih/2)*2"
    cmd = ["ffmpeg", "-v", "error", "-y"]
    if o.get("ss"):
        cmd += ["-ss", str(o["ss"])]
    cmd += ["-i", src]
    if o.get("t"):
        cmd += ["-t", str(o["t"])]
    cmd += ["-vf", vf + ",fps=30", "-c:v", "libx264", "-profile:v", "high", "-pix_fmt", "yuv420p",
            "-crf", str(o.get("crf", 27 if kind == LOOP else 25)), "-preset", "slow", "-movflags", "+faststart"]
    cmd += ["-an"] if kind == LOOP else ["-c:a", "aac", "-b:a", "112k"]
    run(cmd + [dst])


def make_poster(dst, poster, kind, o):
    dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", dst],
                               capture_output=True, text=True).stdout or 1)
    at = o.get("poster", 0.8 if kind == LOOP else dur * 0.22)
    tmp = poster + ".png"
    run(["ffmpeg", "-v", "error", "-y", "-ss", str(at), "-i", dst, "-frames:v", "1", tmp])
    Image.open(tmp).convert("RGB").save(poster, "WEBP", quality=80, method=5)
    os.remove(tmp)


def safe(item):
    try:
        return build(item)
    except Exception as e:
        return f"FAIL {item[0]}/{item[1]}: {e}"


if __name__ == "__main__":
    with ThreadPoolExecutor(4) as ex:
        for r in ex.map(safe, M):
            if r:
                print(r)
    total = sum(os.path.getsize(f) for f in glob.glob(f"{OUT}/**/*", recursive=True) if os.path.isfile(f))
    print(f"{len(M)} items · {total / 1e6:.1f} MB in public/m")
