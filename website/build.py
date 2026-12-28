"""
Turn README.md and README_CN.md into the website.

Usage:
    python website/build.py OUT                              # relative links, for a local look
    python website/build.py OUT --url https://example.org/x/ # the live site

The READMEs are the only place anyone edits. Star counts and last commits are read from
GitHub (GITHUB_TOKEN is required) or, with --data, from a file saved by an earlier run.
"""

import argparse
import datetime as dt
import html
import json
import os
import re
import shutil
from pathlib import Path
from typing import NamedTuple
from urllib.parse import urlsplit

HERE = Path(__file__).parent
ROOT = HERE.parent
REPO = "handsome-rich/Awesome-Auto-Research-Tools"
NAME = "Awesome Auto Research"


class Category(NamedTuple):
    slug: str
    tab: dict[str, str]
    heading: dict[str, str]


# In README order. The slug is the page's address, so changing one breaks links to it.
CATEGORIES = [
    Category("autonomous-research", {"en": "Autonomous", "zh": "自主研究"},
             {"en": "Autonomous research systems", "zh": "自主研究系统"}),
    Category("deep-research", {"en": "Deep research", "zh": "深度调研"},
             {"en": "Deep research tools", "zh": "深度调研工具"}),
    Category("experiments", {"en": "Experiments", "zh": "代码与实验"},
             {"en": "Code and experiment tools", "zh": "代码与实验工具"}),
    Category("academic-writing", {"en": "Writing", "zh": "学术写作"},
             {"en": "Academic writing tools", "zh": "学术写作工具"}),
    Category("research-skills", {"en": "Skills", "zh": "Skills"},
             {"en": "Agent skills for research", "zh": "科研 Skills 合集"}),
    Category("awesome-lists", {"en": "Lists", "zh": "合集"},
             {"en": "Awesome lists and surveys", "zh": "Awesome 合集与综述"}),
]

TEXT = {
    "en": {
        "lang": "en", "heading": "Open-source tools that automate research",
        "intro": "{n} projects, from literature review to finished paper.",
        "all": "All", "tabs": "Categories",
        "search": "Search tools, models, labs", "works": "Works with", "built": "Built with",
        "model": "Any model", "local": "Local models", "sort": "Sort", "stars": "Most stars",
        "date": "Latest commit", "name": "Name", "count": "{n} projects", "one": "1 project",
        "paper": "Paper", "updated": "Updated {d}", "archived": "Archived", "details": "Details",
        "none": "No tools match", "clear": "Clear search", "other": "中文", "skip": "Skip to the list",
        "theme": "Light or dark", "motion": "Play or pause motion", "legend": "Star size shows GitHub stars",
        "rule": "To be listed, a project needs 500+ GitHub stars, has to be open source, and has to be "
                "directly about automating research.",
        "add": "Suggest a project", "checked": "Stars checked {d}",
    },
    "zh": {
        "lang": "zh-CN", "heading": "自动化科研的开源工具",
        "intro": "{n} 个项目，从文献综述到论文成稿。",
        "all": "全部", "tabs": "分类",
        "search": "搜索工具、模型、机构", "works": "接入", "built": "工具",
        "model": "任意模型", "local": "本地模型", "sort": "排序", "stars": "Star 最多",
        "date": "最近提交", "name": "名称", "count": "{n} 个项目", "one": "1 个项目",
        "paper": "论文", "updated": "{d} 更新", "archived": "已归档", "details": "详情",
        "none": "没有匹配的工具", "clear": "清除搜索", "other": "English", "skip": "跳到列表",
        "theme": "浅色或深色", "motion": "播放或暂停动画", "legend": "星星越大，GitHub star 越多",
        "rule": "收录标准：500+ GitHub stars，开源，并且与自动化科研直接相关。",
        "add": "推荐项目", "checked": "Star 数更新于 {d}",
    },
}

