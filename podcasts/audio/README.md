# Episode audio

Drop finished episodes here, one file per game, named after the game's page:

    podcasts/audio/<game>.<ext>     e.g. circles.m4a, schrodinger.mp3, hilbert.wav

`<game>` is the file name in `explainers/` without `.html`. Any format ffmpeg
reads is fine (m4a, mp3, wav, ogg). Commit and push to the working branch, or
ask Claude to pick them up.

GitHub limits: 100 MB per file with `git push`, 25 MB through the web uploader.

Claude then runs `python3 podcasts/bind.py <game> "<Episode title>"`, which makes
a speech-quality copy under 15 MB, adds the "Listen" player to the game, and
republishes the page with the audio, then runs `site/deploy.sh` to update
thedeepdive.cls9.com.
