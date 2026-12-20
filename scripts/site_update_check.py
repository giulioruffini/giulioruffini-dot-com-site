#!/usr/bin/env python3
"""Find papers and essays that www.giulioruffini.com does not list yet.

Compares the sources of the weekly update (site-update/README.md) with the site's
content (the publication list content/publications.json, the pages and the News list)
and with the record of what earlier runs saw (site-update/seen.json):

  * Calliope's public records (the JSON returned by the Calliope tools
    list_papers(visibility="public") and list_zenodo_dois), restricted to records
    with Ruffini among the authors and a concept DOI;
  * the Paper Fox research tracker (an .xlsx file), restricted to rows with Ruffini
    among the authors;
  * optionally OpenAlex (works by author A5048003361 published in the last N days)
    and the bioRxiv/medRxiv API (journal versions of preprints the site lists as
    preprints).

Prints a Markdown report. With --update, writes the current Calliope records and
the DOIs seen into site-update/seen.json; run that only after the site has been
edited, so that nothing is marked as seen before it is handled.

Standard library only. Network access is needed for --openalex and --preprints;
when a request fails the report names the URL so that it can be fetched another way.
"""

from __future__ import annotations

import argparse
import datetime as dt
import glob
import json
import re
import sys
import urllib.request
import xml.etree.ElementTree as ET
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SEEN = ROOT / "site-update" / "seen.json"
PUBLICATIONS = ROOT / "content" / "publications.json"
OPENALEX_AUTHOR = "A5048003361"
PREPRINT_PREFIXES = ("10.1101/", "10.64898/")
UA = "giulioruffini-site-update/1.0"


def norm(text: str) -> str:
    return re.sub(r"[^a-z0-9]+", " ", (text or "").lower()).strip()


def site_text() -> str:
    files = (
        glob.glob(str(ROOT / "content/**/*.md"), recursive=True)
        + [str(PUBLICATIONS)]  # the list behind /kt, /neuroscience and All Publications
        + glob.glob(str(ROOT / "src/**/*.tsx"), recursive=True)
        + glob.glob(str(ROOT / "public/blogs/*.html"))
    )
    return "\n".join(Path(f).read_text(errors="ignore") for f in files).lower()


def on_site(site: str, site_norm: str, dois=(), urls=(), title: str = "") -> str:
    """Return how an item is found on the site: 'doi', 'url', 'title' or ''."""
    for d in dois:
        if d and d.lower() in site:
            return "doi"
    for u in urls:
        if u and re.sub(r"^https?://", "", u.lower()).rstrip("/") in site:
            return "url"
    t = norm(title)
    if t and t[:60] in site_norm:
        return "title"
    return ""


def load_json(path: str):
    text = Path(path).read_text()
    data = json.loads(text)
    # A tool result saved to disk can be wrapped as [{"type": "text", "text": "..."}].
    if isinstance(data, list) and data and isinstance(data[0], dict) and "text" in data[0]:
        data = json.loads(data[0]["text"])
    return data


def read_xlsx(path: str, sheet_name: str = "Papers Tracker") -> list[dict]:
    ns = {
        "m": "http://schemas.openxmlformats.org/spreadsheetml/2006/main",
        "r": "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
        "rel": "http://schemas.openxmlformats.org/package/2006/relationships",
    }
    with zipfile.ZipFile(path) as z:
        shared = []
        if "xl/sharedStrings.xml" in z.namelist():
            for si in ET.fromstring(z.read("xl/sharedStrings.xml")).findall("m:si", ns):
                shared.append("".join(t.text or "" for t in si.iter(f"{{{ns['m']}}}t")))
        wb = ET.fromstring(z.read("xl/workbook.xml"))
        rels = ET.fromstring(z.read("xl/_rels/workbook.xml.rels"))
        targets = {r.get("Id"): r.get("Target") for r in rels.findall("rel:Relationship", ns)}
        sheets = wb.find("m:sheets", ns).findall("m:sheet", ns)
        sheet = next((s for s in sheets if s.get("name") == sheet_name), sheets[0])
        target = targets[sheet.get(f"{{{ns['r']}}}id")].lstrip("/")
        target = target if target.startswith("xl/") else "xl/" + target
        root = ET.fromstring(z.read(target))
    rows = []
    for row in root.iter(f"{{{ns['m']}}}row"):
        cells = {}
        for c in row.findall("m:c", ns):
            col = re.match(r"[A-Z]+", c.get("r")).group(0)
            kind, v = c.get("t"), c.find("m:v", ns)
            if kind == "s" and v is not None:
                val = shared[int(v.text)]
            elif kind == "inlineStr":
                val = "".join(t.text or "" for t in c.iter(f"{{{ns['m']}}}t"))
            else:
                val = v.text if v is not None else None
            cells[col] = val
        rows.append(cells)
    if not rows:
        return []
    header = rows[0]
    return [{header[k]: v for k, v in r.items() if k in header} for r in rows[1:]]