# "Works with" filter: what a project's LLM APIs cell has to mention. LiteLLM reaches all of them.
MODELS = {
    "claude": r"claude|anthropic|litellm",
    "openai": r"openai|codex|gpt|litellm",
    "gemini": r"gemini|litellm",
    "deepseek": r"deepseek|litellm",
    "local": r"ollama|vllm|llama|lm studio|local|open-weight|self-hosted|litellm",
}
MODEL_NAMES = {"claude": "Claude", "openai": "OpenAI", "gemini": "Gemini", "deepseek": "DeepSeek"}

ROW_RE = re.compile(r"\| \[([^\]]+)\]\(https://github\.com/([^)]+)\)")
VENUE_RE = re.compile(r"((?:Nature|Science|NeurIPS|ICLR|ICML|EMNLP|NAACL|ACL|COLM|NEJM AI)[^.。]*)[.。]\s*")


# ---------------------------------------------------------------------------
# README -> projects
# ---------------------------------------------------------------------------

def parse(text: str) -> list[dict]:
    """Return the README's categories, each with its intro line and its projects."""
    categories, current = [], None
    for line in text.splitlines():
        if line.startswith("## "):
            current = {"intro": "", "projects": []}
        elif current is None:
            continue
        elif line.startswith("> ") and not current["intro"]:
            current["intro"] = line[2:].strip()
        elif match := ROW_RE.match(line):
            if not current["projects"]:
                categories.append(current)
            cells = [cell.strip() for cell in line.strip().strip("|").split(" | ")]
            links = re.findall(r"\[\[([^\]]+)\]\]\(([^)]+)\)", cells[1])
            tools, works = "", ""
            if len(cells) > 2:
                tools, works = (re.sub(r"<b>[^<]*</b>", "", part).strip() for part in cells[2].split("<br>")[:2])
            current["projects"].append({
                "name": match[1], "repo": match[2], "lab": "", "venue": "",
                "about": re.sub(r"\s*\[\[[^\]]+\]\]\([^)]+\)", "", cells[1]).strip(),
                "paper": links[0] if links else None, "tools": tools, "works": works,
            })
    return categories


def split_leads(en: list[dict], zh: list[dict]) -> None:
    """Move the lab and the venue out of the descriptions of both languages.

    Only the Chinese README marks the lab ("斯坦福出品。"), so it tells which English
    descriptions open with one.
    """
    for ours, theirs in zip(en, zh, strict=True):
        for e, z in zip(ours["projects"], theirs["projects"], strict=True):
            if e["repo"] != z["repo"]:
                raise ValueError(f"The READMEs disagree: {e['repo']} and {z['repo']} are in the same place.")
            if match := re.match(r"([^。，]+?)\s*出品(?:。|的)", z["about"]):
                z["lab"], z["about"] = match[1], z["about"][match.end():]
                e["lab"], e["about"] = e["about"].removeprefix("By ").split(". ", 1)
            for project in (e, z):
                if match := VENUE_RE.match(project["about"]):
                    project["venue"], project["about"] = match[1], project["about"][match.end():]
                project["about"] = project["about"][:1].upper() + project["about"][1:]


# ---------------------------------------------------------------------------
# GitHub
# ---------------------------------------------------------------------------

def fetch(repos: list[str]) -> dict:
    """Read every project's numbers from GitHub in one request."""
    import requests

    fields = "stargazerCount isArchived defaultBranchRef{target{...on Commit{committedDate}}}"
    parts = ["{alias}:repository(owner:{owner},name:{name}){{{fields}}}".format(
        alias=f"r{i}", owner=json.dumps(repo.split("/")[0]), name=json.dumps(repo.split("/")[1]), fields=fields,
    ) for i, repo in enumerate([REPO, *repos])]
    response = requests.post(
        "https://api.github.com/graphql", json={"query": "{" + "".join(parts) + "}"}, timeout=60,
        headers={"Authorization": f"Bearer {os.environ['GITHUB_TOKEN']}"},
    )
    response.raise_for_status()
    answer = response.json()
    if answer.get("errors"):
        raise RuntimeError("; ".join(error["message"] for error in answer["errors"]))
    numbers = [{
        "stars": record["stargazerCount"], "archived": record["isArchived"],
        "commit": record["defaultBranchRef"]["target"]["committedDate"][:10],
    } for record in answer["data"].values()]
    return {"checked": dt.date.today().isoformat(), "stars": numbers[0]["stars"],
            "projects": dict(zip(repos, numbers[1:], strict=True))}


