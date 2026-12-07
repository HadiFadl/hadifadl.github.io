"""Refresh the public Google Scholar snapshot using API.SH. Never log secrets."""
import datetime
import json
import os
import pathlib
import sys
import urllib.error
import urllib.parse
import urllib.request

AUTHOR = "X-tjT_EAAAAJ"
DEST = pathlib.Path("assets/data/google-scholar-metrics.json")
API = "https://api.api.sh/google-scholar/v1/author"
# Verified mappings from the initial Scholar response and website publication IDs.
# Exact titles remain a conservative fallback for new publications.
DOIS = {
    "X-tjT_EAAAAJ:zYLM7Y9cAGgC": "10.1145/3603707",
    "X-tjT_EAAAAJ:ufrVoPGSRksC": "10.1145/3603706",
    "X-tjT_EAAAAJ:W7OEmFMy1HYC": "10.1109/imcet59736.2023.10368231",
    "X-tjT_EAAAAJ:_FxGoFyzp5QC": "10.1504/ijdmmm.2025.150987",
    "X-tjT_EAAAAJ:Y0pCki6q_DkC": "10.1109/imcet59736.2023.10368261",
    "X-tjT_EAAAAJ:Se3iqnhoufwC": "10.1109/menacomm69507.2026.11532938",
    "X-tjT_EAAAAJ:UebtZRa9Y70C": "10.1109/menacomm69507.2026.11532924",
    "X-tjT_EAAAAJ:LkGwnXOMwfcC": "10.1016/j.procs.2026.03.101",
    "X-tjT_EAAAAJ:WF5omc3nYNoC": "10.1109/menacomm62946.2025.10910992",
    "X-tjT_EAAAAJ:lSLTfruPkqcC": "10.48550/arxiv.2608.14765",
    "X-tjT_EAAAAJ:3fE2CSJIrl8C": "10.13140/rg.2.2.24319.98721",
    "X-tjT_EAAAAJ:kNdYIx-mwKoC": "10.2139/ssrn.7159578",
    "X-tjT_EAAAAJ:MXK_kJrjxJIC": "10.48550/arxiv.2606.13692",
    "X-tjT_EAAAAJ:2P1L_qKh6hAC": "10.1109/iconet71383.2026.11794620",
    "X-tjT_EAAAAJ:70eg2SAEIzsC": "10.1109/iconet71383.2026.11794683",
    "X-tjT_EAAAAJ:vV6vV6tmYwMC": "10.2139/ssrn.7318259",
    "X-tjT_EAAAAJ:KlAtU1dfN6UC": "10.2139/ssrn.7159518",
    "X-tjT_EAAAAJ:35N4QoGY0k4C": "10.2139/ssrn.7360141"
}

def integer(value):
    if type(value) is not int or value < 0:
        raise ValueError("Invalid count")
    return value

def timestamp(value):
    date = datetime.datetime.fromisoformat(value.replace("Z", "+00:00"))
    if date.tzinfo is None:
        raise ValueError("Missing timezone")
    return date

def snapshot(payload):
    if payload["user_id"] != AUTHOR:
        raise ValueError("Author ID mismatch")
    if payload["next_page"] is not None:
        raise ValueError("Incomplete publication list; pagination required")
    rows = payload["articles"]
    count = integer(payload["count"])
    if not isinstance(rows, list) or not rows or len(rows) != count:
        raise ValueError("Incomplete publication list")
    works, seen = [], set()
    for row in rows:
        ident, title = row["citation_id"], row["title"]
        if not isinstance(ident, str) or not ident.startswith(AUTHOR + ":") or ident in seen:
            raise ValueError("Invalid or duplicate citation ID")
        if not isinstance(title, str) or not title.strip():
            raise ValueError("Missing title")
        seen.add(ident)
        works.append({"id": ident, "doi": DOIS.get(ident), "title": title,
                      "citations": integer(row["cited_by"])})
    # The profile co-author list is not necessarily an exhaustive collaborator list.
    listed = payload.get("co_authors")
    coauthors = None
    if isinstance(listed, list):
        ids = {row["user_id"] for row in listed
               if isinstance(row, dict) and isinstance(row.get("user_id"), str)
               and row["user_id"] and row["user_id"] != AUTHOR}
        coauthors = len(ids) if all(isinstance(row, dict) and isinstance(row.get("user_id"), str)
                                    and row["user_id"] for row in listed) else None
    metrics = payload["metrics"]
    result = {"author_id": AUTHOR,
              "citations": integer(metrics["citations"]["all"]),
              "h_index": integer(metrics["h_index"]["all"]),
              "i10_index": integer(metrics["i10_index"]["all"]),
              "profile_entries": count,
              "coauthors": coauthors,
              "works": works,
              "updated_at": payload["fetched_at"]}
    timestamp(result["updated_at"])
    return result

def main():
    key = os.environ.get("APISH_API", "").strip()
    if not key:
        print("APISH_API repository secret is missing.", file=sys.stderr)
        return 1
    try:
        url = API + "?" + urllib.parse.urlencode({"user": AUTHOR})
        request = urllib.request.Request(url, headers={"x-api-key": key, "Accept": "application/json"})
        with urllib.request.urlopen(request, timeout=45) as response:
            data = snapshot(json.load(response))
        if DEST.exists():
            old = json.loads(DEST.read_text(encoding="utf-8"))
            if timestamp(data["updated_at"]) < timestamp(old["updated_at"]) or (timestamp(data["updated_at"]) == timestamp(old["updated_at"]) and "coauthors" in old):
                print("No newer Google Scholar snapshot; keeping existing data.")
                return 0
        DEST.parent.mkdir(parents=True, exist_ok=True)
        temp = DEST.with_suffix(".tmp")
        temp.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        temp.replace(DEST)
        print("Google Scholar snapshot refreshed successfully.")
    except urllib.error.HTTPError as exc:
        print(f"Google Scholar request failed (HTTP {exc.code}); keeping previous snapshot.", file=sys.stderr)
        return 1
    except Exception as exc:
        print(f"Google Scholar refresh failed ({type(exc).__name__}); keeping previous snapshot.", file=sys.stderr)
        return 1
    return 0

if __name__ == "__main__":
    sys.exit(main())
