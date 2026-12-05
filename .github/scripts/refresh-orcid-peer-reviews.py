"""Refresh only public aggregate ORCID peer-review counts; keep the last good snapshot."""
import datetime
import json
import pathlib
import sys
import urllib.error
import urllib.request

ORCID = "0000-0003-1160-5980"
DEST = pathlib.Path("assets/data/orcid-peer-reviews.json")
URL = f"https://pub.orcid.org/v3.0/{ORCID}/peer-reviews"


def count_reviews(data):
    # API v3 groups reviews by venue, then by individual review identifier.
    # Multiple summaries in a subgroup are alternative records for the same review.
    if data["path"] != f"/{ORCID}/peer-reviews":
        raise ValueError("ORCID ID mismatch")
    groups = data["group"]
    if not isinstance(groups, list):
        raise ValueError("Invalid venue groups")
    count = 0
    seen = set()
    for group in groups:
        subgroups = group["peer-review-group"]
        if not isinstance(subgroups, list) or not subgroups:
            raise ValueError("Invalid review groups")
        for subgroup in subgroups:
            summaries = subgroup["peer-review-summary"]
            if not isinstance(summaries, list) or not summaries:
                raise ValueError("Invalid review summaries")
            codes = set()
            for summary in summaries:
                code = summary["put-code"]
                if type(code) is not int or code <= 0:
                    raise ValueError("Invalid review identifier")
                if summary["visibility"].lower() == "public":
                    codes.add(code)
            if codes and not codes.intersection(seen):
                count += 1
            seen.update(codes)
    return count


def main():
    try:
        request = urllib.request.Request(URL, headers={
            "Accept": "application/vnd.orcid+json",
            "User-Agent": "hadifadl.github.io public peer-review metrics",
        })
        with urllib.request.urlopen(request, timeout=40) as response:
            data = json.load(response)
        snapshot = {
            "orcid_id": ORCID,
            "count": count_reviews(data),
            "updated_at": datetime.datetime.now(datetime.timezone.utc).isoformat(timespec="seconds"),
            "source": "orcid-api",
        }
        DEST.parent.mkdir(parents=True, exist_ok=True)
        temp = DEST.with_suffix(".tmp")
        temp.write_text(json.dumps(snapshot, indent=2) + "\n", encoding="utf-8")
        temp.replace(DEST)
        print(f"ORCID public peer reviews: {snapshot['count']}")
    except urllib.error.HTTPError as exc:
        print(f"ORCID request failed (HTTP {exc.code}); keeping previous snapshot.", file=sys.stderr)
        return 1
    except Exception as exc:
        print(f"ORCID refresh failed ({type(exc).__name__}); keeping previous snapshot.", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
