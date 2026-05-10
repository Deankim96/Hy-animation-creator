# Hyperframe Animation Pipeline

Hyperframe.io 기반 IB 교육용 한국어 영상 제작 파이프라인. 한 프로젝트로 **유튜브 가로(16:9) + 쇼츠 세로(9:16)** 두 비율을 동시 산출. 얼굴 노출 없이 모션 그래픽 + 보이스오버.

## 워크플로우

1. **스크립트 작성** — Claude가 `01_script.md`를 작성, 사용자에게 전달
2. **녹음** — 사용자가 스크립트 읽으며 mp4 녹음 → `recordings/voice.mp4`
3. **전사** — `scripts/transcribe.sh`가 whisper.cpp(large-v3)로 한국어 SRT + 단어 타임스탬프 자동 생성
4. **스토리보드** — Claude가 SRT 기반으로 `02_storyboard.md` (씬별 가로/세로 레이아웃) 작성
5. **모션 제작** — Hyperframe.io에서 multi-canvas로 가로/세로 동시 제작
6. **Mux** — `scripts/mux_final.sh`가 영상 + 오디오 + 자막을 결합하여 `output/` 산출

## 빠른 시작

```bash
# 일회성 셋업 (whisper.cpp 빌드 + large-v3 모델 다운로드)
bash scripts/setup_whisper.sh

# 새 프로젝트 시작
bash scripts/new_project.sh ib-math-vector-intro
# → projects/001_ib-math-vector-intro/ 생성

# 사용자 녹음 도착 후
bash scripts/transcribe.sh projects/001_ib-math-vector-intro

# Hyperframe export 도착 후
bash scripts/mux_final.sh projects/001_ib-math-vector-intro
```

## 폴더

- `shared/brand/` — IBSOLUTION 디자인 시스템 (Claude Design 핸드오프). 모든 영상의 시각 단일 소스.
- `shared/templates/` — 스크립트/스토리보드/Hyperframe 스타터 템플릿.
- `scripts/` — 자동화 스크립트.
- `projects/NNN_slug/` — 개별 영상 프로젝트.

## 디자인 시스템

`shared/brand/colors_and_type.css`와 `shared/brand/design-tokens.json`이 단일 소스. 모든 영상은 베이지/크림/골드 팔레트 + Pretendard medium + 부드러운 모션 톤을 따른다. 자세한 모션 규칙은 `shared/brand/motion-spec.md` 참고.
