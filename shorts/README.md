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

Font: Fredoka, SIL Open Font License (see `puddle/fredoka-LICENSE.txt`).
