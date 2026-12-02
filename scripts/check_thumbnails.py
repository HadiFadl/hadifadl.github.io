"""Check preview paths, file sizes, dimensions, and original detail links."""
import json
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import unquote
from PIL import Image

root = Path(__file__).resolve().parents[1]
manifest = json.loads((root / "_data/image_thumbnails.json").read_text(encoding="utf-8"))
site = root / "_site"

class Images(HTMLParser):
    def __init__(self):
        super().__init__()
        self.images = []
    def handle_starttag(self, tag, attrs):
        if tag == "img":
            self.images.append(dict(attrs))

for original, item in manifest.items():
    source = root / original.lstrip("/")
    for size, preview in item["variants"].items():
        path = root / preview.lstrip("/")
        assert source.is_file() and path.is_file(), (original, preview)
        assert path.stat().st_size < source.stat().st_size, preview
        with Image.open(path) as image:
            assert image.format == "WEBP" and max(image.size) <= int(size), preview
        assert (site / preview.lstrip("/")).is_file(), preview

for page in ("index.html", "articles/index.html", "research/index.html", "certification/index.html", "news/index.html", "series/index.html", "teaching/index.html", "tags/index.html"):
    parser = Images()
    parser.feed((site / page).read_text(encoding="utf-8"))
    previews = [i for i in parser.images if i.get("data-original-image")]
    assert previews, page
    # Research entries may use already optimized local venue logos directly.
    if page != "research/index.html":
        assert any("/thumbnails/" in i.get("src", "") for i in previews), page
    for image in previews:
        original = unquote(image["data-original-image"])
        actual = unquote(image["src"])
        variants = manifest.get(original, {}).get("variants", {})
        if variants:
            assert actual in variants.values(), (page, original, actual)
        else:
            assert actual == original, (page, original, actual)
    unique = {unquote(i["src"]): unquote(i["data-original-image"]) for i in previews if i["src"].startswith("/assets/img/thumbnails/")}
    if page != "research/index.html":
        assert unique, (page, "No optimized local images")
    else:
        for image in previews:
            if "research-logo" in image.get("class", "").split():
                source = root / unquote(image["data-original-image"]).lstrip("/")
                assert source.is_file(), source
                with Image.open(source) as logo:
                    assert logo.format == "WEBP", source
    before = sum((root / p.lstrip("/")).stat().st_size for p in set(unique.values()))
    after = sum((root / p.lstrip("/")).stat().st_size for p in unique)
    print(page, "unique optimized image bytes:", before, "->", after)

details = [p.read_text(encoding="utf-8") for p in site.glob("*/index.html")]
headings = [p for p in details if 'class="post-heading"><img src="' in p]
assert headings, "No detail pages"
assert all('class="post-heading"><img src="/assets/img/thumbnails/' not in p for p in headings), "Detail page uses a thumbnail"
print("Image preview validation passed.")
