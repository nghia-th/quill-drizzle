# Shorts

Each folder is one vertical video (1080x1920, 30 fps) drawn in code. `puddle` is "Where did the puddle go?".

- `script.json`: the lines, who says them, and minimum scene lengths
- `voice.mjs`: speaks each line with Kokoro (Apache 2.0) and writes `timing.json`
- `audio.py`: original music and effects, mixed with the voices
- `scene.html`: the characters and animation
- `render.js`: renders the MP4 (needs Playwright and ffmpeg)

```
node voice.mjs <models-dir> <voice-dir>
export TIMING=<voice-dir>/timing.json
python3 audio.py mix.wav <voice-dir>
node render.js raw.mp4 mix.wav
ffmpeg -i raw.mp4 -c:v copy -af loudnorm=I=-15:TP=-1.5:LRA=7 -ar 48000 -c:a aac -b:a 192k out.mp4
```

## Videos with the shared cast

`rainbow`, `fireflies` and `shadow` each hold only a `script.json` (lines, music, effect cues) and a `scene.js`. Everything else is in `lib/`: the characters (`cast.js`), `voice.mjs`, `audio.py` and `render.js`.

```
node voice.mjs <models-dir> <voice-root> rainbow/script.json    # from a copy next to kokoro-js
python3 lib/audio.py <voice-root>/rainbow rainbow.wav
node lib/render.js rainbow <voice-root>/rainbow/timing.json rainbow.mp4 rainbow.wav
```

Add `--stills` to `render.js` (with a folder as the output) for one picture per scene.

Font: Fredoka, SIL Open Font License (see `lib/fredoka-LICENSE.txt`).