# ---------------------------------------------------------------------------
# HTML
# ---------------------------------------------------------------------------

# Line icons on a 32 px grid. The category icons are the constellations of the star map in small.
STAR = "M16 2l3.2 10.8L30 16l-10.8 3.2L16 30l-3.2-10.8L2 16l10.8-3.2z"
ICONS = {
    "all": '<path class="f" d="M12 4l2.4 7.6L22 14l-7.6 2.4L12 24l-2.4-7.6L2 14l7.6-2.4z"/>'
           '<path class="f" d="M25 18l1.3 3.7L30 23l-3.7 1.3L25 28l-1.3-3.7L20 23l3.7-1.3z"/>',
    "autonomous-research": '<path d="M7 11h18v13H7zM16 11V5M7 17H4M25 17h3"/>'
                           '<circle class="f" cx="16" cy="4.5" r="2.5"/><circle class="f" cx="12" cy="17" r="1.8"/>'
                           '<circle class="f" cx="20" cy="17" r="1.8"/>',
    "deep-research": '<circle cx="13" cy="13" r="8.5"/><path d="M19.2 19.2L27 27"/>'
                     '<circle class="f" cx="27" cy="27" r="2.3"/><circle class="f" cx="7" cy="7" r="2"/>',
    "experiments": '<path d="M12.5 5v8L5.5 26h21l-7-13V5M9 19.5h14M10.5 5h11"/>'
                   '<circle class="f" cx="26.5" cy="26" r="2.3"/><circle class="f" cx="5.5" cy="26" r="2"/>',
    "academic-writing": '<path d="M4 28l3-9L21 5l6 6-14 14-9 3zM7 19l6 6"/>'
                        '<circle class="f" cx="4.5" cy="27.5" r="2.3"/><circle class="f" cx="27" cy="11" r="2"/>',
    "research-skills": '<g transform="rotate(-38 16 16)"><path d="M12.8 1.8v5.4a3.2 3.2 0 006.4 0V1.8a7.4 7.4 0 010 12.6V26'
                       'a3.2 3.2 0 01-6.4 0V14.4a7.4 7.4 0 010-12.6z"/><circle class="f" cx="16" cy="25.8" r="1.6"/></g>',
    "awesome-lists": '<circle cx="16" cy="16" r="12"/><path d="M20.6 7.6l-1.8 11.2-7.4 5.6 1.8-11.2z"/>'
                     '<circle class="f" cx="20.8" cy="7.4" r="2"/><circle class="f" cx="16" cy="16" r="1.6"/>',
    "find": '<circle cx="14" cy="14" r="9"/><path d="M20.8 20.8L28 28"/>',
    "paper": '<path d="M8 4h11l6 6v18H8zM19 4v6h6M12.5 17h7M12.5 22h7"/>',
    "more": '<path d="M8 12l8 8 8-8"/>',
    "star": f'<path class="f" d="{STAR}"/>',
    "motion": '<path class="f play" d="M10 6l16 10-16 10z"/><path class="f pause" d="M9 7h5v18H9zM18 7h5v18h-5z"/>',
    "theme": '<circle cx="16" cy="16" r="11"/><path class="f" d="M16 5a11 11 0 000 22z"/>',
}


def icon(name: str) -> str:
    return f'<svg viewBox="0 0 32 32" aria-hidden="true">{ICONS[name]}</svg>'


def inline(text: str) -> str:
    """Escape Markdown text, keeping its `code` and its links."""
    text = html.escape(text.replace("**", "").strip(), quote=False)
    text = re.sub(r"`([^`]+)`", r"<code>\1</code>", text)
    return re.sub(r"\[([^\]]+)\]\((https://[^)\s\"]+)\)", r'<a href="\2">\1</a>', text)


