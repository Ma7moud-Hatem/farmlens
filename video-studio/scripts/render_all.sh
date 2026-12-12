#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")/.."

PYTHON_BIN="../node/rpi/.venv/bin/python"
if [ ! -x "$PYTHON_BIN" ]; then
  PYTHON_BIN="python3"
fi

echo "=== [1/4] Mastering & conforming media ==="
"$PYTHON_BIN" scripts/preprocess_media.py

echo "=== [2/4] Synthesizing 48 kHz SFX & ambient bed ==="
"$PYTHON_BIN" scripts/generate_sfx.py

export NODE_OPTIONS="--max-old-space-size=3072"

echo "=== [3/4] Rendering Video 1 (Scientific Story & Evidence Separation) ==="
npx remotion render src/index.ts Video1Scientific out/v1_master.mp4 \
  --codec h264 \
  --crf 17 \
  --concurrency=2 \
  --image-format=jpeg \
  --jpeg-quality=92 \
  --overwrite

echo "=== [4/4] Rendering Video 2 (Live Prototype & Fault Injection) ==="
npx remotion render src/index.ts Video2Demo out/v2_master.mp4 \
  --codec h264 \
  --crf 17 \
  --concurrency=2 \
  --image-format=jpeg \
  --jpeg-quality=92 \
  --overwrite

echo "=== Done! Outputs: out/v1_master.mp4 & out/v2_master.mp4 ==="