def fetch_json(url: str):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=30) as resp:
        return json.load(resp)


def calliope_records(papers_path: str, dois_path: str | None) -> dict:
    papers = load_json(papers_path)
    items = papers["items"] if isinstance(papers, dict) else papers
    zen = {}
    if dois_path:
        z = load_json(dois_path)
        zen = {i["wp_number"]: i for i in (z["items"] if isinstance(z, dict) else z)}
    out = {}
    for it in items:
        if it.get("visibility") != "public" or it.get("withdrawn") or it.get("deprecated"):
            continue
        names = [a.get("full_name", "") for a in it.get("authors", [])]
        if not any("Ruffini" in n for n in names):
            continue
        z = zen.get(it["wp_number"], {})
        concept = it.get("zenodo_concept_doi") or z.get("concept_doi")
        if not concept:
            continue  # not deposited yet; look again next week
        out[it["wp_number"]] = {
            "title": it.get("title"),
            "kind": it.get("kind"),
            "category": it.get("category"),
            "authors": names,
            "concept_doi": concept,
            "version_doi": z.get("version_doi"),
            "version": z.get("version_semver"),
            "publication_url": it.get("publication_url"),
            "preprint_url": it.get("preprint_url"),
            "current_doi": it.get("current_doi"),
            "current_venue": it.get("current_venue"),
            "code_repo_url": it.get("code_repo_url"),
        }
    return out


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--calliope", required=True, help="JSON from list_papers(visibility='public', limit=500)")
    ap.add_argument("--zenodo", help="JSON from list_zenodo_dois()")
    ap.add_argument("--paperfox", help="Paper Fox research tracker (.xlsx)")
    ap.add_argument("--openalex", type=int, metavar="DAYS", help="also check OpenAlex for works of the last DAYS days")
    ap.add_argument("--preprints", action="store_true", help="also ask bioRxiv/medRxiv for journal versions of listed preprints")
    ap.add_argument("--update", action="store_true", help="record everything checked as seen")
    args = ap.parse_args()

    site = site_text()
    site_n = norm(site)
    seen = json.loads(SEEN.read_text()) if SEEN.exists() else {"calliope": {}, "dois": []}
    seen_dois = {d.lower() for d in seen.get("dois", [])}
    report: list[str] = []
    new_dois: set[str] = set()

    # Calliope: new public records and changes to records seen before.
    cal = calliope_records(args.calliope, args.zenodo)
    lines = []
    for wp, rec in sorted(cal.items()):
        old = seen["calliope"].get(wp)
        where = on_site(site, site_n, [rec["concept_doi"], rec["version_doi"], rec["current_doi"]],
                        [rec["publication_url"]], rec["title"])
        if old is None:
            lines.append(f"- NEW {wp} ({rec['kind']}): {rec['title']} | concept {rec['concept_doi']}, "
                         f"version {rec['version'] or '-'} | authors: {', '.join(rec['authors'])} | "
                         f"on site: {where or 'no'}")
            continue
        changes = [f"{k}: {old.get(k)!r} -> {rec[k]!r}" for k in
                   ("title", "version_doi", "version", "publication_url", "current_doi", "current_venue", "code_repo_url")
                   if old.get(k) != rec[k]]
        if changes:
            lines.append(f"- CHANGED {wp} ({rec['kind']}): {rec['title']} | " + "; ".join(changes)
                         + f" | on site: {where or 'no'}")
    for wp in sorted(set(seen["calliope"]) - set(cal)):
        lines.append(f"- NO LONGER PUBLIC {wp}: {seen['calliope'][wp].get('title')} (report to Giulio; do not remove it from the site)")
    report.append("## Calliope\n\n" + ("\n".join(lines) if lines else "No new or changed public records."))

    # Paper Fox research tracker: rows with Ruffini among the authors.
    if args.paperfox:
        lines = []
        for row in read_xlsx(args.paperfox):
            if "Ruffini" not in str(row.get("Authors") or ""):
                continue
            doi = str(row.get("DOI") or "").strip().lower()
            if doi:
                new_dois.add(doi)
            if not doi or doi in seen_dois:
                continue
            where = on_site(site, site_n, [doi], [], row.get("Title") or "")
            if where != "doi":
                lines.append(f"- {row.get('Year')} | {row.get('Title')} | {row.get('Journal')} | doi {doi} | "
                             f"on site: {where or 'no'}" + (" (title only: a journal version of a listed preprint?)" if where == "title" else ""))
        report.append("## Paper Fox\n\n" + ("\n".join(lines) if lines else "No new rows with Ruffini among the authors."))

    # OpenAlex: works of the last N days.
    if args.openalex:
        since = (dt.date.today() - dt.timedelta(days=args.openalex)).isoformat()
        url = (f"https://api.openalex.org/works?filter=author.id:{OPENALEX_AUTHOR},"
               f"from_publication_date:{since}&per-page=100&sort=publication_date:desc")
        lines = []
        try:
            works = fetch_json(url)["results"]
            for w in works:
                doi = (w.get("doi") or "").replace("https://doi.org/", "").lower()
                if doi:
                    new_dois.add(doi)
                if not doi or doi in seen_dois or doi.startswith("10.5281/"):
                    continue
                where = on_site(site, site_n, [doi], [], w.get("title") or "")
                if where != "doi":
                    venue = ((w.get("primary_location") or {}).get("source") or {}).get("display_name")
                    lines.append(f"- {w.get('publication_date')} | {w.get('title')} | {venue} | {w.get('type')} | doi {doi} | "
                                 f"on site: {where or 'no'}" + (" (title only: a journal version of a listed preprint?)" if where == "title" else ""))
            report.append(f"## OpenAlex (since {since})\n\n" + ("\n".join(lines) if lines else "Nothing new."))
        except Exception as exc:  # network refused in some sandboxes
            report.append(f"## OpenAlex\n\nRequest failed ({exc}). Fetch this URL another way: {url}")

    # bioRxiv/medRxiv: journal versions of preprints that the site lists as preprints.
    if args.preprints:
        # A record is listed as a preprint when its main link (or the one /kt shows) is a preprint address.
        primary = set()
        for rec in json.loads(PUBLICATIONS.read_text()):
            for link in (rec.get("link"), (rec.get("kt") or {}).get("link")):
                m2 = re.search(r"(10\.(?:1101|64898)/[0-9.]+[0-9])", link or "")
                if m2:
                    primary.add(m2.group(1))
        this_year = dt.date.today().year
        recent = sorted(d for d in primary if re.search(r"/(20\d\d)\.", d) and int(re.search(r"/(20\d\d)\.", d).group(1)) >= this_year - 2)
        lines, failed = [], []
        for doi in recent:
            hit = None
            for server in ("biorxiv", "medrxiv"):
                url = f"https://api.biorxiv.org/details/{server}/{doi}"
                try:
                    coll = fetch_json(url).get("collection") or []
                except Exception:
                    failed.append(url)
                    continue
                if coll:
                    hit = coll[-1]
                    break
            if hit and hit.get("published") not in (None, "", "NA"):
                pub = hit["published"].lower()
                if pub not in site:
                    lines.append(f"- {doi} ({hit.get('title')}) is published as doi {pub}; the site lists only the preprint")
        msg = "\n".join(lines) if lines else "No listed preprint has a new journal version."
        if failed:
            msg += "\n\nRequests that failed (check them another way):\n" + "\n".join(f"- {u}" for u in failed)
        report.append(f"## Preprints checked ({len(recent)} since {this_year - 2})\n\n" + msg)

    print("\n\n".join(report))

    if args.update:
        seen["calliope"] = {wp: {k: v for k, v in rec.items() if k != "authors"} for wp, rec in cal.items()}
        seen["dois"] = sorted((seen_dois | new_dois) - {""})
        seen["updated"] = dt.date.today().isoformat()
        SEEN.write_text(json.dumps(seen, indent=1, ensure_ascii=False, sort_keys=True) + "\n")
        print(f"\nRecorded {len(seen['calliope'])} Calliope records and {len(seen['dois'])} DOIs in {SEEN.relative_to(ROOT)}.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
