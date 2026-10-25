#!/usr/bin/env python3
"""Build the self-hosted Deep Dive site into site/dist/.

Usage: python3 site/build.py

Every game in explainers/ becomes a page at /<game>.html, the atlas becomes
/index.html, and The Unwritten (the Vite app in the repo root) is built into
/unwritten/. Links to the games' claude.ai URLs are rewritten to their pages on
the site, so a visitor never leaves the domain. The pages are page content
only, so each one gets the document skeleton claude.ai would add at publish
(doctype, charset, viewport). The build fails if any claude.ai link is left
without a page.
"""
import glob
import html
import os
import re
import shutil
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
EXPLAINERS = os.path.join(ROOT, "explainers")
OUT = os.path.join(ROOT, "site", "dist")
ARTIFACT = re.compile(r"https://claude\.ai/artifact/([A-Za-z0-9]+)")
SKELETON = ('<!doctype html>\n<html lang="en">\n<meta charset="utf-8">\n'
            '<meta name="viewport" content="width=device-width, initial-scale=1">\n')

# Published URLs that are not a game page in explainers/.
SPECIAL = {
    "JPVsaq2GWQU6VCoYsrNwqd": "/",            # the atlas itself
    "PB8XLd8CCPVNFA5mgNFPm4": "/unwritten/",  # The Unwritten, the Vite app
}


def norm(title):
    title = re.sub(r"<[^>]+>", "", html.unescape(title))
    return re.sub(r"[’‘'\"“”]", "'", title).strip().lower()


def read(path):
    with open(path, encoding="utf-8") as f:
        return f.read()


def routes(pages):
    """Map each claude.ai artifact id to its path on the site."""
    by_title = {}
    for game, s in pages.items():
        m = re.search(r"<title>(.*?)</title>", s, re.S)
        if m:
            by_title[norm(m.group(1))] = game
    out = dict(SPECIAL)
    entries = re.findall(r"t: '((?:[^'\\]|\\.)*)'.*?(?:in: '((?:[^'\\]|\\.)*)'.*?)?url: '([^']+)'",
                         pages["atlas"])
    for title, covered_in, url in entries:
        m = ARTIFACT.fullmatch(url)
        if not m or m.group(1) in out:
            continue
        for t in (title, covered_in):
            game = by_title.get(norm(t.replace("\\'", "'")))
            if game:
                out[m.group(1)] = f"/{game}.html"
                break
    return out


FIELD = re.compile(r"^\s*\{ f: '(\w+)', t: '((?:[^'\\]|\\.)*)', d: '((?:[^'\\]|\\.)*)'.*?s: 'built'.*?url: '([^']+)'", re.M)
FIELDS = re.compile(r"^\s*(\w+): \{ name: '([^']+)'", re.M)

SERIES_STYLE = """<style>
.dd-series { box-sizing: border-box; width: 100%; max-width: 1240px; margin: 0 auto; padding: 10px max(16px, env(safe-area-inset-left, 0px));
  display: flex; flex-wrap: wrap; gap: 6px 14px; align-items: center; font-size: 13px; line-height: 1.4; }
.dd-series a { color: inherit; text-decoration: none; opacity: .78; }
.dd-series a:hover, .dd-series a:focus-visible { opacity: 1; text-decoration: underline; text-underline-offset: 3px; }
.dd-series .dd-sp { flex: 1; }
@media (max-width: 480px) { .dd-series .dd-sp, .dd-series .dd-all { display: none; } }
.dd-more { box-sizing: border-box; width: 100%; max-width: 1240px; margin: 40px auto 0; padding: 24px max(16px, env(safe-area-inset-left, 0px)) 48px;
  border-top: 1px solid color-mix(in srgb, currentColor 22%, transparent); }
.dd-more h2 { margin: 0 0 14px; font-size: 13px; font-weight: 600; letter-spacing: .12em; text-transform: uppercase; opacity: .75; }
.dd-more ul { margin: 0; padding: 0; list-style: none; display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 240px), 1fr)); gap: 10px; }
.dd-more li a { display: flex; flex-direction: column; gap: 4px; height: 100%; padding: 12px 14px; color: inherit; text-decoration: none;
  border: 1px solid color-mix(in srgb, currentColor 22%, transparent); border-radius: 8px; }
.dd-more li a:hover, .dd-more li a:focus-visible { border-color: currentColor; }
.dd-more b { font-size: 16px; }
.dd-more span { font-size: 14px; opacity: .75; }
.dd-more p { margin: 16px 0 0; font-size: 14px; }
.dd-more p a { color: inherit; }
</style>"""


