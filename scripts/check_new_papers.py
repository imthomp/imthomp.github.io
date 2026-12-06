"""Weekly check: are there papers by Isaac M. Thompson that the site doesn't list yet?

Sources: Semantic Scholar author profile, and arXiv papers co-authored with Eric K. Ringger.
Opens one GitHub issue per new paper (no PR: the site text is generated from a private portfolio file).
Usage: python scripts/check_new_papers.py [--dry-run]
"""

import json
import re
import subprocess
import sys
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path

S2_AUTHOR = "2526249256"  # Semantic Scholar profile for Isaac M. Thompson
ARXIV_QUERY = 'au:"Thompson, Isaac" AND au:Ringger'
UA = {"User-Agent": "site-new-paper-check/1.0"}
ROOT = Path(__file__).resolve().parents[1]


def norm(title: str) -> str:
    return re.sub(r"[^a-z0-9]+", " ", title.lower()).strip()


def known_titles() -> list[str]:
    text = (ROOT / "src/data/publications.ts").read_text()
    return [norm(t) for t in re.findall(r'^\s*title: "(.*)",$', text, re.M)]


def is_known(title: str, known: list[str]) -> bool:
    """Match on the full title or on the part before the colon (titles get subtitles changed)."""
    n, head = norm(title), norm(title.split(":")[0])
    return any(n == k or (head and k.startswith(head)) for k in known)


def fetch(url: str) -> bytes:
    with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60) as r:
        return r.read()


def semantic_scholar() -> list[dict]:
    url = f"https://api.semanticscholar.org/graph/v1/author/{S2_AUTHOR}/papers?fields=title,year,venue,url,externalIds&limit=100"
    out = []
    for p in json.loads(fetch(url))["data"]:
        ext = p.get("externalIds") or {}
        link = f"https://aclanthology.org/{ext['ACL']}/" if ext.get("ACL") else p.get("url")
        out.append(
            {
                "title": p["title"],
                "year": p.get("year"),
                "venue": p.get("venue") or "",
                "url": link,
                "source": "Semantic Scholar",
            }
        )
    return out


def arxiv() -> list[dict]:
    url = "http://export.arxiv.org/api/query?" + urllib.parse.urlencode(
        {"search_query": ARXIV_QUERY, "max_results": 50}
    )
    ns = {"a": "http://www.w3.org/2005/Atom"}
    out = []
    for e in ET.fromstring(fetch(url)).findall("a:entry", ns):
        title = " ".join(e.findtext("a:title", "", ns).split())
        out.append(
            {
                "title": title,
                "year": e.findtext("a:published", "", ns)[:4],
                "venue": "arXiv",
                "url": e.findtext("a:id", "", ns),
                "source": "arXiv",
            }
        )
    return out


def open_issue_titles() -> set[str]:
    out = subprocess.run(
        ["gh", "issue", "list", "--state", "all", "--label", "new-paper", "--json", "title", "--limit", "200"],
        capture_output=True,
        text=True,
        check=True,
    ).stdout
    return {i["title"] for i in json.loads(out)}


def main(dry_run: bool) -> int:
    known = known_titles()
    found, errors = [], []
    for source in (semantic_scholar, arxiv):
        try:
            found += source()
        except Exception as e:  # one source being down shouldn't hide the other
            errors.append(f"{source.__name__}: {e}")
    new = {}
    for p in found:
        if not is_known(p["title"], known):
            new.setdefault(norm(p["title"]), p)
    for e in errors:
        print("WARNING", e, file=sys.stderr)
    print(f"{len(found)} papers found, {len(new)} not on the site")
    if not new:
        return 0
    existing = set() if dry_run else open_issue_titles()
    for p in new.values():
        title = f"New paper to add: {p['title']}"
        print("-", title, p["url"])
        if dry_run or title in existing:
            continue
        body = (
            f"Found by the weekly check ({p['source']}): {p['url']}\n\nVenue: {p['venue']} ({p['year']})\n\n"
            "Add it to `portfolio.yaml` in the private research-hq repo, then run `scripts/sync_site.py` there. "
            "Don't edit `src/data/publications.ts` by hand."
        )
        subprocess.run(["gh", "issue", "create", "--title", title, "--body", body, "--label", "new-paper"], check=True)
    return 0


if __name__ == "__main__":
    sys.exit(main("--dry-run" in sys.argv))
