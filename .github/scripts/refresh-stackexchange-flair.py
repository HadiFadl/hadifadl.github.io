"""Refresh the public network flair cache without replacing valid data on failure."""
import json
import pathlib
import time
import urllib.request
from urllib.parse import urlparse

DEST = pathlib.Path("assets/data/stackexchange-flair.json")
stats = dict(reputation=0, gold=0, silver=0, bronze=0)
page = 1
seen = set()
while True:
    url = f"https://api.stackexchange.com/2.3/users/9455902/associated?pagesize=100&page={page}"
    with urllib.request.urlopen(url, timeout=30) as response:
        result = json.load(response)
    if "error_id" in result or "items" not in result:
        raise RuntimeError("Stack Exchange API returned an error")
    for account in result["items"]:
        host = urlparse(account["site_url"]).hostname or ""
        if host.startswith("meta.") or ".meta." in host or account["reputation"] < 200:
            continue
        if host in seen:
            continue
        seen.add(host)
        stats["reputation"] += account["reputation"]
        for badge in ("gold", "silver", "bronze"):
            stats[badge] += account["badge_counts"][badge]
    if not result.get("has_more"):
        break
    time.sleep(max(1, result.get("backoff", 0)))
    page += 1
if not seen or stats["reputation"] <= 0:
    raise RuntimeError("No eligible network accounts; keeping previous snapshot")
# Reuse the public Stack Overflow avatar and display name in the custom flair.
# A profile request failure must not invalidate otherwise valid network counts.
try:
    with urllib.request.urlopen("https://api.stackexchange.com/2.3/users/7031230?site=stackoverflow", timeout=30) as response:
        profile = json.load(response)["items"][0]
    if profile["account_id"] == 9455902:
        stats["display_name"] = profile["display_name"]
        if profile["profile_image"].startswith("https://"):
            stats["profile_image"] = profile["profile_image"]
except (OSError, ValueError, KeyError, IndexError):
    if DEST.exists():
        previous = json.loads(DEST.read_text(encoding="utf-8"))
        for field in ("display_name", "profile_image"):
            if field in previous:
                stats[field] = previous[field]
DEST.parent.mkdir(parents=True, exist_ok=True)
DEST.write_text(json.dumps(stats, indent=2) + "\n", encoding="utf-8")
print("Updated Stack Exchange snapshot:", stats)
