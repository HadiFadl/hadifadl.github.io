"""Refresh public OpenAlex statistics. Never log credentials or replace data on failure."""
import datetime
import json
import os
import pathlib
import sys
import urllib.error
import urllib.parse
import urllib.request

AUTHOR = "A5022962261"
DEST = pathlib.Path("assets/data/openalex-metrics.json")
API = "https://api.openalex.org"

def get(endpoint, **params):
    params["api_key"] = os.environ["OPENALEX_API"]
    url = API + endpoint + "?" + urllib.parse.urlencode(params)
    with urllib.request.urlopen(url, timeout=40) as response:
        return json.load(response)

def integer(value):
    if type(value) is not int or value < 0:
        raise ValueError("Invalid count")
    return value

def short_id(value):
    return str(value or "").rstrip("/").split("/")[-1]

def snapshot():
    author = get("/authors/" + AUTHOR, select="id,cited_by_count,summary_stats")
    if short_id(author["id"]) != AUTHOR:
        raise ValueError("Author ID mismatch")
    stats = author["summary_stats"]
    result = {
        "author_id": AUTHOR,
        "citations": integer(author["cited_by_count"]),
        "h_index": integer(stats["h_index"]),
        "i10_index": integer(stats["i10_index"]),
    }
    # Deduplicate resolved OpenAlex author IDs across all indexed works.
    coauthors, seen_works, seen_cursors = set(), set(), set()
    works = []
    cursor = "*"
    while cursor:
        if cursor in seen_cursors:
            raise ValueError("Repeated pagination cursor")
        seen_cursors.add(cursor)
        page = get("/works", filter="author.id:" + AUTHOR, select="id,doi,display_name,cited_by_count,authorships,is_authors_truncated", per_page=100, cursor=cursor)
        rows = page["results"]
        if not rows:
            break
        for work in rows:
            work_id = short_id(work["id"])
            if work_id in seen_works:
                continue
            seen_works.add(work_id)
            works.append({
                "id": work_id,
                "doi": work.get("doi"),
                "title": work["display_name"],
                "citations": integer(work["cited_by_count"]),
            })
            if work.get("is_authors_truncated"):
                work = get("/works/" + work_id, select="id,authorships")
            for item in work["authorships"]:
                aid = short_id(item.get("author", {}).get("id"))
                if aid.startswith("A") and aid[1:].isdigit() and aid != AUTHOR:
                    coauthors.add(aid)
        cursor = page["meta"]["next_cursor"]
    result["profile_entries"] = len(works)
    result["coauthors"] = len(coauthors)
    result["works"] = sorted(works, key=lambda work: work["id"])
    result["updated_at"] = datetime.datetime.now(datetime.timezone.utc).isoformat(timespec="seconds")
    return result

def main():
    if not os.environ.get("OPENALEX_API"):
        print("OPENALEX_API repository secret is missing.", file=sys.stderr)
        return 1
    try:
        data = snapshot()
        DEST.parent.mkdir(parents=True, exist_ok=True)
        temp = DEST.with_suffix(".tmp")
        temp.write_text(json.dumps(data, indent=2) + "\n", encoding="utf-8")
        temp.replace(DEST)
        print("OpenAlex snapshot refreshed successfully.")
    except urllib.error.HTTPError as exc:
        print(f"OpenAlex request failed (HTTP {exc.code}); keeping previous snapshot.", file=sys.stderr)
        return 1
    except Exception as exc:
        # Exception text may contain a URL with the API key.
        print(f"OpenAlex refresh failed ({type(exc).__name__}); keeping previous snapshot.", file=sys.stderr)
        return 1
    return 0

if __name__ == "__main__":
    sys.exit(main())
