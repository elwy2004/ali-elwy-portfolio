#!/usr/bin/env python3
"""Write lib/media.json: { "group/name": [w, h] } for every file in public/m (used for aspect ratios)."""
import os, glob, json, subprocess
from PIL import Image
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
out = {}
for f in sorted(glob.glob(f"{R}/public/m/*/*")):
    key = os.path.relpath(f, f"{R}/public/m")
    base, ext = os.path.splitext(key)
    if ext in (".webp", ".png"):
        if base in out:
            continue
        out[base] = list(Image.open(f).size)
    elif ext == ".mp4":
        r = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height",
                            "-of", "csv=p=0", f], capture_output=True, text=True).stdout.strip().split(",")
        out[base] = [int(r[0]), int(r[1])]
json.dump(out, open(f"{R}/lib/media.json", "w"), indent=0)
print(len(out), "entries")
