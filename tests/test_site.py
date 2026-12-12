from pathlib import Path
from html.parser import HTMLParser
import unittest

ROOT = Path(__file__).resolve().parents[1]
class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = []
        self.links = []
        self.labels = []
        self.fields = []
        self.h1 = 0
        self.lang = None
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if "id" in a: self.ids.append(a["id"])
        if tag == "html": self.lang = a.get("lang")
        if tag == "h1": self.h1 += 1
        if tag == "label": self.labels.append(a.get("for"))
        if tag in ("input", "select", "textarea"): self.fields.append(a.get("id"))
        for key in ("href", "src"):
            if key in a: self.links.append(a[key])

class SiteTests(unittest.TestCase):
    def test_pages(self):
        pages = list((ROOT / "docs").rglob("*.html")) + list((ROOT / "templates").glob("*.html"))
        self.assertGreaterEqual(len(pages), 5)
        for path in pages:
            with self.subTest(path=path):
                parser = Page()
                parser.feed(path.read_text(encoding="utf-8"))
                self.assertEqual(parser.lang, "pt-BR")
                self.assertEqual(parser.h1, 1)
                self.assertEqual(len(parser.ids), len(set(parser.ids)))
                self.assertTrue(all(f and f in parser.labels for f in parser.fields))
                for link in parser.links:
                    if "://" in link: continue
                    target, _, anchor = link.partition("#")
                    dest = path.parent / target if target else path
                    self.assertTrue(dest.is_file(), str(dest))
                    if anchor and dest.suffix == ".html":
                        other = Page()
                        other.feed(dest.read_text(encoding="utf-8"))
                        self.assertIn(anchor, other.ids)
    def test_documents(self):
        for name in ("README.md", "README.en.md", "ROADMAP.md", "LICENSING.md", "CONTRIBUTING.md", "AGENTS.md", "docs/ai.md", "docs/technical.md", "skills/web-design-pro/SKILL.md"):
            self.assertTrue((ROOT / name).is_file(), name)

if __name__ == "__main__":
    unittest.main()
