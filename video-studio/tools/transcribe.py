"""Word-level captions for a clip (caption edit, layered head, b-roll styles).

Usage:
  .venv/bin/python tools/transcribe.py public/clip.mp4 public/words.json

Writes [{"word": "applying", "start": 3.42, "end": 3.88}, ...] for Remotion to time each word.
Handles English, Hindi and Hinglish; pass a language code as a 3rd arg to force one (e.g. "en").
"""
import json
import os
import subprocess
import sys

import numpy as np

os.environ.setdefault("HF_HOME", os.path.join(os.path.dirname(__file__), "..", "models", "hf"))
os.environ.setdefault("HF_HUB_DISABLE_XET", "1")

from faster_whisper import WhisperModel  # noqa: E402


def load_audio(src: str) -> np.ndarray:
    """Decode any video/audio file to 16 kHz mono float32 with ffmpeg."""
    raw = subprocess.run(
        ["ffmpeg", "-loglevel", "error", "-i", src, "-f", "s16le", "-ac", "1", "-ar", "16000", "-"],
        capture_output=True, check=True,
    ).stdout
    return np.frombuffer(raw, np.int16).astype(np.float32) / 32768.0


def main(src: str, out: str, language: str | None = None) -> None:
    model = WhisperModel("small", device="cpu", compute_type="int8")
    segments, info = model.transcribe(load_audio(src), word_timestamps=True, language=language, vad_filter=True)
    words = []
    for seg in segments:
        for w in seg.words or []:
            words.append({"word": w.word.strip(), "start": round(w.start, 3), "end": round(w.end, 3)})
    with open(out, "w", encoding="utf-8") as f:
        json.dump(words, f, ensure_ascii=False, indent=1)
    print(f"Detected {info.language}; wrote {len(words)} words -> {out}")


if __name__ == "__main__":
    if len(sys.argv) not in (3, 4):
        sys.exit(__doc__)
    main(sys.argv[1], sys.argv[2], sys.argv[3] if len(sys.argv) == 4 else None)
