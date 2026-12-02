"""Create responsive WebP versions and a JPEG fallback for a photo, and register it in content/images.json.
Usage: python3 scripts/make_images.py <source image> <name>   e.g. python3 scripts/make_images.py ~/photo.jpg services/ai-ml
Requires Pillow (pip install pillow). Then use "/images/<name>.jpg" in content.json.
"""
import json, os, sys
from PIL import Image

src, name = sys.argv[1], sys.argv[2]
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
out = os.path.join(root, "public", "images")
os.makedirs(os.path.dirname(os.path.join(out, name)), exist_ok=True)
im = Image.open(src).convert("RGB")
w, h = im.size
widths = [x for x in (480, 768, 1200, 1600, 1920) if x <= w] or [w]
for tw in widths:
    im.resize((tw, round(h * tw / w)), Image.LANCZOS).save(os.path.join(out, f"{name}-{tw}.webp"), "WEBP", quality=72, method=6)
fb = im.resize((1200, round(h * 1200 / w)), Image.LANCZOS) if w > 1200 else im
fb.save(os.path.join(out, f"{name}.jpg"), "JPEG", quality=78, optimize=True, progressive=True)
manifest_path = os.path.join(root, "content", "images.json")
manifest = json.load(open(manifest_path))
manifest[f"/images/{name}"] = {"widths": widths, "w": w, "h": h}
json.dump(manifest, open(manifest_path, "w"), indent=1)
print(f"Created {len(widths)} sizes for /images/{name}")
