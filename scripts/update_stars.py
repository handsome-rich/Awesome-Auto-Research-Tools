"""
Fetch latest GitHub star counts and re-sort README tables.

Usage:
    python scripts/update_stars.py          # dry-run, print changes
    python scripts/update_stars.py --apply  # write changes to files
"""

import os
import re
import sys
import time
from datetime import datetime, timezone, timedelta

# Fix Windows console encoding
if sys.platform == "win32":
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    sys.stderr.reconfigure(encoding="utf-8", errors="replace")

import requests

# ---------------------------------------------------------------------------
# Config
# ---------------------------------------------------------------------------

READMES = ["README.md", "README_CN.md"]
GITHUB_TOKEN = os.environ.get("GITHUB_TOKEN", "")
REPORT_FILE = os.environ.get("REPORT_FILE", "")  # where to write the projects that need a look
STAR_THRESHOLD = 500
API_BASE = "https://api.github.com/repos"
MAX_RATE_LIMIT_WAIT_SECONDS = 60

HEADERS = {"Accept": "application/vnd.github.v3+json"}
if GITHUB_TOKEN:
    HEADERS["Authorization"] = f"token {GITHUB_TOKEN}"

# ---------------------------------------------------------------------------
# GitHub API helpers
# ---------------------------------------------------------------------------

def get_repo(owner: str, repo: str) -> dict | None:
    """Return GitHub's record of the repository, or None on failure."""
    url = f"{API_BASE}/{owner}/{repo}"
    for attempt in range(3):
        try:
            resp = requests.get(url, headers=HEADERS, timeout=15)
        except requests.RequestException as exc:
            print(f"  WARNING: {owner}/{repo} request failed: {exc}")
            return None
        if resp.status_code == 200:
            return resp.json()
        if resp.status_code == 403:  # rate limit
            reset = int(resp.headers.get("X-RateLimit-Reset", 0))
            wait = max(reset - int(time.time()), 5)
            if wait > MAX_RATE_LIMIT_WAIT_SECONDS:
                print(
                    f"  WARNING: GitHub API rate limit for {owner}/{repo} "
                    f"resets in {wait}s; aborting instead of waiting."
                )
                return None
            print(f"  Rate limited, waiting {wait}s ...")
            time.sleep(wait)
            continue
        if resp.status_code == 404:
            print(f"  WARNING: {owner}/{repo} not found (404)")
            return None
        print(f"  WARNING: {owner}/{repo} returned {resp.status_code}")
        return None
    return None


def get_stars(owner: str, repo: str) -> int | None:
    """Return current star count, or None on failure."""
    record = get_repo(owner, repo)
    return record["stargazers_count"] if record else None


def attention_report(records: dict[str, dict]) -> str:
    """Return a Markdown list of the projects a maintainer should look at, or ""."""
    lines = []
    for key, record in records.items():
        # GitHub answers a renamed repository's old address with the new record.
        if record["full_name"].lower() != key.lower():
            lines.append(f"- `{key}` is now `{record['full_name']}`. Update its link and star badge.")
        if record["archived"]:
            lines.append(f"- `{key}` is archived.")
        if record["stargazers_count"] < STAR_THRESHOLD:
            # No exact count: it would make the report look new every week.
            lines.append(f"- `{key}` has fewer than {STAR_THRESHOLD} stars.")
    if not lines:
        return ""
    return "\n".join([
        "The weekly star update found projects that may need a change in both READMEs:",
        "",
        *lines,
        "",
        "Close this issue once you have decided. A new one opens only when the list changes.",
        "",
    ])

# ---------------------------------------------------------------------------
# README parsing
# ---------------------------------------------------------------------------

# Match table rows like:
# | [Name](https://github.com/owner/repo) | ![Stars](...) | ... |
ROW_RE = re.compile(
    r"^\|[^|]*\[.*?\]\(https://github\.com/([^/]+)/([^/)]+)\)"
)

DATE_RE = re.compile(
    r"(\*\*(?:📅\s*)?(?:Star counts last verified|Star 数据最后验证时间)[:：]\s*)(\d{4}-\d{2}-\d{2})(\*\*)"
)


def extract_repos_from_readme(path: str) -> list[tuple[str, str]]:
    """Return list of (owner, repo) found in table rows."""
    repos = []
    with open(path, encoding="utf-8") as f:
        for line in f:
            m = ROW_RE.match(line.strip())
            if m:
                owner, repo = m.group(1), m.group(2)
                if (owner, repo) not in repos:
                    repos.append((owner, repo))
    return repos


