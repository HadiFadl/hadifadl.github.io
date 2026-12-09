"""Rotate three homepage articles once per ISO week (UTC)."""
import argparse
import datetime as dt
import json
from pathlib import Path
import random
import re
import tempfile
from urllib.parse import urlsplit

import yaml

DEST = Path("_data/featured_articles.json")
POSTS = Path("_posts")
COUNT = 3
HISTORY_WEEKS = 4


def week_start(day):
    return day - dt.timedelta(days=day.weekday())


def platform(meta):
    label = str(meta.get("subtitle") or "").strip().lower()
    host = (urlsplit(str(meta.get("external_url") or "")).hostname or "").lower()
    if "sqlshack" in label.replace(" ", "") or host.endswith("sqlshack.com"):
        return "sqlshack"
    if "mssqltips" in label or host.endswith("mssqltips.com"):
        return "mssqltips"
    if label == "tech blog":
        return "tech blog"
    if label == "towards data science" or host.endswith("towardsdatascience.com"):
        return "towards data science"
    return label or host or "other"


def eligible(posts, today):
    candidates = {}
    for path in sorted(posts.rglob("*.md")):
        match = re.match(r"\A---[ \t]*\r?\n(.*?)\r?\n---[ \t]*(?:\r?\n|\Z)",
                         path.read_text(encoding="utf-8-sig"), re.S)
        if not match:
            continue
        meta = yaml.safe_load(match.group(1)) or {}
        if meta.get("type") != "article" or meta.get("published") is False:
            continue
        if not meta.get("title"):
            continue
        date = dt.date.fromisoformat(str(meta.get("date") or path.name[:10])[:10])
        if date > today:
            continue
        label = str(meta.get("subtitle") or "").strip().lower()
        subtype = str(meta.get("article_subtype") or "").strip().lower()
        role = str(meta.get("role") or "").strip().lower()
        url = str(meta.get("external_url") or "").lower()
        if (label in {"stack overflow", "stackoverflow"} or subtype in {"script", "qa"}
                or role == "script contributor" or "stackoverflow.com/questions/" in url
                or "dba.stackexchange.com/questions/" in url):
            continue
        candidates[path.as_posix()] = platform(meta)
    return candidates


def choose(candidates, previous, day, rng, force=False):
    week = week_start(day).isoformat()
    recent_cutoff = week_start(day) - dt.timedelta(weeks=HISTORY_WEEKS)
    old_selection = previous.get("selected", [])
    if (previous.get("week") == week and not force and len(old_selection) == COUNT
            and len(set(old_selection)) == COUNT and all(p in candidates for p in old_selection)):
        return previous
    if len(candidates) < COUNT:
        raise ValueError(f"Only {len(candidates)} eligible articles; preserving existing snapshot")
    history = {key: list(dict.fromkeys(paths)) for key, paths in previous.get("history", {}).items()
               if dt.date.fromisoformat(key) >= recent_cutoff}
    if previous.get("week") and old_selection and dt.date.fromisoformat(previous["week"]) >= recent_cutoff:
        key = previous["week"]
        history[key] = list(dict.fromkeys(history.get(key, []) + old_selection))
    seen = {p for paths in history.values() for p in paths}
    available = [p for p in candidates if p not in seen]
    # Prefer unused articles, then different platforms; relax history only if needed.
    selected, used_platforms = [], set()
    for _ in range(COUNT):
        pool = [p for p in available if p not in selected]
        if not pool:
            pool = [p for p in candidates if p not in selected]
        diverse = [p for p in pool if candidates[p] not in used_platforms]
        pick = rng.choice(diverse or pool)
        selected.append(pick)
        used_platforms.add(candidates[pick])
    history[week] = list(dict.fromkeys(history.get(week, []) + selected))
    return {"week": week, "selected": selected, "history": history}


def self_test():
    day = dt.date(2026, 12, 9)
    with tempfile.TemporaryDirectory() as tmp:
        posts = Path(tmp) / "_posts"
        posts.mkdir()
        def add(name, extra):
            (posts / (name + ".md")).write_text("---\ntype: article\ntitle: Example\n" + extra + "\n---\nBody", encoding="utf-8")
        for i in range(6):
            add(f"2020-01-0{i+1}-article", "subtitle: " + ["SQLShack", "MSSQLTips.com", "Tech Blog"][i % 3])
        add("2020-02-01-qa", "subtitle: Stack Overflow")
        add("2020-02-02-script", "article_subtype: script")
        add("2020-02-03-unpublished", "published: false")
        add("2099-01-01-future", "subtitle: Medium")
        candidates = eligible(posts, day)
        assert len(candidates) == 6
        rng = random.Random(42)
        first = choose(candidates, {}, day, rng)
        assert len(set(first["selected"])) == 3
        assert len({candidates[p] for p in first["selected"]}) == 3
        assert choose(candidates, first, day, rng) == first
        next_week = choose(candidates, first, day + dt.timedelta(weeks=1), rng)
        assert not set(first["selected"]) & set(next_week["selected"])
        forced = choose(candidates, first, day, rng, force=True)
        assert not set(first["selected"]) & set(forced["selected"])
        assert len(set(forced["history"][first["week"]])) == 6
        exhausted = choose(candidates, forced, day + dt.timedelta(weeks=1), rng)
        assert len(set(exhausted["selected"])) == 3
    print("Featured article rotation tests passed.")


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--force", action="store_true")
    parser.add_argument("--self-test", action="store_true")
    args = parser.parse_args()
    if args.self_test:
        self_test()
        return
    today = dt.datetime.now(dt.timezone.utc).date()
    previous = json.loads(DEST.read_text(encoding="utf-8")) if DEST.exists() else {}
    result = choose(eligible(POSTS, today), previous, today, random.SystemRandom(), args.force)
    if result == previous:
        print("Weekly selection already exists.")
        return
    DEST.parent.mkdir(parents=True, exist_ok=True)
    temp = DEST.with_suffix(".tmp")
    temp.write_text(json.dumps(result, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    temp.replace(DEST)
    print("Selected:", *result["selected"], sep="\n")


if __name__ == "__main__":
    main()
