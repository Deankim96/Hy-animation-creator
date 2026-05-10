#!/usr/bin/env bash
# mp4 → wav (16kHz mono PCM) for whisper.cpp
set -euo pipefail

if [ $# -lt 1 ]; then
  echo "usage: extract_audio.sh <project_dir>"
  exit 1
fi

P="$1"
SRC="$P/recordings/voice.mp4"
DST="$P/recordings/voice.wav"

if [ ! -f "$SRC" ]; then
  echo "ERROR: $SRC not found"
  exit 1
fi

mkdir -p "$P/recordings"
ffmpeg -y -i "$SRC" -ar 16000 -ac 1 -c:a pcm_s16le "$DST"
echo "[extract] $DST"
