"""Refresh public research metrics using the official Semantic Scholar Graph API."""
import datetime
import json
import os
import pathlib
import sys
import urllib.error
import urllib.parse
import urllib.request

AUTHOR = "90642309"
DEST = pathlib.Path("assets/data/semantic-scholar-metrics.json")
API = "https://api.semanticscholar.org/graph/v1/author/" + AUTHOR
FIELDS = "name,paperCount,citationCount,hIndex,papers.title,papers.externalIds,papers.citationCount,papers.authors"

def integer(value):
    if type(value) is not int or value < 0:
        raise ValueError("Invalid count")
    return value

def snapshot(data):
    if data["authorId"] != AUTHOR:
        raise ValueError("Author ID mismatch")
    count = integer(data["paperCount"])
    rows = data["papers"]
    if not isinstance(rows, list) or not rows or len(rows) != count:
        raise ValueError("Incomplete publication list")
    works, seen, coauthors = [], set(), set()
    author_lists_available = True
    for row in rows:
        ident, title = row["paperId"], row["title"]
        if not isinstance(ident, str) or not ident or ident in seen:
            raise ValueError("Invalid or duplicate paper ID")
        if not isinstance(title, str) or not title.strip():
            raise ValueError("Missing title")
        seen.add(ident)
        authors = row.get("authors")
        if not isinstance(authors, list) or not authors or len(authors) >= 500:
            author_lists_available = False
        else:
            for author in authors:
                aid = author.get("authorId") if isinstance(author, dict) else None
                if isinstance(aid, str) and aid and aid != AUTHOR:
                    coauthors.add(aid)
        doi = (row.get("externalIds") or {}).get("DOI")
        if doi is not None and not isinstance(doi, str):
            raise ValueError("Invalid DOI")
        works.append({"id": ident, "doi": doi, "title": title,
                      "citations": integer(row["citationCount"])})
    return {"author_id": AUTHOR, "citations": integer(data["citationCount"]),
            "h_index": integer(data["hIndex"]),
            "i10_index": sum(w["citations"] >= 10 for w in works),
            "profile_entries": count, "coauthors": len(coauthors) if author_lists_available else None,
            "works": sorted(works, key=lambda w: w["id"]),
            "updated_at": datetime.datetime.now(datetime.timezone.utc).isoformat(timespec="seconds")}

def main():
    headers = {"Accept": "application/json", "User-Agent": "HadiFadlallahResearchMetrics/1.0"}
    key = os.environ.get("SEMANTIC_SCHOLAR_API", "").strip()
    if key:
        headers["x-api-key"] = key
    try:
        request = urllib.request.Request(API + "?" + urllib.parse.urlencode({"fields": FIELDS}), headers=headers)
        with urllib.request.urlopen(request, timeout=45) as response:
            data = snapshot(json.load(response))
        DEST.parent.mkdir(parents=True, exist_ok=True)
        temp = DEST.with_suffix(".tmp")
        temp.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        temp.replace(DEST)
        print(f"Semantic Scholar snapshot refreshed: {data['profile_entries']} indexed records, {data['citations']} citations.")
    except urllib.error.HTTPError as exc:
        print(f"Semantic Scholar request failed (HTTP {exc.code}); keeping previous snapshot.", file=sys.stderr)
        return 1
    except Exception as exc:
        print(f"Semantic Scholar refresh failed ({type(exc).__name__}); keeping previous snapshot.", file=sys.stderr)
        return 1
    return 0

if __name__ == "__main__":
    sys.exit(main())
