# Hyperframe Starter Guide

신규 프로젝트마다 Hyperframe.io에서 동일한 셋업을 적용한다. 디자인 토큰을 캔버스에 미리 박아두고, 가로/세로 두 캔버스를 multi-canvas로 운영.

## 1. 프로젝트 생성

1. Hyperframe.io 접속 → New Project
2. 이름: `{NNN_slug}` (로컬 폴더명과 일치)
3. Template: Blank

## 2. 멀티 캔버스 설정

- Canvas 1: **Horizontal** 1920×1080, 30fps
- Canvas 2: **Vertical** 1080×1920, 30fps
- 두 캔버스는 같은 컴포넌트 라이브러리를 공유 (Hyperframe의 component instances 기능)

## 3. 디자인 토큰 주입

`shared/brand/design-tokens.json`을 보고 다음을 캔버스에 등록:

### Color Swatches (라이브러리 → Color)
| 이름 | Hex |
|---|---|
| cream-white | #FDF8F3 |
| warm-gray | #F5F2ED |
| beige-light | #E8DCC6 |
| beige-secondary | #B8A082 |
| beige-primary | #8A7968 |
| beige-dark | #6B5B4F |
| accent-gold | #C9A876 |
| dark-bg | #0F0A06 |

### Type Styles (라이브러리 → Text Style)
| 이름 | Family | Size | Weight | Letter-spacing |
|---|---|---|---|---|
| H1/Hero | Pretendard | 96 | 500 | -0.01em |
| H2/Section | Pretendard | 64 | 500 | -0.005em |
| H3/Card | Pretendard | 40 | 500 | 0 |
| Lead | Pretendard | 28 | 400 | 0 |
| Body | Pretendard | 24 | 400 | 0 |
| Eyebrow | Pretendard | 24 | 500 | 0.12em (UPPERCASE) |
| Subtitle-H | Pretendard | 36 | 500 | 0 |
| Subtitle-V | Pretendard | 44 | 500 | 0 |

### Easing Presets
- `ease-out`: cubic-bezier(0.16, 1, 0.3, 1)
- `ease-spring`: cubic-bezier(0.34, 1.56, 0.64, 1)

## 4. 마스터 컴포넌트

다음 컴포넌트를 라이브러리에 만들고 모든 씬에서 instance로 재사용:

1. **EyebrowGoldRule** — eyebrow text + gold rule (4rem×4px scaleX 0.6s ease-out)
2. **SubtitlePill** — 다크 알약 자막 박스 (cream-bg / vertical-bg 두 variant)
3. **FloatingCard** — bg-white/70 backdrop-blur, border beige-light/50, radius 16px
4. **StatTriplet** — 골드 숫자 + 베이지 라벨 가운데 정렬
5. **GoldSweepTransition** — 씬 전환용 골드 띠

## 5. 자산 import

`shared/brand/assets/`에서 가져오기:
- `ibsolution-logo.svg` (우상단 워터마크용)
- `marketing-summer.png`, `marketing-teachers.png`, `marketing-interior.png`, `marketing-plan.png` (배경 레이어용)

## 6. 자막 layer

- 두 캔버스 모두 자막 layer를 최상단에 잠금 처리
- 자막 텍스트는 SRT cue 시간에 맞춰 키프레임 자동 정렬 (Hyperframe SRT import 기능 사용 가능 시)
- 박스 fill `#0F0A06 @ 85%`, border `1.5px #C9A876`, radius 9999px

## 7. Export 설정

- 가로: H.264, 1920×1080, 30fps, 고음질 비활성(오디오는 mux 단계에서 추가)
- 세로: H.264, 1080×1920, 30fps, 음성 트랙 포함하지 않음
- 산출물 → 로컬 `projects/NNN_slug/output/`로 다운로드:
  - `horizontal_raw.mp4`
  - `vertical_raw.mp4`

## 8. Mux

```bash
bash scripts/mux_final.sh projects/NNN_slug
```

→ `output/horizontal_1920x1080.mp4`, `output/vertical_1080x1920.mp4` 생성 (오디오 + 자막 burn-in 옵션).
