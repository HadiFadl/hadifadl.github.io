"""Generate smaller WebP previews; keep all originals untouched (Python 3.8+)."""
import hashlib
import io
import json
from pathlib import Path
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parents[1]
DEST = ROOT / "assets/img/thumbnails"
MANIFEST = ROOT / "_data/image_thumbnails.json"
ROOTS = ("assets/img", "assets/certificate", "assets/badges")
EXTS = {".jpg", ".jpeg", ".png", ".webp", ".gif"}
QUALITY = 80
VERSION = 1

def generate():
    previous = json.loads(MANIFEST.read_text(encoding="utf-8")) if MANIFEST.exists() else {}
    result = {}
    keep = set()
    savings = 0
    for directory in ROOTS:
        for source in sorted((ROOT / directory).rglob("*")):
            if not source.is_file() or DEST in source.parents or source.suffix.lower() not in EXTS:
                continue
            rel = source.relative_to(ROOT).as_posix()
            key = "/" + rel
            raw = source.read_bytes()
            digest = hashlib.sha256(raw).hexdigest()
            sizes = (400, 800) if rel.startswith("assets/img/teaching/") or rel in ("assets/img/aboutme/profile.jpg", "assets/img/aboutme/profile-v2.webp") else (400,)
            cached = previous.get(key, {})
            variants = {}
            with Image.open(io.BytesIO(raw)) as image:
                # Animated images are kept intact rather than flattened.
                if getattr(image, "is_animated", False):
                    continue
                oriented = ImageOps.exif_transpose(image)
                for size in sizes:
                    dest = DEST / str(size) / (rel[len("assets/"):])
                    dest = dest.with_name(dest.name + ".webp")
                    url = "/" + dest.relative_to(ROOT).as_posix()
                    if cached.get("sha256") == digest and cached.get("version") == VERSION and cached.get("variants", {}).get(str(size)) == url and dest.is_file() and dest.stat().st_size < len(raw):
                        pass
                    else:
                        resized = oriented.copy()
                        resized.thumbnail((size, size), Image.Resampling.LANCZOS)
                        resized = resized.convert("RGBA" if "A" in resized.getbands() or "transparency" in resized.info else "RGB")
                        buffer = io.BytesIO()
                        resized.save(buffer, "WEBP", quality=QUALITY, method=6)
                        data = buffer.getvalue()
                        if len(data) >= len(raw):
                            continue
                        dest.parent.mkdir(parents=True, exist_ok=True)
                        dest.write_bytes(data)
                    variants[str(size)] = url
                    keep.add(dest)
                    if size == 400:
                        savings += len(raw) - dest.stat().st_size
            if variants:
                result[key] = {"sha256": digest, "version": VERSION, "variants": variants}
    for old in DEST.rglob("*.webp"):
        if old not in keep:
            old.unlink()
    MANIFEST.parent.mkdir(parents=True, exist_ok=True)
    MANIFEST.write_text(json.dumps(result, indent=2, sort_keys=True) + "\n", encoding="utf-8")
    print("Generated/reused {} previews for {} images; 400px variants save {:,} bytes across unique originals.".format(len(keep), len(result), savings))

if __name__ == "__main__":
    generate()
