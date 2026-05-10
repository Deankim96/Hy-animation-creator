# IBSOLUTION Motion Spec — Web → Video Translation

이 문서는 IBSOLUTION 웹사이트의 Framer Motion 패턴을 Hyperframe 영상 모션으로 번역한 규칙이다. 모든 영상 씬은 이 사양을 기본값으로 사용한다.

## 1. 핵심 원칙

- **조용한 모션** — 웹사이트가 medium(500) weight를 쓰듯, 모션도 가볍고 절제됨. 큰 도약·바운스·튕김 금지.
- **베이지 톤만 사용** — 그림자/하이라이트는 차가운 회색·파랑 절대 금지. `rgba(107,91,79,*)` 또는 `rgba(201,168,118,*)`.
- **정적 hero, 살아있는 디테일** — 큰 타이틀은 한 번 정착하면 거의 움직이지 않고, 자잘한 디테일(아이콘, 카운터, gold rule)이 살아 움직임.

## 2. 표준 Entry — Fade Up

모든 텍스트/카드의 기본 등장.
- `opacity: 0 → 1`
- `y: +20px → 0`
- duration: **0.6s**
- easing: `cubic-bezier(0.16, 1, 0.3, 1)` (--ease-out)

## 3. Stagger

부모 컨테이너가 자식 요소를 차례로 등장시킬 때 — 자식 간 **0.1~0.2s** 지연. 카드 그리드는 0.15s, stat triplet은 0.1s.

## 4. 강조 — Lift (웹의 hover 대체)

영상에서 "주목" 신호를 줄 때:
- `scale: 1 → 1.02`
- `y: 0 → -8px`
- shadow: `0 20px 40px rgba(138,121,104,0.18)` (--shadow-xl, beige-tinted)
- duration: 0.4s

## 5. Icon Spring In

체크/Award/BookOpen 같은 시그니처 아이콘:
- `rotate: -180° → 0°`
- `scale: 0 → 1`
- easing: `cubic-bezier(0.34, 1.56, 0.64, 1)` (--ease-spring), stiffness 200 느낌

## 6. Hero Text Rotation

3개의 한국어 문구를 순환 노출:
- 인터벌: **3초**
- 크로스페이드 + `translateY: 4px`
- duration: 700ms ease-in-out

예: `월드 탑 클래스 강사진` → `Imperial College London, Princeton, UCL 출신 강사진` → `품격있는 프리미엄 교육과 완벽한 학습 환경`

## 7. Gold Rule (브랜드 시그니처)

섹션 헤더 아래 **4rem × 4px 골드 막대**.
- 등장 모션: `scaleX: 0 → 1` from left, 0.6s ease-out, eyebrow가 fade-in 끝날 때 시작
- 색: `#C9A876`
- border-radius: 9999px (둥근 끝)

## 8. Counter / ValueTracker

`1,000+`, `IB 7점` 같은 숫자 강조:
- 0 → 목표값까지 1.2s 동안 카운트업
- easing: --ease-out
- 폰트: Pretendard medium, `--accent-gold` 색
- 카운트가 끝나면 살짝 `scale: 1 → 1.05 → 1` (0.3s) 펄스 한 번

## 9. Page Transition (씬 전환)

씬 간 전환 — 두 가지만 사용:
1. **Cross-fade** (기본): 0.5s, `--ease-out`
2. **Sweep**: 골드 색상 띠가 화면을 가로질러 사라지며 다음 씬 노출, 0.7s. 긴 영상에서 챕터 분리 시.

## 10. 자막 (Subtitle Pill)

자막은 **항상 알약 모양 다크 박스 + 골드 보더**.
- 박스: `#0F0A06` 85% opacity, border `1.5px #C9A876`, radius 9999px
- 텍스트: 흰색, Pretendard medium, 36px(가로) / 44px(세로)
- 등장: opacity 0→1, 100ms (자막 전환은 빠르게)
- 위치 고정 — 씬 전환에도 자막 박스는 유지, 텍스트만 교체

## 11. 금지 사항

- ❌ Bounce/elastic on big elements (웹사이트 톤과 어긋남)
- ❌ Rotate (아이콘 spring 외)
- ❌ Blur 트랜지션 (디자인 시스템에 없음)
- ❌ Particle/sparkle 효과
- ❌ 차가운 회색/파랑 그림자
- ❌ Bold(700/800) heading
- ❌ 데코 이모지

## 12. Hyperframe 매핑

| Hyperframe 기능 | 사용처 |
|---|---|
| Easing presets → custom cubic | --ease-out / --ease-spring 직접 입력 |
| Shape → rounded rectangle | 자막 알약, floating card |
| Text layer | Pretendard 또는 Apple SD Gothic Neo로 렌더 (한글 폴백) |
| Multi-canvas | 16:9 + 9:16 동시 작업 |
| Animation timeline | SRT cue 기반으로 키프레임 정렬 |
