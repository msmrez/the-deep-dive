#!/usr/bin/env python3
"""Attach a podcast episode to a Deep Dive game.

Usage: python3 podcasts/bind.py <game> "<Episode title>"

<game> is the game's file name without .html (for example: circles).
Reads podcasts/audio/<game>.* (any format ffmpeg can read), writes a
speech-quality copy to explainers/podcasts/<game>.m4a that fits the 15 MB
limit for a published page's audio, and adds (or updates) a "Listen" player
under the chapter navigation of explainers/<game>.html.

The page is then published with the extra file
  {"podcasts/<game>.m4a": "explainers/podcasts/<game>.m4a"}
"""
import glob
import html
import os
import re
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LIMIT = 15 * 1024 * 1024
START, END = "<!-- dd-podcast -->", "<!-- /dd-podcast -->"
SCRIPT_START, SCRIPT_END = "<!-- dd-podcast-script -->", "<!-- /dd-podcast-script -->"

STYLE = """<style>
.dd-podcast { margin: 14px 0 0; display: flex; flex-wrap: wrap; align-items: center; gap: 8px 14px; padding: 10px 14px; border: 1px solid color-mix(in srgb, currentColor 22%, transparent); border-radius: 10px; }
.dd-podcast .dd-t { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.dd-podcast .dd-k { font-size: 11px; letter-spacing: .12em; text-transform: uppercase; opacity: .7; }
.dd-podcast b { font-weight: 600; font-size: 15px; }
.dd-podcast audio { flex: 1 1 260px; min-width: 0; max-width: 100%; height: 40px; }
.dd-podcast .dd-miss { font-size: 13px; opacity: .7; }
</style>"""

SCRIPT = """<script>
(function () {
  var a = document.getElementById("ddPodAudio"), m = document.getElementById("ddPodMissing");
  if (!a) return;
  var src = a.querySelector("source");
  function missing() { a.hidden = true; m.hidden = false; }
  if (src) src.addEventListener("error", missing);
  a.addEventListener("error", missing);
  if (a.networkState === 3) missing();
  setTimeout(function () { if (a.networkState === 3) missing(); }, 1500);
})();
</script>"""


def encode(src, out):
    for rate in ("40k", "32k", "24k"):
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", src, "-vn", "-ac", "1",
                        "-c:a", "aac", "-b:a", rate, "-movflags", "+faststart", out], check=True)
        if os.path.getsize(out) <= LIMIT:
            return rate
    sys.exit(f"{out} is still over 15 MB at 24 kbps; split the episode.")


def player(game, title):
    return (f"{START}\n{STYLE}\n"
            f'<section class="dd-podcast" aria-label="Podcast episode">\n'
            f'  <div class="dd-t"><span class="dd-k">Listen · podcast</span><b>{html.escape(title)}</b></div>\n'
            f'  <audio id="ddPodAudio" controls preload="metadata">\n'
            f'    <source src="podcasts/{game}.m4a" type="audio/mp4">\n'
            f'  </audio>\n'
            f'  <span class="dd-miss" id="ddPodMissing" hidden>Episode not available yet.</span>\n'
            f'</section>\n{END}')


def main():
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    game, title = sys.argv[1], sys.argv[2]
    page = os.path.join(ROOT, "explainers", game + ".html")
    sources = [p for p in glob.glob(os.path.join(ROOT, "podcasts", "audio", game + ".*"))
               if not p.endswith(".md")]
    if not os.path.exists(page):
        sys.exit(f"No game page {page}")
    if len(sources) != 1:
        sys.exit(f"Expected one audio file podcasts/audio/{game}.*, found {len(sources)}")

    out = os.path.join(ROOT, "explainers", "podcasts", game + ".m4a")
    os.makedirs(os.path.dirname(out), exist_ok=True)
    rate = encode(sources[0], out)

    s = open(page, encoding="utf-8").read()
    s = re.sub(re.escape(START) + ".*?" + re.escape(END), "", s, flags=re.S)
    s = re.sub(re.escape(SCRIPT_START) + ".*?" + re.escape(SCRIPT_END), "", s, flags=re.S)
    i = s.find("</nav>")
    if i < 0:
        sys.exit("No </nav> in the page to put the player under.")
    i += len("</nav>")
    s = s[:i] + "\n" + player(game, title) + s[i:]
    s = s.rstrip("\n") + f"\n{SCRIPT_START}\n{SCRIPT}\n{SCRIPT_END}\n"
    open(page, "w", encoding="utf-8").write(s)

    mb = os.path.getsize(out) / 1024 / 1024
    print(f"{game}: {mb:.1f} MB at {rate}, player added to explainers/{game}.html")


if __name__ == "__main__":
    main()
