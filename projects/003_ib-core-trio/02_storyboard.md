# Storyboard — IB Core 3종 세트 — TOK, EE, CAS

> 모든 씬은 IBSOLUTION 디자인 시스템(`shared/brand/`)을 따른다.
> 컬러: `#FDF8F3` 배경 / `#6B5B4F` 텍스트 / `#C9A876` 골드 액센트
> 타입: Pretendard medium(500), bold 금지
> 모션: fade-up 0.6s ease-out 기본 / 강조는 lift(1.02× + −8px)

## 캔버스
- **가로(Horizontal)**: 1920×1080 @ 30fps, safe margin 80px
- **세로(Vertical)**: 1080×1920 @ 30fps, safe margin 60px

---

## 씬 인덱스

| # | 시간 | 제목 | 활성 자막 cue |
|---|------|------|---------------|
| S1 | 0:00–0:08 | 오프닝 | 1–2 |
| S2 | 0:08–0:25 | 컨텍스트 | 3–6 |
| S3 | 0:25–0:50 | 핵심 1 | 7–11 |
| S4 | 0:50–1:15 | 핵심 2 | 12–16 |
| S5 | 1:15–1:30 | CTA | 17–18 |

---

## S1 — 오프닝 (0:00–0:08)

**내레이션**: {{S1_NARRATION}}

**활성 SRT cue**: voice.srt#1–2

### 가로 16:9 레이아웃
```
┌─────────────────────────────────────────────────┐
│ [상단 좌측 80px]                                 │
│   eyebrow: PREMIUM IB EDUCATION                  │
│   gold rule (4rem×4px, #C9A876, scaleX entry)    │
│   H1 (96px medium): IB Core 3종 세트 — TOK, EE, CAS                    │
│                                                  │
│ [중앙 우측]                                       │
│   floating card (rounded-2xl, white/70, blur)    │
│   - 핵심 키워드 한 줄                             │
│                                                  │
│ [하단 자막 영역, y=960~1040]                      │
│   다크 알약 + 골드 보더, 자막 cue 표시            │
└─────────────────────────────────────────────────┘
```

### 세로 9:16 레이아웃
```
┌──────────────────┐
│ [상단 200px]      │
│  eyebrow         │
│  gold rule       │
│                  │
│ [중앙]            │
│  H1 64px         │
│  (2~3줄 wrap)    │
│                  │
│ [하단 자막 360px] │
│  알약 자막        │
└──────────────────┘
```

### 모션
- t=0.0s: 배경 그라디언트 정착 (페이드 0.4s)
- t=0.2s: eyebrow fade-up 0.6s
- t=0.5s: gold rule scaleX 0→1, 0.6s ease-out
- t=0.8s: H1 fade-up 0.6s, stagger 0.1s per word (선택)
- t=1.4s: floating card fade-up 0.6s

### 자산
- 배경: `shared/brand/assets/marketing-summer.png` (opacity 0.15) 또는 그라디언트만
- 로고: `shared/brand/assets/ibsolution-logo.svg` (우측 상단 64px)

### 자막
- cue 1: "{{S1_CUE_1}}"
- cue 2: "{{S1_CUE_2}}"

---

## S2 — 컨텍스트 (0:08–0:25)

(S1과 동일 구조로 반복)

---

## 자막 동기화 규칙

- whisper.cpp `voice.json`의 단어 타임스탬프 사용
- 가로 자막 위치: y=960px (1080의 89%), 박스 너비 max 1600px
- 세로 자막 위치: y=1560px (1920의 81%), 박스 너비 max 920px
- 한 cue 노출 시간 ≥1.2s, 다음 cue로 전환 시 100ms cross-fade
- 줄바꿈: 가로 30자 / 세로 18자 초과 시 자동 2줄

## 검수 체크리스트

- [ ] 모든 텍스트가 safe area 내부
- [ ] 자막과 콘텐츠 간 갭 ≥80px(가로) / ≥120px(세로)
- [ ] 컬러는 `design-tokens.json` 토큰만 사용
- [ ] heading은 medium(500) — bold 없음
- [ ] 모션 duration·easing이 `motion-spec.md`와 일치
- [ ] 가로/세로 두 캔버스 모두 export 가능 상태
