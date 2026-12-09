# video-studio

Templates for my reel editing styles, rendered with Remotion.

| Style | Status |
|---|---|
| Whiteout | Template ready (`src/styles/Whiteout.tsx`) |
| Caption edit, b-roll style, card list, split screen, paper drawer, layered head | Built once footage is in `public/` |

## Tools

- **Remotion**: React to MP4. Lucide supplies the icons.
- **tools/transcribe.py**: word-timed captions (faster-whisper).
  `.venv/bin/python tools/transcribe.py public/clip.mp4 public/words.json`
- **tools/cutout.py**: cuts the person out of the clip, onto a transparent background (RobustVideoMatting).
  `.venv/bin/python tools/cutout.py public/clip.mp4 public/cutout.webm`

## Setup

```bash
bash video-studio/setup.sh
```

Preview a frame: `npx remotion still src/index.ts Whiteout out/whiteout.png --frame=40`
Render: `npx remotion render src/index.ts Whiteout out/whiteout.mp4`

Footage, models and renders are git-ignored.
