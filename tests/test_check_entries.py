import unittest

from scripts import check_entries


def readme(*sections):
    """Build a README with one table per section; a row is (name, url)."""
    text = "# Title\n"
    for number, rows in enumerate(sections):
        text += f"\n## Section {number}\n\n| Project & Stars | Description |\n|---|---|\n"
        text += "".join(f"| [{name}]({url})<br>badge | text |\n" for name, url in rows)
    return text


def gh(repo):
    return (repo.split("/")[1], f"https://github.com/{repo}")


OLD = gh("old/listed")
STARS = {"old/listed": 1_000, "new/big": 2_000, "new/mid": 700, "new/small": 499, "new/edge": 500}


def check(new_en, new_cn=None, base=None):
    """Return (errors, warnings) as message strings."""
    base = base or readme([OLD])
    problems = check_entries.find_problems(
        base={"README.md": base, "README_CN.md": base},
        head={"README.md": new_en, "README_CN.md": new_en if new_cn is None else new_cn},
        get_stars=lambda owner, repo: STARS.get(f"{owner}/{repo}"),
    )
    return (
        [p.message for p in problems if p.level == "error"],
        [p.message for p in problems if p.level == "warning"],
    )


class CheckEntriesTests(unittest.TestCase):
    def test_good_entry_in_both_readmes_passes(self):
        self.assertEqual(check(readme([gh("new/big"), OLD])), ([], []))

    def test_exactly_500_stars_passes(self):
        self.assertEqual(check(readme([OLD, gh("new/edge")])), ([], []))

    def test_too_few_stars_is_an_error_reported_once(self):
        errors, _ = check(readme([OLD, gh("new/small")]))
        self.assertEqual(len(errors), 1)
        self.assertIn("499 stars", errors[0])

    def test_link_that_is_not_a_github_repo_is_an_error(self):
        for url in (
            "https://example.com",
            "https://github.com/owner",
            "https://github.com/owner/repo/",
            "https://github.com/owner/repo/tree/main",
        ):
            with self.subTest(url=url):
                errors, _ = check(readme([OLD, ("Site", url)]))
                self.assertEqual(len(errors), 1)
                self.assertIn("https://github.com/owner/repo", errors[0])

    def test_row_without_a_link_is_an_error(self):
        errors, _ = check(readme([OLD]) + "| Plain name | text |\n")
        self.assertEqual(len(errors), 1)
        self.assertIn("Plain name", errors[0])

    def test_row_outside_a_table_is_an_error(self):
        # Git can merge an old branch without conflict and drop its row below the table.
        text = readme([OLD]) + "\n[Back to contents](#title)\n\n| [Lost](https://github.com/new/big) | text |\n"
        for en, cn in ((text, text), (text, readme([gh("new/big"), OLD]))):
            errors, _ = check(en, cn)
            self.assertEqual(len(errors), 1)
            self.assertIn("outside", errors[0])

    def test_unreadable_star_count_is_an_error(self):
        errors, _ = check(readme([OLD, gh("new/missing")]))
        self.assertEqual(len(errors), 1)
        self.assertIn("could not read", errors[0])

    def test_entry_missing_from_either_readme_is_an_error(self):
        with_new, without = readme([gh("new/big"), OLD]), readme([OLD])
        self.assertIn("missing from README_CN.md", check(with_new, without)[0][0])
        self.assertIn("missing from README.md", check(without, with_new)[0][0])

    def test_entry_in_different_categories_is_an_error(self):
        other = gh("old/other")
        base = readme([OLD], [other])
        errors, _ = check(
            readme([gh("new/big"), OLD], [other]), readme([OLD], [gh("new/big"), other]), base
        )
        self.assertEqual(len(errors), 1)
        self.assertIn("different categories", errors[0])

    def test_project_listed_twice_is_an_error_even_with_other_letter_case(self):
        errors, _ = check(readme([OLD, gh("Old/Listed")]))
        self.assertEqual(len(errors), 1)
        self.assertIn("listed twice", errors[0])

    def test_wrong_star_order_is_only_a_warning(self):
        errors, warnings = check(readme([OLD, gh("new/big")]))
        self.assertEqual(errors, [])
        self.assertEqual(len(warnings), 1)
        self.assertIn("star order", warnings[0])

    def test_two_new_neighbours_in_order_do_not_warn(self):
        self.assertEqual(check(readme([gh("new/big"), OLD, gh("new/mid"), gh("new/edge")])), ([], []))

    def test_existing_rows_never_fail_an_unrelated_pr(self):
        bad = readme([("Site", "https://example.com"), gh("new/small"), gh("new/missing")])
        self.assertEqual(check(bad + "\nTypo fixed.\n", base=bad), ([], []))

    def test_removing_a_row_passes(self):
        self.assertEqual(check(readme([OLD]), base=readme([gh("new/big"), OLD])), ([], []))

    def test_problem_points_at_the_row(self):
        text = readme([OLD, gh("new/small")])
        problem = check_entries.find_problems(
            base={"README.md": readme([OLD]), "README_CN.md": readme([OLD])},
            head={"README.md": text, "README_CN.md": text},
            get_stars=lambda owner, repo: STARS.get(f"{owner}/{repo}"),
        )[0]
        self.assertEqual(problem.path, "README.md")
        self.assertIn("new/small", text.splitlines()[problem.line - 1])


if __name__ == "__main__":
    unittest.main()
