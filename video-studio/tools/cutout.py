"""Cut the person out of a video (for the "layered head" style).

Usage:
  .venv/bin/python tools/cutout.py input.mp4 public/cutout.webm

Writes a VP9 WebM with a transparent background. In Remotion, stack:
  1. the original clip, 2. your text, 3. this cutout (with `transparent`).
"""
import subprocess
import sys

import cv2
import numpy as np
import onnxruntime as ort

MODEL = "models/rvm_mobilenetv3_fp32.onnx"


def main(src_path: str, out_path: str) -> None:
    cap = cv2.VideoCapture(src_path)
    if not cap.isOpened():
        sys.exit(f"Can't open {src_path}")
    fps = cap.get(cv2.CAP_PROP_FPS) or 30
    w = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))
    h = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))

    sess = ort.InferenceSession(MODEL, providers=["CPUExecutionProvider"])
    rec = [np.zeros([1, 1, 1, 1], dtype=np.float32)] * 4
    # Smaller ratio = faster; 0.25 suits 1080p portrait talking heads.
    ratio = np.array([0.25 if max(w, h) >= 1080 else 0.4], dtype=np.float32)

    ff = subprocess.Popen(
        [
            "ffmpeg", "-y", "-loglevel", "error",
            "-f", "rawvideo", "-pix_fmt", "rgba", "-s", f"{w}x{h}", "-r", str(fps), "-i", "-",
            "-c:v", "libvpx-vp9", "-pix_fmt", "yuva420p", "-b:v", "4M", "-auto-alt-ref", "0",
            out_path,
        ],
        stdin=subprocess.PIPE,
    )

    n = 0
    while True:
        ok, frame = cap.read()
        if not ok:
            break
        rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
        src = (rgb.astype(np.float32) / 255.0).transpose(2, 0, 1)[None]
        fgr, pha, *rec = sess.run(None, {
            "src": src, "r1i": rec[0], "r2i": rec[1], "r3i": rec[2], "r4i": rec[3],
            "downsample_ratio": ratio,
        })
        alpha = (pha[0, 0] * 255).clip(0, 255).astype(np.uint8)
        rgba = np.dstack([rgb, alpha])
        ff.stdin.write(rgba.tobytes())
        n += 1
        if n % 30 == 0:
            print(f"{n} frames", flush=True)

    cap.release()
    ff.stdin.close()
    ff.wait()
    print(f"Done: {n} frames -> {out_path}")


if __name__ == "__main__":
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    main(sys.argv[1], sys.argv[2])
