#!/usr/bin/env python3
"""Import the author's latest public Medium stories as non-destructive Jekyll posts."""
import argparse
import datetime as dt
import email.utils
import html
import json
import re
import tempfile
import unicodedata
import urllib.request
import xml.etree.ElementTree as ET
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, urlunsplit

import yaml

AUTHOR_FEED = "https://medium.com/feed/@hadi-fadlullah"
PUBLICATION_FEED = "https://medium.com/feed/munchy-bytes"
AUTHOR_NAMES = {"hadifadlallah", "hadifadlullah"}
DC = "{http://purl.org/dc/elements/1.1/}"
CONTENT = "{http://purl.org/rss/1.0/modules/content/}"
ID = re.compile(r"(?:-|/)([0-9a-f]{12})(?=$|[/?#&\s\"'])", re.I)
BEIRUT = __import__("zoneinfo").ZoneInfo("Asia/Beirut")
TECH_BLOG_IMAGE = "/assets/img/posts/techblog_avatar.png"
MEDIUM_IMAGE = "/assets/img/tag-icons/medium.svg"
GENERIC_IMAGE = "/assets/img/avatar-articles.jpg"


def key(value):
    return "".join(c for c in unicodedata.normalize("NFKC", str(value)).casefold()
                   if c.isalnum())


def own(item):
    return key(item.findtext(DC + "creator", "")) in AUTHOR_NAMES


def medium_id(value):
    found = ID.search(str(value))
    return found.group(1).lower() if found else None


def clean_link(value):
    p = urlsplit(value.strip())
    if p.scheme != "https" or not p.hostname or p.username or p.password:
        return ""
    if p.hostname != "medium.com" and not p.hostname.endswith(".medium.com"):
        return ""
    return urlunsplit((p.scheme, p.netloc, p.path.rstrip("/"), "", ""))


def is_tech_blog(link):
    p = urlsplit(link)
    return (p.hostname == "munchy-bytes.medium.com"
            or p.path.split("/")[1:2] == ["munchy-bytes"])


def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (compatible; PersonalPortfolioRSS/1.0)",
                                               "Accept": "application/rss+xml, application/xml, text/xml"})
    with urllib.request.urlopen(req, timeout=45) as response:
        data = response.read(8_000_001)
    if len(data) > 8_000_000:
        raise ValueError("RSS feed exceeds size limit")
    root = ET.fromstring(data)
    channel = root.find("channel")
    if root.tag != "rss" or channel is None:
        raise ValueError("Expected an RSS channel")
    return channel.findall("item")


