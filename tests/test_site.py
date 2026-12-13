from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import unquote
import re
import unittest

ROOT = Path(__file__).resolve().parents[1]

def slug(heading):
    """Anchor that GitHub generates for a heading."""
    return re.sub(r"[^\w\- ]", "", heading.lower()).replace(" ", "-")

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
    def test_photos(self):
        demos = ROOT / "docs/demos"
        credits = (demos / "CREDITOS.md").read_text(encoding="utf-8")
        for name, area in (("imobiliaria", "Imobiliária"), ("clinica", "Clínica"), ("industria", "Indústria")):
            page = (demos / f"{name}.html").read_text(encoding="utf-8")
            script = (demos / name / "app.js").read_text(encoding="utf-8")
            used = set(re.findall(rf"{name}/fotos/([a-z-]+)-720\.webp", page))
            for block in re.findall(r"fotos: \[(\[.*\])\]", script):
                used.update(re.findall(r'\["([a-z-]+)", "', block))
            saved = {p.name.rsplit("-", 1)[0] for p in (demos / name / "fotos").glob("*.webp")}
            self.assertTrue(used, name)
            self.assertEqual(used, saved, name)
            for photo in used:
                with self.subTest(demo=name, photo=photo):
                    for width in (720, 1440):
                        self.assertTrue((demos / name / f"fotos/{photo}-{width}.webp").is_file())
                    self.assertIn(f"| {area} | `{photo}` |", credits)

    def test_sectors_in_sync(self):
        """guias/setores.md is the source. README and home page repeat its questions."""
        guide = (ROOT / "guias/setores.md").read_text(encoding="utf-8")
        readme = (ROOT / "README.md").read_text(encoding="utf-8")
        home = (ROOT / "docs/index.html").read_text(encoding="utf-8")
        sections = re.split(r"(?m)^(?=## \d\d )", guide)[1:]
        self.assertEqual(len(sections), 50)
        self.assertEqual(home.count('class="pergunta"'), 50)
        for section in sections:
            number, name = re.match(r"## (\d\d) (.+)", section).groups()
            with self.subTest(sector=number):
                question = re.search(r"\| Pergunta do visitante \| \*\*(.+?)\*\* \|", section)[1]
                action = re.search(r"\| Ação principal \| \*\*(.+?)\*\* \|", section)[1]
                for row in ("O que responde na tela", "Erro comum"):
                    self.assertRegex(section, rf"\| {row} \| .{{20,}} \|")
                anchor = f"guias/setores.md#{slug(f'{number} {name}')}"
                self.assertIn(f"| {number} | [{name}]({anchor})", readme)
                self.assertIn(f"| {question} | {action} |", readme)
                self.assertIn(f'{anchor}"><span class="pergunta">{question}</span> <span class="setor">{name}</span>', home)

    def test_markdown_links(self):
        for path in ROOT.rglob("*.md"):
            text = path.read_text(encoding="utf-8")
            for link in re.findall(r"\]\(([^)\s]+)\)", text):
                if "://" in link: continue
                with self.subTest(path=path.relative_to(ROOT), link=link):
                    target, _, anchor = unquote(link).partition("#")
                    dest = path.parent / target if target else path
                    self.assertTrue(dest.exists())
                    if anchor and dest.suffix == ".md":
                        headings = re.findall(r"(?m)^#+ (.+)$", dest.read_text(encoding="utf-8"))
                        self.assertIn(anchor, [slug(h) for h in headings])

    def test_no_byte_order_mark(self):
        for path in ROOT.rglob("*"):
            if path.suffix in (".md", ".html", ".css", ".js", ".yml"):
                self.assertFalse(path.read_bytes().startswith(b"\xef\xbb\xbf"), str(path))

    def test_documents(self):
        for name in ("README.md", "README.en.md", "ROADMAP.md", "LICENSING.md", "CONTRIBUTING.md", "AGENTS.md", "docs/ai.md", "docs/technical.md", "skills/web-design-pro/SKILL.md"):
            self.assertTrue((ROOT / name).is_file(), name)

if __name__ == "__main__":
    unittest.main()
