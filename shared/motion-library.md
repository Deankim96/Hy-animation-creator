# Motion Library — 자주 쓰는 패턴 카탈로그

씬 빌딩 블록. `motion-spec.md`의 원칙을 구체적인 키프레임으로 풀어둔 카탈로그.

## A. Entry Patterns

### A1. Fade Up (default)
- properties: `opacity 0→1`, `y +20→0`
- 0.6s, ease-out
- 사용처: 모든 텍스트, 카드 등장 기본값

### A2. Stagger Group
- 부모: 즉시 등장
- 자식: A1 + 자식간 0.15s 지연
- 사용처: stat triplet, 카드 그리드, bullet list

### A3. Gold Rule Reveal
- `scaleX 0→1` from left
- 0.6s, ease-out
- eyebrow 등장 0.3s 후 시작
- 사용처: 섹션 헤더 골드 막대

### A4. Icon Spring In
- `rotate -180→0`, `scale 0→1`
- 0.5s, ease-spring
- 사용처: 체크/아이콘 강조

## B. Emphasis Patterns

### B1. Lift
- `scale 1→1.02`, `y 0→-8`, shadow +xl
- 0.4s, ease-out
- 사용처: 카드 주목, 리스트 항목 hover 대체

### B2. Counter Pulse
- 카운트업 1.2s ease-out
- 종료 시 `scale 1→1.05→1` 0.3s 펄스
- 사용처: 숫자 강조 (점수, 학생 수)

### B3. Color Highlight
- `color: #6B5B4F → #C9A876` over 0.3s
- 키워드 강조 시
- 사용처: 본문 중 핵심 단어

## C. Transition Patterns

### C1. Cross-fade
- 0.5s opacity swap
- 사용처: 씬 간 기본 전환

### C2. Gold Sweep
- 좌→우로 골드 띠 통과 (0.7s), 통과 중간 시점에 새 씬 reveal
- 사용처: 챕터 분리 (S2→S3 같은 큰 단락 전환)

### C3. Stack Out, Stack In
- 현재 씬 콘텐츠 fade-down 0.4s → 다음 씬 fade-up 0.4s (overlap 0.1s)
- 사용처: 같은 컨텍스트 내 슬라이드 전환

## D. Subtitle Patterns

### D1. Pill Cue Swap
- 박스 위치 고정
- 텍스트 노드만 0.1s opacity swap
- 사용처: 모든 자막 cue 전환

### D2. Two-line Wrap
- 한 줄 초과 시 박스 height 0.2s ease-out으로 늘어남
- 사용처: 가로 30자/세로 18자 초과 시 자동

## E. Backgrounds

### E1. Gradient Hold
- 시그니처 그라디언트 정적
- 미세한 noise/grain 옵션 (5%)
- 사용처: 밝은 톤 씬 기본 배경

### E2. Dark Hold
- `#0F0A06` 단색
- 사용처: 강조 씬, 핵심 메시지

### E3. Image Wash
- 마케팅 이미지 opacity 15% + 그라디언트 오버레이
- 사용처: 강사 소개, 아카데미 소개 씬

## F. Hyperframe 키프레임 치트시트

| 패턴 | 키프레임 0% | 키프레임 100% | duration | easing |
|---|---|---|---|---|
| A1 Fade Up | opacity 0, y 20 | opacity 1, y 0 | 600ms | ease-out |
| A3 Gold Rule | scaleX 0, anchor left | scaleX 1 | 600ms | ease-out |
| A4 Icon Spring | rotate -180, scale 0 | rotate 0, scale 1 | 500ms | ease-spring |
| B1 Lift | scale 1, y 0 | scale 1.02, y -8 | 400ms | ease-out |
| C2 Gold Sweep | x -100%, opacity 1 | x 100%, opacity 1 | 700ms | ease-out |

## G. 금지 패턴 (재확인)

❌ Bounce / elastic / overshoot (icon spring 외)
❌ Blur / motion blur 트랜지션
❌ Particle / sparkle / 3D rotation
❌ 차가운 회색·파랑 그림자
❌ Heavy bold(700+) 텍스트
