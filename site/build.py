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
    for game, s in pages.items():
        name = "index.html" if game == "atlas" else game + ".html"
        with open(os.path.join(OUT, name), "w", encoding="utf-8") as f:
            f.write(rewrite(s, paths, game + ".html"))

    audio = glob.glob(os.path.join(EXPLAINERS, "podcasts", "*.m4a"))
    if audio:
        os.makedirs(os.path.join(OUT, "podcasts"))
        for a in audio:
            # Hard links: the episodes are large and already on disk.
            os.link(a, os.path.join(OUT, "podcasts", os.path.basename(a)))

    print(f"site/dist: {len(pages) - 1} games, the atlas, The Unwritten, {len(audio)} episode(s)")


if __name__ == "__main__":
    main()
