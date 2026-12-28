"""
Check the projects a pull request adds against the contributing rules.

Usage:
    python -m scripts.check_entries --base HEAD^1

Only rows that are new since --base are checked, so a project that has slipped
below the threshold never fails somebody else's pull request.
"""

import argparse
import os
import re
import subprocess
import sys
from collections.abc import Callable
from pathlib import Path
from typing import NamedTuple

from scripts.update_stars import READMES, STAR_THRESHOLD, get_stars

LINK_RE = re.compile(r"\[([^\]]+)\]\(([^)\s]+)\)")
# The same shape update_stars.ROW_RE needs: any other link would be listed but
# never get its star count refreshed.
REPO_RE = re.compile(r"https://github\.com/([\w.-]+)/([\w.-]+)")


class Row(NamedTuple):
    key: str  # what makes two rows the same project
    name: str
    repo: tuple[str, str] | None
    table: int | None  # position of its table, equal in both READMEs; None if outside one
    line: int


class Problem(NamedTuple):
    level: str  # "error" or "warning"
    path: str
    line: int
    message: str


def parse_rows(text: str) -> list[Row]:
    """Return every project row in the README, inside a Markdown table or not."""
    rows = []
    lines = text.splitlines()
    table = -1
    in_table = False
    for number, line in enumerate(lines, start=1):
        next_line = lines[number] if number < len(lines) else ""
        if not line.startswith("|"):
            in_table = False
        elif line.startswith("|--"):
            in_table = True
            table += 1
        elif in_table or not next_line.startswith("|--"):  # skip the table's header
            cell = line.split("|")[1].strip()
            link = LINK_RE.match(cell)
            name, url = link.groups() if link else (cell, "")
            repo = REPO_RE.fullmatch(url)
            # GitHub names ignore case, so Owner/Repo and owner/repo are one project.
            key = (url or cell).lower()
            rows.append(Row(key, name, repo and repo.groups(), table if in_table else None, number))
    return rows


def find_problems(
    base: dict[str, str],
    head: dict[str, str],
    get_stars: Callable[[str, str], int | None],
) -> list[Problem]:
    """Compare the READMEs (path -> text) and return problems with the new rows."""
    problems: dict[str, Problem] = {}  # by message: both READMEs share most problems
    stars_seen: dict[tuple[str, str], int | None] = {}

    def report(level: str, path: str, row: Row, message: str) -> None:
        problems.setdefault(message, Problem(level, path, row.line, message))

    def stars_of(row: Row) -> int | None:
        if row.repo is None:
            return None
        if row.repo not in stars_seen:
            stars_seen[row.repo] = get_stars(*row.repo)
        return stars_seen[row.repo]

    base_keys = {path: [row.key for row in parse_rows(text)] for path, text in base.items()}
    head_rows = {path: parse_rows(text) for path, text in head.items()}

    for path, rows in head_rows.items():
        keys = [row.key for row in rows]
        for index, row in enumerate(rows):
            if keys[:index].count(row.key) and keys.count(row.key) > base_keys[path].count(row.key):
                report("error", path, row, f"{row.name} is listed twice.")
            if row.key in base_keys[path]:
                continue

            if row.table is None:
                # Git can merge an old branch without conflict and drop its row here.
                report("error", path, row, f"{row.name} is outside its category's table.")

            for other_path, other_rows in head_rows.items():
                tables = [other.table for other in other_rows if other.key == row.key]
                if not tables:
                    report("error", path, row, f"{row.name} is missing from {other_path}. "
                           "Please add the same entry to both READMEs.")
                elif None not in (row.table, *tables) and row.table not in tables:
                    report("error", path, row, f"{row.name} is in different categories in "
                           f"{' and '.join(sorted(head_rows))}.")

            if row.repo is None:
                report("error", path, row, f"{row.name} must link to its GitHub repository, "
                       "as https://github.com/owner/repo.")
                continue
            stars = stars_of(row)
            if stars is None:
                report("error", path, row, f"{row.name}: could not read the star count of "
                       f"{'/'.join(row.repo)}. Check the link; if it is right, re-run this check.")
                continue
            if stars < STAR_THRESHOLD:
                report("error", path, row, f"{row.name} has {stars:,} stars; "
                       f"the list asks for {STAR_THRESHOLD}+.")
                continue
            if row.table is None:
                continue

            above = stars_of(rows[index - 1]) if index and rows[index - 1].table == row.table else None
            below = (
                stars_of(rows[index + 1])
                if index + 1 < len(rows) and rows[index + 1].table == row.table
                else None
            )
            if (above is not None and above < stars) or (below is not None and below > stars):
                # Not an error: the weekly star update re-sorts every table.
                report("warning", path, row, f"{row.name} ({stars:,} stars) is out of star order.")

    return list(problems.values())


def main() -> int:
    parser = argparse.ArgumentParser(description="Check the projects a pull request adds.")
    parser.add_argument("--base", required=True, help="git revision to compare with")
    args = parser.parse_args()

    base = {
        path: subprocess.run(
            ["git", "show", f"{args.base}:{path}"], check=True, capture_output=True, encoding="utf-8"
        ).stdout
        for path in READMES
    }
    head = {path: Path(path).read_text(encoding="utf-8") for path in READMES}

    problems = find_problems(base, head, get_stars)
    for problem in problems:
        if os.environ.get("GITHUB_ACTIONS"):
            message = problem.message.replace("%", "%25")
            print(f"::{problem.level} file={problem.path},line={problem.line}::{message}")
        else:
            print(f"{problem.path}:{problem.line}: {problem.level}: {problem.message}")
    if not problems:
        print("New entries follow the contributing rules.")
    return int(any(problem.level == "error" for problem in problems))


if __name__ == "__main__":
    sys.exit(main())
