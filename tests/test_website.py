import json
import re
import tempfile
import unittest
from html.parser import HTMLParser
from pathlib import Path
from unittest.mock import Mock, patch
from urllib.parse import urljoin, urlsplit

from scripts import update_stars
from website import build

ROOT = Path(__file__).parent.parent
READMES = {"en": (ROOT / "README.md").read_text("utf-8"), "zh": (ROOT / "README_CN.md").read_text("utf-8")}
ROW_RE = re.compile(r"^\|\s*\[([^\]]+)\]\(https://github\.com/([^)]+)\)(.*)$", re.M)
REPOS = [repo for _, repo, _ in ROW_RE.findall(READMES["en"])]
NUMBERS = {"checked": "2026-12-28", "stars": 1_000, "projects": {
    repo: {"stars": 500 + i, "archived": i == 0, "now": repo if i else "new-owner/new-name"} for i, repo in enumerate(REPOS)}}


class Page(HTMLParser):
    """What the tests need from a page: its rows' text and model tags, its title and the addresses it uses."""

    def __init__(self, path: Path):
        super().__init__()
        self.rows, self.models, self.title, self.addresses, self.canonical = {}, {}, "", [], ""
        self.row = self.tag = None
        self.feed(path.read_text("utf-8"))

    def handle_starttag(self, tag, attrs):
        attrs, self.tag = dict(attrs), tag
        self.gap(tag)
        if tag == "li" and "id" in attrs:
            self.row = attrs["id"]
            self.rows[self.row], self.models[self.row] = "", attrs["data-models"].split()
        if attrs.get("rel") == "canonical":
            self.canonical = attrs["href"]
        else:
            self.addresses += [attrs[name] for name in ("href", "src", "action") if name in attrs]

    def handle_endtag(self, tag):
        self.tag = None
        self.gap(tag)
        if tag == "ol":
            self.row = None

    def handle_data(self, text):
        if self.tag == "title":
            self.title += text
        elif self.row:
            self.rows[self.row] += text

    def gap(self, tag):
        if self.row and tag != "span":  # a span may stand inside a word
            self.rows[self.row] += " "


def words(text: str) -> set[str]:
    return set(re.findall(r"\w+", text.lower()))


class WebsiteTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        folder = tempfile.TemporaryDirectory()
        cls.addClassCleanup(folder.cleanup)
        cls.sites = {}
        for name, url in (("local", ""), ("live", "https://example.org/list/")):
            out = Path(folder.name, name)
            build.build(READMES["en"], READMES["zh"], NUMBERS, out, url)
            cls.sites[name] = {path.relative_to(out).as_posix(): Page(path) for path in out.rglob("index.html")}, out, url

    def test_every_word_of_the_readmes_is_on_the_site(self):
        pages = self.sites["live"][0]
        for lang, start in (("en", ""), ("zh", "zh/")):
            sections = [section for section in READMES[lang].split("\n## ") if ROW_RE.search(section)]
            for category, section in zip(build.CATEGORIES, sections, strict=True):
                home, own = pages[f"{start}index.html"].rows, pages[f"{start}{category.slug}/index.html"].rows
                rows = ROW_RE.findall(section)
                self.assertEqual(len(own), len(rows))
                for name, repo, rest in rows:
                    rest = re.sub(r"<b>[^<]*</b>|<[^>]*>|\]\([^)]*\)|\[(?:paper|论文)\]|\bBy (?=[A-Z])|出品的?", " ", rest)
                    for row in (home[build.project_id(repo)], own[build.project_id(repo)]):
                        self.assertEqual(words(f"{name} {rest}") - words(row), set(), repo)

    def test_rows_are_sorted_by_stars(self):
        for path, page in self.sites["live"][0].items():
            stars = [NUMBERS["projects"][repo]["stars"] for row in page.rows for repo in REPOS if build.project_id(repo) == row]
            self.assertEqual(stars, sorted(stars, reverse=True), path)

    def test_local_addresses_lead_to_files(self):
        for pages, out, url in self.sites.values():
            root = url or "https://example.org/"
            for path, page in pages.items():
                here = root + path.removesuffix("index.html")
                for address in page.addresses:
                    target = urlsplit(urljoin(here, address))
                    if target.netloc != "example.org":
                        self.assertEqual(target.scheme, "https", address)
                        continue
                    file = out / target.path.removeprefix(urlsplit(root).path)
                    self.assertTrue((file / "index.html" if target.path.endswith("/") else file).is_file(), f"{path}: {address}")

    def test_every_page_has_its_own_title_and_address(self):
        pages, out, url = self.sites["live"]
        self.assertEqual(len(pages), 2 * (len(build.CATEGORIES) + 1))
        self.assertEqual(len({page.title for page in pages.values()}), len(pages))
        self.assertEqual({page.canonical for page in pages.values()},
                         set(re.findall(r"<loc>([^<]+)</loc>", (out / "sitemap.xml").read_text("utf-8"))))
        for path, page in pages.items():
            self.assertEqual(page.canonical, url + path.removesuffix("index.html"))

    def test_every_category_has_a_constellation(self):
        self.assertEqual((ROOT / "website/assets/sky.js").read_text("utf-8").count("art(p, q) {"), len(build.CATEGORIES))

    def test_model_tags_say_what_the_readme_says(self):
        home, chinese = (self.sites["live"][0][path] for path in ("index.html", "zh/index.html"))
        self.assertEqual(home.models, chinese.models)
        names = {"claude": "Claude Code", "openai": "OpenAI", "gemini": "Gemini", "deepseek": "DeepSeek"}
        for _, repo, line in ROW_RE.findall(READMES["en"]):
            works, tags = line.rpartition("</b>")[2] if "</b>" in line else "", home.models[build.project_id(repo)]
            self.assertLessEqual({key for key, name in names.items() if name in works}, set(tags), repo)
            self.assertTrue(works or not tags, repo)

    def test_a_suggestion_goes_to_this_repository(self):
        for page in self.sites["live"][0].values():
            self.assertIn(f"https://github.com/{build.REPO}/issues/new", page.addresses)
        self.assertEqual(build.STAR_THRESHOLD, update_stars.STAR_THRESHOLD)

    def test_pages_show_no_dates(self):
        for path in self.sites["live"][1].rglob("*.html"):
            self.assertNotIn(NUMBERS["checked"], path.read_text("utf-8"), path)

    def test_a_wrong_address_shows_the_list(self):
        out = self.sites["live"][1]
        self.assertEqual((out / "404.html").read_bytes(), (out / "index.html").read_bytes())

    def test_rows_may_be_written_in_other_ways(self):
        link = "[x](https://github.com/x/x)"
        for row, tools, works in (
            (f"|{link}|About.|", "", ""),
            (f"| {link} | About. | |", "", ""),
            (f"|  {link} | About. | <b>Tools:</b> Python |", "Python", ""),
            (f"| {link} | About. | <b>LLM APIs:</b> OpenAI |", "", "OpenAI"),
            (f"| {link} | About. | <b>工具:</b> A \\| B<br/><b>接入:</b> OpenAI |", "A | B", "OpenAI"),
        ):
            [project] = build.parse(f"## Tools\n{row}")[0]["projects"]
            self.assertEqual([project[key] for key in ("repo", "about", "tools", "works")], ["x/x", "About.", tools, works], row)

    def test_a_renamed_project_is_known_by_both_names(self):
        page = (self.sites["live"][1] / "index.html").read_text("utf-8")
        projects = json.loads(re.search(r'id="sky-data">(.*?)</script>', page)[1])["projects"]
        self.assertEqual(projects[0][::4], [build.project_id(REPOS[0]), "new-owner-new-name"])
        self.assertEqual({len(project) for project in projects[1:]}, {4})

    def test_a_lab_that_only_one_readme_names_stops_the_build(self):
        texts = [build.parse(f"## Tools\n| [x](https://github.com/x/x) | {about} |") for about in ("One sentence.", "某校出品。一句话。")]
        with self.assertRaisesRegex(ValueError, "x/x"):
            build.split_leads(*texts)

    def test_categories_in_another_order_stop_the_build(self):
        texts = []
        for text in READMES.values():
            parts = text.split("\n## ")
            parts[3], parts[4] = parts[4], parts[3]
            texts.append("\n## ".join(parts))
        with self.assertRaisesRegex(ValueError, "Deep research"):
            build.build(*texts, NUMBERS, Path("unused"), "")

    def test_unknown_category_stops_the_build(self):
        extra = "\n## New\n\n| P | D |\n|---|---|\n| [x](https://github.com/x/x) | About. |\n"
        with self.assertRaisesRegex(ValueError, "7 categories"):
            build.build(READMES["en"] + extra, READMES["zh"] + extra, NUMBERS, Path("unused"), "")

    @patch.dict("os.environ", GITHUB_TOKEN="token")
    @patch("requests.post")
    def test_unreadable_project_stops_the_build(self, post):
        post.return_value = Mock(json=lambda: {"data": {"r0": None}, "errors": [{"message": "Could not resolve x/x"}]})
        with self.assertRaisesRegex(RuntimeError, "x/x"):
            build.fetch(["x/x"])


if __name__ == "__main__":
    unittest.main()
