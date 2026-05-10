#!/usr/bin/env bash
# Transcribe project recording with whisper.cpp (large-v3, Korean)
# usage: transcribe.sh <project_dir>
set -euo pipefail

if [ $# -lt 1 ]; then
  echo "usage: transcribe.sh <project_dir>"
  exit 1
fi

P="$1"
REPO_ROOT="$(cd "$(dirname "$0")/.." && pwd)"
ENV_FILE="$REPO_ROOT/shared/whisper.env"
PROMPT_FILE="$REPO_ROOT/shared/transcribe-prompts.md"

if [ ! -f "$ENV_FILE" ]; then
  echo "ERROR: $ENV_FILE not found. Run scripts/setup_whisper.sh first."
  exit 1
fi
# shellcheck source=/dev/null
source "$ENV_FILE"

WAV="$P/recordings/voice.wav"
if [ ! -f "$WAV" ]; then
  echo "[transcribe] $WAV missing, extracting from mp4"
  bash "$REPO_ROOT/scripts/extract_audio.sh" "$P"
fi

mkdir -p "$P/transcripts"
OUT_BASE="$P/transcripts/voice"

# Extract first fenced code block from transcribe-prompts.md as initial prompt
PROMPT=""
if [ -f "$PROMPT_FILE" ]; then
  PROMPT="$(awk '/^```$/{flag=!flag; next} flag' "$PROMPT_FILE" | head -c 800 || true)"
fi

# Build whisper.cpp command — flags work for both whisper-cli and main
ARGS=(
  -m "$WHISPER_MODEL"
  -f "$WAV"
  -l "${WHISPER_LANG:-ko}"
  --output-srt
  --output-json-full
  --max-len 30
  -of "$OUT_BASE"
  -t 8
  -p 1
)

if [ -n "$PROMPT" ]; then
  ARGS+=(--prompt "$PROMPT")
fi

echo "[transcribe] Running whisper.cpp on $WAV"
"$WHISPER_BIN" "${ARGS[@]}"

echo ""
echo "[transcribe] ✅ Done"
echo "  SRT:  $OUT_BASE.srt"
echo "  JSON: $OUT_BASE.json"
