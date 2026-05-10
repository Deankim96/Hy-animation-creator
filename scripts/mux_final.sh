#!/usr/bin/env bash
# Hyperframe export(가로/세로 raw mp4) + voice 오디오 + SRT 자막 → 최종 mp4
# usage: mux_final.sh <project_dir> [--burn-subs]
set -euo pipefail

if [ $# -lt 1 ]; then
  echo "usage: mux_final.sh <project_dir> [--burn-subs]"
  exit 1
fi

P="$1"
BURN=0
[ "${2:-}" = "--burn-subs" ] && BURN=1

VOICE="$P/recordings/voice.mp4"
SRT="$P/transcripts/voice.srt"
H_RAW="$P/output/horizontal_raw.mp4"
V_RAW="$P/output/vertical_raw.mp4"
H_OUT="$P/output/horizontal_1920x1080.mp4"
V_OUT="$P/output/vertical_1080x1920.mp4"

[ -f "$VOICE" ] || { echo "ERROR: $VOICE missing"; exit 1; }

mux_one() {
  local raw="$1" out="$2" w="$3" h="$4"
  if [ ! -f "$raw" ]; then
    echo "[mux] SKIP $raw not found"
    return
  fi
  echo "[mux] $raw + audio → $out"
  if [ "$BURN" = "1" ] && [ -f "$SRT" ]; then
    # Burn subtitles into video, mux voice audio (replacing any existing track)
    ffmpeg -y -i "$raw" -i "$VOICE" \
      -vf "subtitles=$SRT:force_style='FontName=Pretendard,FontSize=18,PrimaryColour=&HFFFFFF&,BorderStyle=1,Outline=1,Shadow=0,Alignment=2,MarginV=60'" \
      -map 0:v:0 -map 1:a:0 \
      -c:v libx264 -preset slow -crf 18 -pix_fmt yuv420p \
      -c:a aac -b:a 192k -shortest \
      "$out"
  else
    ffmpeg -y -i "$raw" -i "$VOICE" \
      -map 0:v:0 -map 1:a:0 \
      -c:v copy \
      -c:a aac -b:a 192k -shortest \
      "$out"
  fi
}

mux_one "$H_RAW" "$H_OUT" 1920 1080
mux_one "$V_RAW" "$V_OUT" 1080 1920

echo ""
echo "[mux] ✅ Done"
ls -la "$P/output/"*.mp4 2>/dev/null || true