class Paragraphs(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.active = False
        self.parts = []
        self.paragraphs = []

    def handle_starttag(self, tag, attrs):
        if tag == "p":
            self.active = True
            self.parts = []

    def handle_data(self, data):
        if self.active:
            self.parts.append(data)

    def handle_endtag(self, tag):
        if tag == "p" and self.active:
            text = " ".join("".join(self.parts).split())
            if text:
                self.paragraphs.append(text)
            self.active = False


def excerpt(item):
    parser = Paragraphs()
    parser.feed(item.findtext(CONTENT + "encoded") or item.findtext("description", ""))
    words = " ".join(parser.paragraphs).split()
    if not words:
        return "Read the original article using the link below."
    return " ".join(words[:70]) + ("…" if len(words) > 70 else "")


def candidates(author_items, publication_items):
    # Profile feed is scoped to the account; additionally validate the byline.
    author = {}
    for item in author_items:
        if not own(item):
            continue
        link = clean_link(item.findtext("link", ""))
        mid = medium_id(item.findtext("guid", "")) or medium_id(link)
        if mid and link:
            author[mid] = (item, link, is_tech_blog(link))
    result = dict(author)
    for item in publication_items:
        link = clean_link(item.findtext("link", ""))
        mid = medium_id(item.findtext("guid", "")) or medium_id(link)
        if not mid or not link or not (own(item) or mid in author):
            continue
        # Publication membership wins, even when the profile feed uses @handle URLs.
        result[mid] = (item, link, True)
    return result


def existing(posts):
    ids, titles = set(), set()
    for path in sorted(posts.rglob("*")):
        if not path.is_file() or path.suffix.lower() not in (".md", ".markdown", ".html"):
            continue
        text = path.read_text(encoding="utf-8-sig")
        match = re.match(r"\A---\s*\n(.*?)\n---[ \t]*(?:\n|$)", text, re.S)
        if not match:
            continue
        # Do not overwrite manual entries; parse the same metadata Jekyll uses.
        meta = yaml.safe_load(match.group(1)) or {}
        if not isinstance(meta, dict):
            raise ValueError(f"Invalid front matter in {path}")
        url = clean_link(str(meta.get("external_url") or ""))
        mid = meta.get("medium_id") or medium_id(url)
        if mid:
            ids.add(str(mid).lower())
        if meta.get("type") == "article" and meta.get("title"):
            titles.add(key(meta["title"]))
    return ids, titles


class FeedImages(HTMLParser):
    """Find the first eligible article image, not a tracking pixel."""
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.images = []

    def handle_starttag(self, tag, attrs):
        if tag != "img":
            return
        attrs = dict(attrs)
        if any(attrs.get(dimension, "").strip() in {"0", "1"} for dimension in ("width", "height")):
            return
        self.images.append(attrs.get("src", ""))


def featured_image(item):
    media = "{http://search.yahoo.com/mrss/}"
    urls = [node.get("url", "") for node in item.iter()
            if node.tag in {media + "thumbnail", media + "content", "enclosure"}
            and (node.tag == media + "thumbnail" or node.get("type", "").startswith("image/")
                 or node.get("medium") == "image")]
    parser = FeedImages()
    parser.feed(item.findtext(CONTENT + "encoded") or item.findtext("description", ""))
    for url in urls + parser.images:
        p = urlsplit(url.strip())
        if (p.scheme == "https" and p.hostname in {"cdn-images-1.medium.com", "cdn-images-2.medium.com", "miro.medium.com"}
                and not p.username and not p.password and p.netloc == p.hostname
                and re.fullmatch(r"/[A-Za-z0-9_./%*!~+@=,:-]+", p.path)):
            return urlunsplit((p.scheme, p.netloc, p.path, "", ""))
    return None


def select_image(item, tech, root):
    # Prefer the article artwork; fall back to the existing platform avatars.
    image = featured_image(item)
    if image:
        return image
    order = ([TECH_BLOG_IMAGE] if tech else []) + [MEDIUM_IMAGE, GENERIC_IMAGE]
    for image in order:
        if (root / image.lstrip("/")).is_file():
            return image
    raise ValueError("No local avatar or eligible RSS article image found")


def make_posts(posts, records, write=False):
    ids, titles = existing(posts)
    created = []
    for mid, (item, link, tech) in sorted(records.items()):
        title = " ".join(item.findtext("title", "").split())
        if not title or mid in ids or key(title) in titles:
            continue
        date = email.utils.parsedate_to_datetime(item.findtext("pubDate", ""))
        if date.tzinfo is None:
            raise ValueError(f"Missing timezone for {mid}")
        if date > dt.datetime.now(dt.timezone.utc):
            continue
        day = date.astimezone(BEIRUT).date().isoformat()
        slug = re.sub(r"[^a-z0-9]+", "-", unicodedata.normalize("NFKD", title).encode("ascii", "ignore").decode().lower()).strip("-")[:65].rstrip("-")
        path = posts / f"{day}-{slug or 'medium-story'}-{mid}.md"
        if path.exists():
            continue
        tags = list(dict.fromkeys(" ".join(c.text.split()).lower()[:80] for c in item.findall("category") if c.text and c.text.strip()))[:10]
        fields = dict(layout="post", title=title, type="article",
                      subtitle="Tech Blog" if tech else "Medium",
                      date=date.astimezone(BEIRUT).isoformat(),
                      external_url=link, medium_id=mid,
                      image=select_image(item, tech, posts.parent),
                      featured=False, show_in_news=True, tags=tags)
        # JSON strings/lists are valid YAML; encode untrusted text as inert HTML.
        header = "\n".join(f"{k}: {json.dumps(v, ensure_ascii=False)}" for k, v in fields.items())
        body = html.escape(excerpt(item)).replace("{", "&#123;").replace("}", "&#125;")
        content = f"---\n{header}\n---\n<p>{body}</p>\n"
        if write:
            with path.open("x", encoding="utf-8") as output:
                output.write(content)
        created.append(path)
        ids.add(mid)
        titles.add(key(title))
        print(f"{'Created' if write else 'Would create'} {path.name} [{fields['subtitle']}] image={fields['image']}")
    return created


def self_test():
    def item(mid, title, path, name="Hadi Fadlallah"):
        return ET.fromstring(f"""<item xmlns:dc="http://purl.org/dc/elements/1.1/">
        <title>{title}</title><link>https://medium.com/{path}-{mid}?source=rss</link>
        <guid>https://medium.com/p/{mid}</guid><dc:creator>{name}</dc:creator>
        <pubDate>Fri, 04 Dec 2020 12:00:00 GMT</pubDate>
        <description>&lt;p&gt;Sample excerpt.&lt;/p&gt;</description><category>Data Quality</category></item>""")
    a = item("aaaaaaaaaaaa", "Tech story", "@hadi-fadlullah/tech")
    b = item("bbbbbbbbbbbb", "Personal story", "@hadi-fadlullah/personal")
    p = item("aaaaaaaaaaaa", "Tech story", "munchy-bytes/tech")
    c = item("cccccccccccc", "Other author", "munchy-bytes/other", "Someone Else")
    d = item("dddddddddddd", "Publication only", "munchy-bytes/only", "Hadi Fadlullah")
    records = candidates([a, b], [p, c, d])
    assert set(records) == {"aaaaaaaaaaaa", "bbbbbbbbbbbb", "dddddddddddd"}
    assert records["aaaaaaaaaaaa"][2] and not records["bbbbbbbbbbbb"][2]
    with tempfile.TemporaryDirectory() as folder:
        root = Path(folder)
        posts = root / "_posts"
        posts.mkdir()
        artwork = "https://miro.medium.com/v2/resize:fit:800/1*example.png"
        for story in (p, b):
            story.find("description").text = '<p>Sample excerpt.</p><img src="https://miro.medium.com/v2/1*pixel.png" width="1" height="1"><img src="' + artwork + '">'
        assert select_image(p, True, root) == artwork
        assert select_image(b, False, root) == artwork
        for image in (GENERIC_IMAGE, MEDIUM_IMAGE, TECH_BLOG_IMAGE):
            asset = root / image.lstrip("/")
            asset.parent.mkdir(parents=True, exist_ok=True)
            asset.touch()
            assert select_image(p, True, root) == artwork
            assert select_image(b, False, root) == artwork
            assert select_image(d, True, root) == image
        assert select_image(a, False, root) == MEDIUM_IMAGE
        (posts / "legacy.md").write_text('---\ntype: article\ntitle: "Personal story"\n---\n', encoding="utf-8")
        assert len(make_posts(posts, records)) == 2
        assert len(list(posts.iterdir())) == 1
        created = make_posts(posts, records, write=True)
        assert len(created) == 2
        assert all('subtitle: "Tech Blog"' in path.read_text() for path in created)
        images = {yaml.safe_load(path.read_text().split('---')[1])["medium_id"]: yaml.safe_load(path.read_text().split('---')[1])["image"] for path in created}
        assert images == {"aaaaaaaaaaaa": artwork, "dddddddddddd": TECH_BLOG_IMAGE}
        assert not make_posts(posts, records, write=True)
    print("Self-test passed")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--write", action="store_true", help="Write new posts (default: dry run)")
    parser.add_argument("--self-test", action="store_true")
    args = parser.parse_args()
    if args.self_test:
        self_test()
        return
    # Fail closed if either feed is unavailable; do not guess the publication.
    records = candidates(fetch(AUTHOR_FEED), fetch(PUBLICATION_FEED))
    posts = Path(__file__).resolve().parents[1] / "_posts"
    print(f"{len(make_posts(posts, records, write=args.write))} new entries")


if __name__ == "__main__":
    main()