def sort_section_by_stars(lines: list[str], star_map: dict) -> list[str]:
    """
    Given the full file as a list of lines, find each markdown table and
    re-sort its data rows by star count (descending).
    Returns new list of lines.
    """
    result = []
    i = 0
    while i < len(lines):
        line = lines[i]
        # Detect table header row (starts with |)
        if line.startswith("|") and i + 1 < len(lines) and lines[i + 1].startswith("|--"):
            # Collect header + separator
            header = line
            separator = lines[i + 1]
            result.append(header)
            result.append(separator)
            i += 2

            # Collect data rows
            data_rows = []
            while i < len(lines) and lines[i].startswith("|"):
                data_rows.append(lines[i])
                i += 1

            # Sort by star count
            def row_star_key(row):
                m = ROW_RE.match(row.strip())
                if m:
                    key = f"{m.group(1)}/{m.group(2)}"
                    return star_map.get(key, 0)
                return 0

            data_rows.sort(key=row_star_key, reverse=True)
            result.extend(data_rows)
        else:
            result.append(line)
            i += 1

    return result


def update_date(lines: list[str], new_date: str) -> list[str]:
    """Update the 'last verified' date."""
    updated = []
    for line in lines:
        updated.append(DATE_RE.sub(rf"\g<1>{new_date}\g<3>", line))
    return updated


def set_github_output(changed: bool) -> None:
    """Expose whether README files changed to GitHub Actions."""
    github_output = os.environ.get("GITHUB_OUTPUT", "")
    if github_output:
        with open(github_output, "a", encoding="utf-8") as f:
            f.write(f"changed={'true' if changed else 'false'}\n")


# ---------------------------------------------------------------------------
# Main
# ---------------------------------------------------------------------------

def main() -> int:
    apply = "--apply" in sys.argv

    # 1. Collect all unique repos from both READMEs
    all_repos: list[tuple[str, str]] = []
    for readme in READMES:
        if os.path.exists(readme):
            for r in extract_repos_from_readme(readme):
                if r not in all_repos:
                    all_repos.append(r)

    print(f"Found {len(all_repos)} repos to check.\n")

    # 2. Fetch star counts
    records: dict[str, dict] = {}  # "owner/repo" -> GitHub's record
    failed_repos = []

    for owner, repo in all_repos:
        record = get_repo(owner, repo)
        key = f"{owner}/{repo}"
        if record is not None:
            records[key] = record
            print(f"  {key}: {record['stargazers_count']:,}")
        else:
            failed_repos.append(key)
            print(f"  {key}: FAILED")
        time.sleep(0.5)  # be polite

    # 3. Report
    print(f"\n{'='*60}")
    print(f"Total repos: {len(all_repos)}")
    report = attention_report(records)
    print(f"\n{report}")
    if REPORT_FILE:
        with open(REPORT_FILE, "w", encoding="utf-8") as f:
            f.write(report)

    if failed_repos:
        print("❌ Star update aborted because some repositories could not be checked:")
        for key in failed_repos:
            print(f"   {key}")
        print("README files and verification dates were left unchanged.")
        set_github_output(False)
        return 1

    # 4. Update READMEs
    star_map = {key: record["stargazers_count"] for key, record in records.items()}
    today = datetime.now(timezone(timedelta(hours=8))).strftime("%Y-%m-%d")
    changed = False

    for readme in READMES:
        if not os.path.exists(readme):
            continue

        with open(readme, encoding="utf-8") as f:
            original = f.read()
            lines = original.splitlines(keepends=True)

        # Re-sort tables
        lines = sort_section_by_stars(lines, star_map)
        # Update date
        lines = update_date(lines, today)

        new_content = "".join(lines)

        if new_content != original:
            changed = True
            print(f"📝 {readme}: changes detected")
            if apply:
                with open(readme, "w", encoding="utf-8") as f:
                    f.write(new_content)
                print(f"   ✅ Written.")
            else:
                print(f"   (dry-run, use --apply to write)")
        else:
            print(f"📝 {readme}: no changes needed")

    if not changed:
        print("\n✅ Everything up to date, no changes needed.")

    set_github_output(changed)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