def script_json(value: dict) -> str:
    """JSON that cannot end the <script> it is in."""
    return json.dumps(value, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")


def project_id(repo: str) -> str:
    return re.sub(r"[^a-z0-9]+", "-", repo.lower()).strip("-")


def render_row(project: dict, works_en: str, category: Category, category_link: str, numbers: dict, lang: str) -> str:
    t = TEXT[lang]
    models = " ".join(key for key, pattern in MODELS.items() if re.search(pattern, works_en, re.I))
    commit = dt.date.fromisoformat(numbers["commit"])
    when = f"{commit:%b %Y}" if lang == "en" else f"{commit:%Y-%m}"
    state = (f'<span class="off">{t["archived"]}</span>' if numbers["archived"] else
             f'<time datetime="{commit}">{t["updated"].format(d=when)}</time>')

    credit = [f'<a class="kind" href="{category_link}">{category.tab[lang]}</a>'] if category_link else []
    if project["lab"]:
        credit.append(f'<span>{html.escape(project["lab"])}</span>')
    if project["paper"]:
        label, url = project["paper"]
        # "[[AutoAgent paper]]" names somebody else's paper, so that wording stays.
        label = project["venue"] or (t["paper"] if label in ("paper", "论文") else label)
        credit.append(f'<a href="{html.escape(url)}">{icon("paper")}{html.escape(label)}</a>')
    elif project["venue"]:
        credit.append(f'<span>{html.escape(project["venue"])}</span>')

    works = f'<p class="works"><b>{t["works"]}</b> {inline(project["works"])}</p>' if project["works"] else ""
    built = f'<p class="built"><b>{t["built"]}</b> {inline(project["tools"])}</p>' if project["tools"] else ""
    more = (f'<button type="button" aria-expanded="false" aria-label="{t["details"]}">{icon("more")}</button>'
            if built else "")
    return f'''<li id="{project_id(project["repo"])}" data-category="{category.slug}" data-stars="{numbers["stars"]}" \
data-date="{commit}" data-models="{models}">
<div class="head"><h2><a href="https://github.com/{project["repo"]}">{html.escape(project["name"])}</a></h2>\
{f'<p>{"".join(credit)}</p>' if credit else ""}</div>
<p class="stars">{numbers["stars"]:,}{icon("star")}</p>
<p class="about">{inline(project["about"])}</p>
<div class="meta">{works}{state}{more}</div>
{f'<div class="fold"><div>{built}</div></div>' if built else ""}
</li>'''


def render_page(lang: str, chosen: Category | None, categories: list[dict], works_en: dict, data: dict,
                url: str) -> str:
    """Return one page: the home page, or the page of the chosen category."""
    t = TEXT[lang]
    other = "en" if lang == "zh" else "zh"
    depth = (lang == "zh") + (chosen is not None)
    base = urlsplit(url).path if url else "../" * depth
    total = sum(len(category["projects"]) for category in categories)

    def path(language: str, category: Category | None) -> str:
        return ("zh/" if language == "zh" else "") + (f"{category.slug}/" if category else "")

    def link(language: str, category: Category | None) -> str:
        return base + path(language, category) + ("" if url else "index.html")

    if chosen is None:
        heading, intro = t["heading"], t["intro"].format(n=total)
    else:
        heading, intro = chosen.heading[lang], categories[CATEGORIES.index(chosen)]["intro"]

    def tab(category: Category | None, count: int, label: str, page_heading: str, page_intro: str) -> str:
        current = ' aria-current="page"' if category is chosen else ""
        slug = category.slug if category else "all"
        return (f'<a href="{link(lang, category)}" data-category="{slug if category else ""}" '
                f'data-heading="{html.escape(page_heading)}" data-intro="{html.escape(page_intro)}"{current}>'
                f'{icon(slug)}<span>{html.escape(label)}</span><i>{count}</i></a>')

    tabs = [tab(None, total, t["all"], t["heading"], t["intro"].format(n=total))]
    shown, sky = [], []
    for category, content in zip(CATEGORIES, categories, strict=True):
        tabs.append(tab(category, len(content["projects"]), category.tab[lang], category.heading[lang],
                        content["intro"]))
        for project in content["projects"]:
            numbers = data["projects"][project["repo"]]
            sky.append([project_id(project["repo"]), project["name"], CATEGORIES.index(category), numbers["stars"]])
            if chosen in (None, category):
                shown.append((numbers["stars"], category, project, numbers))
    shown.sort(key=lambda entry: -entry[0])
    rows = "\n".join(render_row(project, works_en[project["repo"]], category,
                                "" if chosen else link(lang, category), numbers, lang)
                     for _, category, project, numbers in shown)

    models = "".join(f'<option value="{key}">{MODEL_NAMES.get(key, t["local"])}</option>' for key in MODELS)
    checked = dt.date.fromisoformat(data["checked"])
    checked_text = f"{checked.day} {checked:%b %Y}" if lang == "en" else checked.isoformat()
    contributing = "blob/main/README_CN.md#-贡献指南" if lang == "zh" else "#-contributing"

    head = ""
    if url:
        here = url + path(lang, chosen)
        items = [{"@type": "ListItem", "position": i, "name": project["name"],
                  "url": f"https://github.com/{project['repo']}"} for i, (_, _, project, _) in enumerate(shown, 1)]
        schema = {"@context": "https://schema.org", "@type": "ItemList", "name": heading, "description": intro,
                  "url": here, "numberOfItems": len(items), "itemListElement": items}
        head = f'''<link rel="canonical" href="{here}">
<link rel="alternate" hreflang="en" href="{url + path("en", chosen)}">
<link rel="alternate" hreflang="zh" href="{url + path("zh", chosen)}">
<link rel="alternate" hreflang="x-default" href="{url + path("en", chosen)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="{NAME}">
<meta property="og:title" content="{html.escape(heading)}">
<meta property="og:description" content="{html.escape(intro)}">
<meta property="og:url" content="{here}">
<meta property="og:image" content="{url}assets/share.jpg">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">{script_json(schema)}</script>
'''
    stars = {"names": [category.tab[lang] for category in CATEGORIES], "projects": sky}
    return f'''<!DOCTYPE html>
<html lang="{t["lang"]}">
<head>
<meta charset="utf-8">
<title>{html.escape(heading)} · {NAME}</title>
<meta name="description" content="{html.escape(intro)}">
<meta name="viewport" content="width=device-width, initial-scale=1">
{head}<link rel="icon" type="image/svg+xml" href="{base}assets/icon.svg">
<link rel="preload" href="{base}assets/mona-sans.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="{base}assets/site.css">
<script>
{{
  const root = document.documentElement; let saved = {{}}; try {{ saved = localStorage; }} catch {{}}
  if (saved.theme) root.dataset.theme = saved.theme;
  root.dataset.motion = saved.motion || (matchMedia('(prefers-reduced-motion: reduce)').matches ? 'off' : 'on');
}}
</script>
</head>
<body data-category="{chosen.slug if chosen else ""}"{" data-live" if url else ""}>
<a class="skip" href="#list">{t["skip"]}</a>
<div class="sky" aria-hidden="true">
<canvas class="back"></canvas><canvas class="map"></canvas>
<div class="robot"><i></i><img class="bulb" src="{base}assets/bulb.webp" width="196" height="190" alt=""><img src="{base}assets/robot.webp" width="701" height="540" alt=""></div>
<p class="legend">{t["legend"]}</p>
<div class="card" hidden><b></b><span></span><p></p></div>
</div>
<nav class="links">
<a href="https://github.com/{REPO}">GitHub <span>{icon("star")}{data["stars"]:,}</span></a>
<a href="{link(other, chosen)}" lang="{TEXT[other]["lang"]}">{t["other"]}</a>
<button type="button" class="motion" aria-label="{t["motion"]}" title="{t["motion"]}">{icon("motion")}</button>
<button type="button" class="theme" aria-label="{t["theme"]}" title="{t["theme"]}">{icon("theme")}</button>
</nav>
<div class="column">
<header>
<a class="name" href="{link(lang, None)}">{icon("star")}{NAME}</a>
<h1>{html.escape(heading)}</h1>
<p>{html.escape(intro)}</p>
</header>
<div class="bar">
<label class="find">{icon("find")}<input type="search" placeholder="{t["search"]}" aria-label="{t["search"]}" autocomplete="off" spellcheck="false"><kbd>/</kbd></label>
<nav class="tabs" aria-label="{t["tabs"]}">{"".join(tabs)}</nav>
</div>
<div class="tools">
<p role="status" data-many="{t["count"]}" data-one="{t["one"]}">{t["count"].format(n=len(shown))}</p>
<label><span>{t["works"]}</span><select class="model"><option value="">{t["model"]}</option>{models}</select></label>
<label><span>{t["sort"]}</span><select class="sort"><option value="stars">{t["stars"]}</option><option value="date">{t["date"]}</option><option value="name">{t["name"]}</option></select></label>
</div>
<main>
<ol id="list">
{rows}
</ol>
<div class="none" hidden><p>{t["none"]} <q></q></p><button type="button">{t["clear"]}</button></div>
</main>
<footer>
<p>{t["rule"]}</p>
<p><a href="https://github.com/{REPO}/{contributing}">{t["add"]}</a><span>{t["checked"].format(d=checked_text)}</span></p>
</footer>
</div>
<script type="application/json" id="sky-data">{script_json(stars)}</script>
<script src="{base}assets/sky.js"></script>
<script src="{base}assets/site.js"></script>
</body>
</html>
'''


def render_sitemap(url: str, checked: str) -> str:
    entries = []
    for category in (None, *CATEGORIES):
        tail = f"{category.slug}/" if category else ""
        links = "".join(f'<xhtml:link rel="alternate" hreflang="{lang}" href="{url}{prefix}{tail}"/>'
                        for lang, prefix in (("en", ""), ("zh", "zh/")))
        entries += [f"<url><loc>{url}{prefix}{tail}</loc><lastmod>{checked}</lastmod>{links}</url>"
                    for prefix in ("", "zh/")]
    return ('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" '
            'xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' + "\n".join(entries) + "\n</urlset>\n")


def build(readme_en: str, readme_zh: str, data: dict | None, out: Path, url: str) -> dict:
    """Write the whole site to out and return the numbers it was built with."""
    texts = {"en": parse(readme_en), "zh": parse(readme_zh)}
    for lang, categories in texts.items():
        if len(categories) != len(CATEGORIES):
            raise ValueError(f"The {lang} README has {len(categories)} categories; website/build.py knows {len(CATEGORIES)}.")
    split_leads(texts["en"], texts["zh"])
    projects = [project for category in texts["en"] for project in category["projects"]]
    data = data or fetch([project["repo"] for project in projects])
    works_en = {project["repo"]: project["works"] for project in projects}

    shutil.copytree(HERE / "assets", out / "assets", dirs_exist_ok=True)
    for lang, categories in texts.items():
        for chosen in (None, *CATEGORIES):
            folder = out / ("zh" if lang == "zh" else "") / (chosen.slug if chosen else "")
            folder.mkdir(parents=True, exist_ok=True)
            page = render_page(lang, chosen, categories, works_en, data, url)
            (folder / "index.html").write_text(page, encoding="utf-8")
    if url:
        (out / "sitemap.xml").write_text(render_sitemap(url, data["checked"]), encoding="utf-8")
    return data


def main() -> None:
    parser = argparse.ArgumentParser(description="Build the website from the READMEs.")
    parser.add_argument("out", type=Path)
    parser.add_argument("--url", default="", help="address the site will live at, ending in /")
    parser.add_argument("--data", type=Path, help="reuse the numbers in this file; created if missing")
    args = parser.parse_args()

    data = json.loads(args.data.read_text("utf-8")) if args.data and args.data.exists() else None
    data = build((ROOT / "README.md").read_text("utf-8"), (ROOT / "README_CN.md").read_text("utf-8"),
                 data, args.out, args.url)
    if args.data:
        args.data.write_text(json.dumps(data, indent=1), encoding="utf-8")
    print(f"{len(data['projects'])} projects -> {args.out}")


if __name__ == "__main__":
    main()
