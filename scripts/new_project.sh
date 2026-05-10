#!/usr/bin/env bash
# 새 프로젝트 폴더 스캐폴드: projects/NNN_<slug>/
# usage: new_project.sh <slug> [title]
set -euo pipefail

if [ $# -lt 1 ]; then
  echo "usage: new_project.sh <slug> [title]"
  exit 1
fi

SLUG="$1"
TITLE="${2:-$1}"
REPO_ROOT="$(cd "$(dirname "$0")/.." && pwd)"
PROJECTS_DIR="$REPO_ROOT/projects"

mkdir -p "$PROJECTS_DIR"

# Next number
LAST_NUM=$(ls -1 "$PROJECTS_DIR" 2>/dev/null | grep -E '^[0-9]{3}_' | sed -E 's/^([0-9]{3})_.*/\1/' | sort -n | tail -1 || true)
if [ -z "$LAST_NUM" ]; then
  N="001"
else
  N=$(printf "%03d" $((10#$LAST_NUM + 1)))
fi

DIR="$PROJECTS_DIR/${N}_${SLUG}"
if [ -e "$DIR" ]; then
  echo "ERROR: $DIR already exists"
  exit 1
fi

mkdir -p "$DIR"/{recordings,transcripts,assets/{images,icons,equations},output}

# meta.yaml
cat > "$DIR/meta.yaml" <<EOF
id: ${N}_${SLUG}
title: "$TITLE"
slug: $SLUG
status: scripting   # scripting | recorded | transcribed | storyboarded | animating | done
created: $(date -u +"%Y-%m-%d")
duration_target: "60-120s"
formats:
  - horizontal: 1920x1080@30
  - vertical:   1080x1920@30
hyperframe_url: ""
notes: ""
EOF

# Seed script + storyboard from templates
TPL="$REPO_ROOT/shared/templates"
sed "s/{{TITLE}}/$TITLE/g" "$TPL/script-template.md"     > "$DIR/01_script.md"
sed "s/{{TITLE}}/$TITLE/g" "$TPL/storyboard-template.md" > "$DIR/02_storyboard.md"
cp "$TPL/hyperframe-starter.md"                          "$DIR/03_hyperframe-notes.md"

echo "✅ Created $DIR"
echo ""
echo "Next steps:"
echo "  1) Edit  $DIR/01_script.md"
echo "  2) User records mp4 → $DIR/recordings/voice.mp4"
echo "  3) bash scripts/transcribe.sh $DIR"
echo "  4) Edit  $DIR/02_storyboard.md based on SRT timestamps"
echo "  5) Build in Hyperframe.io, export to $DIR/output/{horizontal,vertical}_raw.mp4"
echo "  6) bash scripts/mux_final.sh $DIR"
