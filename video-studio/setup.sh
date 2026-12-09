#!/usr/bin/env bash
# Rebuild the video tools in a fresh workspace. Safe to run twice.
set -euo pipefail
cd "$(dirname "$0")"
npm install --no-audit --no-fund
[ -d .venv ] || python3 -m venv .venv
.venv/bin/pip install -q faster-whisper onnxruntime opencv-python-headless numpy
mkdir -p models
[ -f models/rvm_mobilenetv3_fp32.onnx ] || curl -sSL -o models/rvm_mobilenetv3_fp32.onnx \
  https://github.com/PeterL1n/RobustVideoMatting/releases/download/v1.0.0/rvm_mobilenetv3_fp32.onnx
HF_HUB_DISABLE_XET=1 HF_HOME="$PWD/models/hf" .venv/bin/python -c \
  "from faster_whisper import WhisperModel; WhisperModel('small', device='cpu', compute_type='int8')"
echo "video-studio ready"
