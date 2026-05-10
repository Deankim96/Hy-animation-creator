# Hyperframe.io 작업 체크리스트 — 001_ib-school-selection

이 프로젝트는 모든 사전 준비가 완료되었습니다. 아래 순서대로 Hyperframe.io에서 작업하시면 됩니다.

## 0. 준비된 자산 (이미 존재)

| 종류 | 경로 | 용도 |
|---|---|---|
| 오디오 (AAC) | `recordings/voice.m4a` (1.7MB, 73.7s) | Hyperframe 오디오 트랙 import |
| 자막 (교정본) | `transcripts/voice_corrected.srt` (15 cue) | Hyperframe SRT import |
| 자막 (단어 단위 JSON) | `transcripts/voice.json` | 정밀 동기화 필요 시 |
| 로고 | `assets/ibsolution-logo.svg` | 우상단 워터마크 |
| S2 배경 | `assets/images/s2-context-bg.png` | opacity 0.10 wash |
| S6 배경 | `assets/images/s6-cta-bg.png` | opacity 0.15 wash |
| 디자인 토큰 | `../../shared/brand/design-tokens.json` | 색상/타입/모션 단일 소스 |
| 스토리보드 | `02_storyboard.md` | 씬별 레이아웃·모션 명세 |
| 스타터 가이드 | `03_hyperframe-notes.md` | 캔버스/컴포넌트 셋업 |

## 1. 프로젝트 생성 (Hyperframe.io)
- [ ] New Project → 이름 `001_ib-school-selection`
- [ ] Canvas 1: **Horizontal** 1920×1080 @ 30fps
- [ ] Canvas 2: **Vertical** 1080×1920 @ 30fps

## 2. 디자인 토큰 등록 (8개 컬러 + 8개 타입 스타일)

`shared/brand/design-tokens.json` 참조.

### Color swatches
- `cream-white` `#FDF8F3`
- `warm-gray` `#F5F2ED`
- `beige-light` `#E8DCC6`
- `beige-secondary` `#B8A082`
- `beige-primary` `#8A7968`
- `beige-dark` `#6B5B4F`
- `accent-gold` `#C9A876`
- `dark-bg` `#0F0A06`

### Type styles (Pretendard, weight 500 medium 기본)
- H1/Hero 96px (-0.01em)
- H2/Section 64px (-0.005em)
- H3/Card 40px
- Lead 28px (weight 400)
- Body 24px (weight 400)
- Eyebrow 24px UPPERCASE +0.12em
- Subtitle-H 36px / Subtitle-V 44px

### Easing
- ease-out: `cubic-bezier(0.16, 1, 0.3, 1)`
- ease-spring: `cubic-bezier(0.34, 1.56, 0.64, 1)`

## 3. 오디오 + 자막 import
- [ ] `recordings/voice.m4a`를 두 캔버스 모두에 오디오 트랙으로 import (시작 0:00)
- [ ] `transcripts/voice_corrected.srt`를 자막 layer로 import — 박스 fill `#0F0A06 @ 85%`, border `1.5px #C9A876`, radius 9999px

## 4. 마스터 컴포넌트 5개 만들기
1. `EyebrowGoldRule` — eyebrow text + gold rule (4rem × 4px scaleX 0.6s ease-out)
2. `SubtitlePill` — 다크 알약 (cream/dark 두 variant)
3. `FloatingCard` — `bg-white/70 + blur 6px + border beige-light/50 + radius 16px`
4. `StatTriplet` — gold 숫자 + beige 라벨
5. `GoldSweepTransition` — 챕터 전환용 골드 띠

## 5. 6개 씬 빌드 (스토리보드 따라)

| # | 시간 | 톤 | 핵심 요소 |
|---|------|-----|-----------|
| S1 | 0:00–0:04.2 | Cream | Hook H1 두 줄 |
| S2 | 0:04.2–0:14.5 | Cream + image | StatTriplet (30+ 카운터) |
| S3 | 0:14.5–0:28.0 | **Dark `#0F0A06`** | 골드 키 메시지 강조 |
| S4 | 0:28.0–0:53.1 | Cream | 4개 카드 grid (가로) / stack (세로) |
| S5 | 0:53.1–1:07.2 | Cream + warm band | 좌(유형)/우(매칭) 2분할 |
| S6 | 1:07.2–1:13.7 | Cream + gold glow | CTA pill |

상세 모션 타임라인은 [02_storyboard.md](02_storyboard.md)의 각 씬 섹션 참고.

## 6. Export
- [ ] Horizontal 캔버스 → `output/horizontal_raw.mp4` (H.264, 1920×1080, 30fps, 오디오 포함)
- [ ] Vertical 캔버스 → `output/vertical_raw.mp4` (H.264, 1080×1920, 30fps, 오디오 포함)

## 7. 최종 mux

오디오/자막이 export에 이미 포함되어 있다면 mux 스크립트는 불필요. 자막만 별도로 burn-in 하고 싶으면:

```bash
bash scripts/mux_final.sh projects/001_ib-school-selection --burn-subs
```

> 참고: `mux_final.sh`는 자막 burn-in 시 `voice.srt`를 사용하므로, 교정본을 적용하려면 사용 전에 `voice.srt`를 `voice_corrected.srt`로 덮어쓰거나 스크립트를 수정.

---

## 진행 상태
- [x] 스크립트 (01_script.md)
- [x] 녹음 (recordings/voice.mp4, 73.7s)
- [x] 전사 (voice.srt + voice.json + voice_corrected.srt)
- [x] 스토리보드 (02_storyboard.md)
- [x] 자산 준비 (logo, 배경 이미지, AAC 오디오)
- [ ] **Hyperframe 작업** ← 다음 단계
- [ ] Export & mux
