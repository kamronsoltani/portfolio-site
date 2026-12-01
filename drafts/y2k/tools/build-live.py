"""
Build the live site from the 3D draft:
  drafts/y2k/world.html  ->  world.html (site root)
  (index.html is the same page: the boot screen is built in)
  data files             ->  world/
  service worker         ->  sw.js (site root, so it can cache photos for the whole site)
Run:  python3 drafts/y2k/tools/build-live.py
"""
import json, pathlib, re, shutil, sys

ROOT = pathlib.Path(__file__).resolve().parents[3]
SRC = ROOT / "drafts/y2k"


s = (SRC / "world.html").read_text()

def rep(a, b, count=1):
    global s
    if a not in s:
        sys.exit("missing: " + a[:90])
    s = s.replace(a, b, count)

# paths: the page now lives at the site root
rep('<script src="film-data.js"></script>', '<script src="world/film-data.js?v=1"></script>')
rep('<script src="content.js?v=7"></script>', '<script src="world/content.js?v=8"></script>')
rep('<script src="projects-full.js?v=1"></script>', '<script src="world/projects-full.js?v=1"></script>\n<script src="world/yt-snapshot.js?v=1"></script>')
rep('href="../../favicon.svg"', 'href="favicon.svg"')
s = s.replace('href="../../index.html"', 'href="classic.html"').replace('href="../../design-engineering.html"', 'href="design-engineering.html"').replace('href="../../photography.html"', 'href="photography.html"').replace('href="../../classic.html"', 'href="classic.html"')
# no relay on static hosting: Kings schedule straight from ESPN (it allows cross-origin requests)
rep('fetch("/api/espn/sac/schedule")', 'fetch("https://site.api.espn.com/apis/site/v2/sports/basketball/nba/teams/sac/schedule")')
# drop the profiling hooks
s = re.sub(r"window\.__ksScene = \(\) => scene; ", "", s)
s = re.sub(r"window\.__ksInfo = \(\) => \(\{[^;]*\}\);", "", s)
(ROOT / "world.html").write_text(s)
# the homepage IS the world: its boot screen starts loading everything the moment the page opens
(ROOT / "index.html").write_text(s)

out = ROOT / "world"
out.mkdir(exist_ok=True)
for f in ["film-data.js", "content.js", "projects-full.js"]:
    shutil.copy(SRC / f, out / f)
shutil.copy(SRC / "sw.js", ROOT / "sw.js")
snap = SRC / "yt-snapshot.json"
if snap.exists():
    (out / "yt-snapshot.js").write_text("/* last-known live stream ids per channel (used when the live-id relay isn't available) */\nwindow.KS_YT = " + snap.read_text().strip() + ";\n")
elif not (out / "yt-snapshot.js").exists():
    (out / "yt-snapshot.js").write_text("window.KS_YT = {};\n")
print("built index.html + world.html (same page) + world/ + sw.js")
