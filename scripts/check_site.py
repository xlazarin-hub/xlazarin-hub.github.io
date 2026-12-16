from html.parser import HTMLParser
import json
import xml.etree.ElementTree as ET
from pathlib import Path
from urllib.parse import urljoin, urlsplit

root = Path("dist")
pages = list(root.rglob("index.html"))
assert len(pages) >= 6, f"Expected the homepage and at least five projects, found {len(pages)} pages"


class References(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links = []
        self.ids = set()
        self.meta = {}
        self.schema = []
        self.in_schema = False
        self.canonical = None

    def handle_data(self, data):
        if self.in_schema:
            self.schema.append(data)

    def handle_endtag(self, tag):
        if tag == "script":
            self.in_schema = False

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "link" and attrs.get("rel") == "canonical":
            self.canonical = attrs["href"]
        if tag == "meta":
            self.meta[attrs.get("property") or attrs.get("name")] = attrs.get("content")
        if tag == "script" and attrs.get("type") == "application/ld+json":
            self.in_schema = True
        if "id" in attrs:
            self.ids.add(attrs["id"])
        for attribute in ("href", "src", "poster"):
            if attribute in attrs:
                self.links.append(attrs[attribute])


parsed = {}
for page in pages:
    parser = References()
    parser.feed(page.read_text(encoding="utf-8"))
    parsed[page] = parser

for page, parser in parsed.items():
    for ref in parser.links:
        url = urlsplit(urljoin("/" + page.relative_to(root).as_posix(), ref))
        if url.scheme or url.netloc:
            continue
        target = root / url.path.lstrip("/")
        if target.is_dir():
            target /= "index.html"
        assert target.is_file(), f"{page}: missing {ref}"
        if url.fragment:
            assert url.fragment in parsed[target].ids, f"{page}: missing {ref}"
print(f"Checked {len(pages)} pages and their internal links.")

site = "https://lucastuzza.dev/"
urls = set()
for page, parser in parsed.items():
    expected = site + page.relative_to(root).as_posix().removesuffix("index.html")
    urls.add(expected)
    assert parser.canonical == parser.meta["og:url"] == expected, page
    assert parser.meta["description"] == parser.meta["og:description"], page
    image = parser.meta["og:image"]
    assert image == parser.meta["twitter:image"] and image.startswith(site), page
    assert (root / urlsplit(image).path.lstrip("/")).is_file(), image
    schema = json.loads("".join(parser.schema))
    assert schema["url"] == expected and schema["image"] == image, page

sitemap = ET.parse(root / "sitemap.xml")
assert {node.text for node in sitemap.findall(".//{*}loc")} == urls
assert site + "sitemap.xml" in (root / "robots.txt").read_text(encoding="utf-8")
print("Validated sitemap, canonical URLs, structured data and social previews.")
