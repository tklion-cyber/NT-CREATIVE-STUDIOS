from pathlib import Path
import re
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
index = (ROOT / "index.html").read_text(encoding="utf-8")
assert '<main id="app"></main>' in index, "Application mount point missing"

for asset in re.findall(r'(?:src|href)="(/assets/[^"]+)"', index):
    target = ROOT / asset.lstrip("/")
    assert target.is_file(), f"Missing referenced asset: {asset}"

for script in ("assets/app.js", "assets/experience.js", "assets/quality.js"):
    assert (ROOT / script).is_file(), f"Missing required script: {script}"
    assert f'/assets/{script.split("/")[-1]}' in index, f"Script not loaded: {script}"

redirects = (ROOT / "_redirects").read_text(encoding="utf-8")
assert "/* /index.html 200" in redirects, "SPA fallback route is missing"

sitemap = ET.parse(ROOT / "sitemap.xml").getroot()
ns = {"s": "http://www.sitemaps.org/schemas/sitemap/0.9"}
urls = [node.text for node in sitemap.findall("s:url/s:loc", ns)]
assert urls and "https://nt-creative-studios.onrender.com/" in urls, "Homepage missing from sitemap"
assert len(urls) == len(set(urls)), "Duplicate sitemap URLs"
assert all(url.startswith("https://nt-creative-studios.onrender.com/") for url in urls), "Unexpected sitemap host"

app = (ROOT / "assets/app.js").read_text(encoding="utf-8")
for route in ("/about", "/services", "/work", "/journal", "/contact", "/project-brief", "/search", "/identity", "/process", "/pricing", "/faq", "/privacy", "/terms"):
    assert f"'{route}'" in app or f'"{route}"' in app, f"Route handler missing: {route}"

print(f"Site checks passed: {len(urls)} sitemap routes, required assets and SPA fallback present.")
