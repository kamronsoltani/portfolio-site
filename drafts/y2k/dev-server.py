#!/usr/bin/env python3
"""
Local preview server for the drafts: serves the repo as static files, plus a tiny
read-only relay for live feeds that don't send CORS headers.

  /api/adsb/v2/type/<ICAO type>                -> api.adsb.lol (cached 5 min; ~500 req/day allowed)
  /api/adsbfi/v2/lat/<lat>/lon/<lon>/dist/<nm> -> opendata.adsb.fi (cached 15 s)
  /api/espn/sac/schedule                       -> ESPN Sacramento Kings schedule/results (cached 10 min)
  /api/rel/<name>                              -> transit feeds without CORS: septa, via, irish, tallinn, vilnius
  /api/ytlive/<channel id>                     -> {"videoId", "live", "embeddable"} for a YouTube channel's current live stream (cached 30 min)

In production the same routes would live in a small Cloudflare Worker (the site
already deploys with wrangler), so the page code doesn't change.

Run from the repo root:  python3 drafts/y2k/dev-server.py 8743
"""
import json, re, sys, time, urllib.request
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/120 Safari/537.36"
ROUTES = [
    (re.compile(r"^/api/adsb/(v2/type/[A-Z0-9]{2,4})$"), "https://api.adsb.lol/", 300),
    (re.compile(r"^/api/adsbfi/(v2/lat/-?[\d.]+/lon/-?[\d.]+/dist/\d{1,3})$"), "https://opendata.adsb.fi/api/", 15),
    (re.compile(r"^/api/espn/(sac/schedule)$"), "https://site.api.espn.com/apis/site/v2/sports/basketball/nba/teams/", 600),
]
REL = {  # fixed upstreams only; nothing user-supplied is ever fetched
    "septa": ("https://www3.septa.org/api/TrainView/index.php", 20),
    "via": ("https://tsimobile.viarail.ca/data/allData.json", 30),
    "irish": ("https://api.irishrail.ie/realtime/realtime.asmx/getCurrentTrainsXML", 30),
    "tallinn": ("https://transport.tallinn.ee/gps.txt", 15),
    "vilnius": ("https://www.stops.lt/vilnius/gps_full.txt", 15),
}
CACHE = {}


def fetch(url, ttl, headers=None):
    hit = CACHE.get(url)
    if hit and time.time() - hit[0] < ttl:
        return hit[1], hit[2], 200
    try:
        req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "*/*", "Accept-Language": "en-US,en;q=0.9", **(headers or {})})
        with urllib.request.urlopen(req, timeout=15) as r:
            body, ctype = r.read(), r.headers.get("Content-Type", "application/octet-stream")
        CACHE[url] = (time.time(), body, ctype)
        return body, ctype, 200
    except Exception as e:  # stale data beats no data
        if hit:
            return hit[1], hit[2], 200
        return json.dumps({"error": str(e)}).encode(), "application/json", 502


class Handler(SimpleHTTPRequestHandler):
    def do_GET(self):
        path = self.path.split("?", 1)[0]
        for rx, base, ttl in ROUTES:
            m = rx.match(path)
            if m:
                return self.send(*fetch(base + m.group(1), ttl))
        m = re.match(r"^/api/rel/([a-z]+)$", path)
        if m and m.group(1) in REL:
            url, ttl = REL[m.group(1)]
            return self.send(*fetch(url, ttl))
        m = re.match(r"^/api/ytlive/(UC[A-Za-z0-9_-]{22})$", path)
        if m:
            return self.send(*self.ytlive(m.group(1)))
        return super().do_GET()

    def ytlive(self, cid):
        key = "yt:" + cid
        hit = CACHE.get(key)
        if hit and time.time() - hit[0] < 1800:
            return hit[1], "application/json", 200
        html, _, status = fetch(f"https://www.youtube.com/channel/{cid}/live", 0)
        h = html.decode("utf-8", "ignore")
        vid = re.search(r'<link rel="canonical" href="https://www\.youtube\.com/watch\?v=([A-Za-z0-9_-]{11})"', h)
        out = {"videoId": vid.group(1) if vid else None, "live": '"isLiveNow":true' in h, "embeddable": '"playableInEmbed":false' not in h}
        body = json.dumps(out).encode()
        if out["videoId"]:
            CACHE[key] = (time.time(), body, "application/json")
        return body, "application/json", 200

    def send(self, body, ctype, status):
        self.send_response(status)
        self.send_header("Content-Type", ctype)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def log_message(self, fmt, *args):
        if "/api/" in (args[0] if args else ""):
            super().log_message(fmt, *args)


if __name__ == "__main__":
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8743
    print(f"serving {ROOT} on http://localhost:{port} (with live-feed relays under /api/)")
    ThreadingHTTPServer(("", port), partial(Handler, directory=str(ROOT))).serve_forever()