def unquote(s):
    return s.replace("\\'", "'")


def series(atlas, paths):
    """Each game's field, and the games of that field in atlas order."""
    names = dict(FIELDS.findall(atlas))
    games = []
    for f, t, d, url in FIELD.findall(atlas):
        m = ARTIFACT.fullmatch(url)
        path = paths.get(m.group(1)) if m else None
        if path and path.endswith(".html"):
            games.append({"f": f, "field": names.get(f, ""), "t": unquote(t), "d": unquote(d), "path": path})
    return games


def chrome(game, games):
    """The series bar above a game and the 'keep exploring' links below it."""
    me = next((g for g in games if g["path"] == f"/{game}.html"), None)
    if not me:
        return "", ""
    same = [g for g in games if g["f"] == me["f"]]
    i = same.index(me)
    picks = [same[(i + k) % len(same)] for k in range(1, min(4, len(same)))]
    top = (f'{SERIES_STYLE}\n<nav class="dd-series" aria-label="The Deep Dive">'
           f'<a href="/">← The Deep Dive</a><span aria-hidden="true">·</span>'
           f'<a href="/#field-{me["f"]}">{html.escape(me["field"])}</a><span class="dd-sp"></span>'
           f'<a class="dd-all" href="/#browse">All {len(games) + 1} games</a></nav>\n')
    cards = "".join(f'<li><a href="{g["path"]}"><b>{html.escape(g["t"])}</b><span>{html.escape(g["d"])}</span></a></li>'
                    for g in picks)
    bottom = (f'\n<nav class="dd-more" aria-label="More games"><h2>Keep exploring · {html.escape(me["field"])}</h2>'
              f'<ul>{cards}</ul><p><a href="/">See all the games in The Deep Dive →</a></p></nav>\n')
    return top, bottom


def rewrite(s, paths, name):
    missing = sorted({i for i in ARTIFACT.findall(s) if i not in paths})
    if missing:
        sys.exit(f"{name}: no page for claude.ai artifact(s) {', '.join(missing)}")
    s = ARTIFACT.sub(lambda m: paths[m.group(1)], s)
    # Links within the site open in the same tab.
    s = re.sub(r'(href="/[^"]*") target="_blank" rel="noopener"', r"\1", s)
    s = s.replace('href="${esc(i.url)}" target="_blank" rel="noopener"', 'href="${esc(i.url)}"')
    return s if s.lstrip().lower().startswith("<!doctype") else SKELETON + s


def main():
    shutil.rmtree(OUT, ignore_errors=True)
    os.makedirs(OUT)
    subprocess.run(["npx", "vite", "build", "--base=./", "--outDir", os.path.join(OUT, "unwritten"),
                    "--emptyOutDir", "--logLevel", "warn"], cwd=ROOT, check=True)

    pages = {os.path.basename(p)[:-5]: read(p) for p in glob.glob(os.path.join(EXPLAINERS, "*.html"))}
    paths = routes(pages)
    games = series(pages["atlas"], paths)
    for game, s in pages.items():
        name = "index.html" if game == "atlas" else game + ".html"
        top, bottom = chrome(game, games)
        out = rewrite(s, paths, game + ".html")
        if top:
            body = re.search(r"<body[^>]*>", out, re.I)
            at = body.end() if body else len(SKELETON)
            out = out[:at] + top + out[at:]
            end = out.lower().rfind("</body>")
            out = out[:end] + bottom + out[end:] if end >= 0 else out + bottom
        with open(os.path.join(OUT, name), "w", encoding="utf-8") as f:
            f.write(out)

    audio = [a for ext in ("m4a", "mp3") for a in glob.glob(os.path.join(EXPLAINERS, "podcasts", "*." + ext))]
    if audio:
        os.makedirs(os.path.join(OUT, "podcasts"))
        for a in audio:
            # Hard links: the episodes are large and already on disk.
            os.link(a, os.path.join(OUT, "podcasts", os.path.basename(a)))

    print(f"site/dist: {len(pages) - 1} games, the atlas, The Unwritten, {len(audio)} episode(s)")


if __name__ == "__main__":
    main()
