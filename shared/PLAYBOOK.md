# PLAYBOOK — Hyperframes 모션 그래픽 영상 제작 가이드

> 첫 영상(`001_ib-school-selection`) 작업에서 부딪힌 모든 시행착오를 정리하고, 다음 영상부터는 한 번에 완성하기 위한 체계화 문서. **새 영상을 시작하기 전 반드시 처음부터 끝까지 읽을 것.**

---

## 0. 한눈에 보는 전체 워크플로우

```
1. 주제 결정 → scripts/new_project.sh <slug>
2. 01_script.md 작성 (낭독용, 60–120초)
3. 사용자 mp4 녹음 → recordings/voice.mp4 (이름 고정!)
4. scripts/transcribe.sh → voice.srt + voice.json
5. voice_corrected.srt 수동 교정 (오인식 + 호흡 단위 재병합)
6. 02_storyboard.md 작성 (가로/세로 두 레이아웃)
7. hyperframes_<slug>/, hyperframes_<slug>_vertical/ 두 디렉토리 생성
8. index.html 작성 → npx hyperframes lint → 에러 0
9. npx hyperframes render -q draft (검토용)
10. 사용자 검토 → 수정 → 재렌더
11. 최종 -q high 또는 standard로 재렌더
12. 최종 mp4 → projects/NNN_<slug>/output/
```

---

## 1. 사전 환경 (한 번만 셋업)

| 도구 | 최소 버전 | 설치 |
|---|---|---|
| Node.js | **>= 22** | `brew install node@22` (keg-only — PATH 추가 필요) |
| cmake | 최신 | `brew install cmake` (whisper.cpp 빌드용) |
| ffmpeg | 8.x | `brew install ffmpeg` |
| whisper.cpp | latest | `bash scripts/setup_whisper.sh` |

**시행착오 포인트**
- 시스템 Node가 v20이면 hyperframes가 침묵 실패 → 항상 `export PATH="/opt/homebrew/opt/node@22/bin:$PATH"` prefix
- cmake 없을 때 whisper.cpp `make`가 `cmake: command not found`로 실패 → 미리 설치
- **모든 bash 명령에 PATH 한 줄을 prefix로 박을 것**:
  ```bash
  export PATH="/opt/homebrew/opt/node@22/bin:$PATH" && <command>
  ```

---

## 2. 스크립트 작성 (01_script.md)

### 분량 가이드
- **목표 60–120초** = 한국어 250–500자 본문
- 5–6 씬 권장 (Hook / Context / Insight / Detail / Match / CTA)
- 각 씬 1–3 문장, 호흡 단위로 줄바꿈

### 카피 규칙 (브랜드 톤)
- 한국어 본문 + 영문 IB 용어 인라인 (`IB DP1`, `Math AA HL`, `26 Summer`)
- 한국어 헤딩 끝 마침표 없음 (`전문 강사진`, `IB SOLUTION 소개`)
- 가운뎃점 `·` 사용 (`수학·물리`, `한국·중국·동남아`)
- 데코 이모지 금지 (영상 텍스트에). 설명란/캡션은 `📌` OK.
- 톤: 따뜻·자신감, 세일즈 톤 금지

### 씬 마커
스크립트와 스토리보드를 1:1 매칭하기 위해 `[S1]` `[S2]` 마커 사용. 시간은 추정치만 적고 실측은 SRT 후 확정.

---

## 3. 녹음 → 전사 단계

### 파일명 규칙 (반드시 통일)
사용자가 어떤 이름으로 녹음하든 **반드시 `voice.mp4`로 리네임**. 그렇지 않으면 모든 스크립트가 동작 안 함.

```bash
# 녹음 도착 후 즉시
cd projects/NNN_<slug>/recordings
mv "<원본>.mp4" voice.mp4
```

### 전사 실행 (cwd 주의!)
**중요**: 매 bash 명령은 cwd가 리셋된다고 가정. 항상 절대 경로 또는 `cd /Users/kimdean/Desktop/claude_code/Hyperframe_animation && ...`로 시작.

```bash
cd /Users/kimdean/Desktop/claude_code/Hyperframe_animation
bash scripts/transcribe.sh projects/NNN_<slug>
```

### Whisper 설정 (현재 적용된 값)
- 모델: `large-v3` (한국어 IB 용어 최적)
- `-l ko` 강제
- `--max-len 30` — UTF-8 byte 단위로 자르므로 한국어는 가끔 깨짐 발생
- prompt 자동 주입: `shared/transcribe-prompts.md`의 첫 번째 fenced block

### SRT 후처리 — 항상 필요
원본 `voice.srt`를 직접 사용하지 말고 **반드시 `voice_corrected.srt`를 수동 작성**.

**필수 교정 작업**
1. **오인식 단어 수정** — `shared/transcribe-prompts.md` 표 참고. 자주 나오는 오인식:
   - `MIP` → `MYP`
   - `익세미너` → `Examiner`
   - `경적` → `경력`
   - `IB 솔루션` → `아이비솔루션`
2. **잘게 쪼개진 cue 재병합** — `--max-len 30`은 호흡과 무관하게 byte로 자름. 한 문장이 cue 1+2로 쪼개진 경우 합치기.
3. **UTF-8 깨진 cue 복구** — 한국어 글자가 ` ` 같은 깨진 byte로 보이면 voice.json(단어 단위)에서 정확한 텍스트를 가져와 교체.
4. **자막 cue를 영상 씬과 정렬** — cue 시작/종료를 씬 경계와 일치시키면 자막 동기화가 깔끔해짐.

### 새 오인식 발견 시
`shared/transcribe-prompts.md`의 표에 추가하고, 단어가 자주 나오면 상단 prompt 단락에도 포함. 다음 영상부터 자동 적용됨.

---

## 4. 스토리보드 (02_storyboard.md)

가로(1920×1080) + 세로(1080×1920) **두 레이아웃을 각 씬마다 모두 명시**. 시간은 voice.srt의 실측값 사용.

### 한국어 자막 줄바꿈 규칙
- **가로**: 한 줄 30자 이내, 초과 시 2줄 wrap
- **세로**: 한 줄 18자 이내, 초과 시 2줄 wrap
- 자막 위치: 가로 bottom 80px, 세로 bottom 360px (콘텐츠와 ≥80/120px 갭)

### 씬 분량 가이드
- 첫 영상은 6씬이 73.7초에 잘 들어맞음 (S1 4s, S2 10s, S3 13s, S4 25s, S5 14s, S6 6s)
- 정보 밀도 높은 씬(S4 같은 4-list)은 25초 이상 확보
- 다크 강조 씬(S3)은 길이 12s 이상 (사용자가 메시지 흡수할 시간)

---

## 5. Hyperframes 작업 — 핵심 시행착오와 해결책

### 5.1 디렉토리 구조 (가장 중요)
**한 영상 = 두 디렉토리** (가로용 + 세로용). hyperframes는 한 디렉토리당 `index.html` 하나만 인식하기 때문.

```
hyperframes_<slug>/             # 가로 1920x1080
  hyperframes.json
  meta.json
  index.html                    # 가로 컴포지션
  assets/
    voice.m4a
    subtitles.srt
    logo.svg
    [씬별 자산]

hyperframes_<slug>_vertical/    # 세로 1080x1920
  hyperframes.json
  meta.json
  index.html                    # 세로 컴포지션
  assets/                       # 가로와 동일 자산 복사
```

**`vertical.html`로 같은 디렉토리에 두면 안 됨** — `npx hyperframes lint <file>`은 디렉토리만 받기 때문에 lint도 render도 안 됨.

### 5.2 init 시 폴더 함정
```bash
cd /Users/.../Hyperframe_animation/hyperframes_workspace
npx hyperframes init my-name
# → 현재 dir 안에 my-name/ 서브 폴더 생성
```
init은 항상 cwd 안에 새 폴더를 만든다. **이미 비어있는 디렉토리에서 init하면 중첩이 발생** (`hyperframes_workspace/hyperframes_workspace/`).

권장 패턴:
```bash
cd /Users/kimdean/Desktop/claude_code/Hyperframe_animation
npx hyperframes init hyperframes_<slug>      # 직접 슬러그 이름으로 init
```

세로 버전은 init이 아니라 가로에서 복사해서 만들기:
```bash
cp -R hyperframes_<slug> hyperframes_<slug>_vertical
sed -i '' 's/<slug>/<slug>-vertical/g' hyperframes_<slug>_vertical/meta.json
# index.html을 세로 레이아웃으로 재작성
```

### 5.3 자산 준비
모든 자산을 한 곳(`projects/NNN_<slug>/assets/` 또는 `hyperframes_<slug>/assets/`)에 모은 뒤 다음 이름으로 통일:

| 파일 | 용도 |
|---|---|
| `voice.m4a` | 오디오 (mp4에서 ffmpeg로 추출, AAC 192kbps) |
| `subtitles.srt` | 교정된 자막 |
| `logo.svg` | 워터마크 |
| `s<n>-bg.png` | 씬별 배경 이미지 (필요 시) |

오디오 추출:
```bash
ffmpeg -y -i voice.mp4 -vn -c:a aac -b:a 192k voice.m4a
```

### 5.4 index.html 작성 시 절대 빠뜨리지 말 것

#### A. 한국어 폰트 import (Pretendard)
```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.css" />
```
폴백: `'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif`

#### B. GSAP CDN
```html
<script src="https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js"></script>
```

#### C. Audio 태그에 **반드시 `id` 부여** (없으면 무음 렌더)
```html
<audio
  id="voice-audio"            ← 필수! 빠뜨리면 SILENT
  class="clip"
  src="./assets/voice.m4a"
  data-start="0"
  data-duration="73.7"
  data-track-index="0"
  data-volume="1"
></audio>
```

#### D. 루트 컴포지션 속성
```html
<div id="root"
  data-composition-id="main"   ← 고정 "main"
  data-start="0"
  data-duration="73.7"          ← 실제 SRT 종료 시간
  data-width="1920"             ← 1080 for vertical
  data-height="1080">           ← 1920 for vertical
```

#### E. GSAP 타임라인은 `paused: true` + `window.__timelines["main"]` 등록 필수
```javascript
const tl = gsap.timeline({ paused: true });
// ... animations
window.__timelines = window.__timelines || {};
window.__timelines["main"] = tl;   // composition-id와 일치
```

#### F. 씬 단위 표시/숨김은 `class="clip" data-start data-duration`
```html
<div id="s1" class="scene clip" data-start="0" data-duration="4.2" data-track-index="1">
```
없으면 모든 씬이 처음부터 끝까지 동시에 보임.

#### G. 자막 pill은 텍스트 노드 교체 + opacity 페이드 패턴
SRT를 JS 배열로 박아넣고 `tl.call`로 텍스트 교체, `tl.to`로 opacity 페이드:
```javascript
const SUBS = [[0, 4.2, '...'], ...];
const pill = document.getElementById('subtitle-pill');
SUBS.forEach((cue, i) => {
  const [start, end, txt] = cue;
  tl.call(() => { pill.textContent = txt; }, null, start);
  tl.to(pill, { opacity: 1, duration: 0.12 }, start);
  if (i === SUBS.length - 1) {
    tl.to(pill, { opacity: 0, duration: 0.4 }, end - 0.4);
  }
});
```

### 5.5 lint 에러 분류 (반드시 이해)

| 종류 | 예시 | 처리 |
|---|---|---|
| **Error** | `media_missing_id` | 즉시 수정 (렌더 무음) |
| **Warning** | `duplicate_media_discovery_risk` (로고 6개 등) | 의도적이면 무시 OK. 단, 6개 동일 logo 사용은 정상 — 각 씬 워터마크 |

**렌더 전 항상**:
```bash
npx hyperframes lint
# Error 0개 확인 후 진행
```

### 5.5b 자막-콘텐츠 겹침 방지 알고리즘 (필수)

**문제**: 자막 pill이 화면 하단에 떠 있는데 콘텐츠 박스가 그 위로 뻗어 들어가 글자 충돌.

**알고리즘** — 절대 임의 `margin-bottom` 박지 말 것:

```css
/* 1. SUBTITLE_ZONE 변수 정의 */
:root {
  --subtitle-zone: 220px;  /* 가로: pill bottom 80 + height ~100 + buffer 40 */
  /* --subtitle-zone: 380px;   세로: pill bottom 200 + height ~120 + buffer 60 */
}

/* 2. 모든 .scene padding-bottom = SUBTITLE_ZONE */
.scene {
  padding: 80px 80px var(--subtitle-zone) 80px;
  display: flex; flex-direction: column;
  justify-content: center;
}

/* 3. 자막 pill max-width = 캔버스 폭의 88% */
#subtitle-pill {
  max-width: 1600px;       /* 가로 1920 × 0.83 */
  /* max-width: 960px;        세로 1080 × 0.89 */
}
```

**규칙**
- 콘텐츠 박스에 `margin-bottom: 200px` 같은 임의 hack **금지** — 박는 순간 알고리즘이 깨짐
- flex `justify-content: center`가 자막 영역을 제외한 공간만 사용해서 자동 균형
- 콘텐츠가 너무 많아 들어가지 않으면 → 폰트/카드 크기를 줄일 것, padding은 절대 줄이지 말 것
- 검수 공식: `max(content.bottom) < canvas_height - subtitle_zone`

**실측치 (1920×1080 / 1080×1920)**
| | Pill bottom offset | Pill height (16px padding × 2 + 36/38px text + line-height) | Buffer | **subtitle-zone** |
|---|---|---|---|---|
| 가로 | 80 | ~96 | 44 | **220px** |
| 세로 | 200 | ~120 | 60 | **380px** |

---

### 5.5c 글자 겹침 방지 알고리즘 (TEXT_COLLISION_GUARD)

**문제**: 큰 숫자/타이틀의 디센더가 다음 줄을 침범하거나, 부유 데코 텍스트가 중앙 헤드라인과 겹침.

**4가지 규칙 — 모든 컴포지션에서 강제 적용**

#### 규칙 1: 음수 margin 절대 금지
```css
/* ❌ 위험 */
.subtitle { margin-top: -12px; }   /* 큰 숫자의 디센더와 충돌 */

/* ✅ 안전 */
.subtitle { margin-top: 24px; }    /* 항상 양수, 큰 숫자 후에는 24px+ */
```
간격이 좁아 보이면 폰트 크기를 줄이거나 line-height를 조정. 음수로 당기는 건 금지.

#### 규칙 2: 부유 데코는 Headline Safe-Zone 밖으로
중앙 헤드라인 영역을 예약하고, `position: absolute` 부유 텍스트(예: 질문 키워드)는 그 영역에 절대 들어가면 안 됨.

| 캔버스 | Headline Zone (예약 영역) | 부유 데코 허용 영역 |
|---|---|---|
| 가로 1920×1080 | x ∈ [480, 1440], y ∈ [380, 700] | 좌상·우상·하단 corner만 |
| 세로 1080×1920 | x ∈ [80, 1000], y ∈ [600, 1200] | 상단 200px 이하, 하단 1300px 이상 |

권장 위치 (가로):
```css
.fq.q1 { top: 100px; left: 100px; }                       /* upper-left */
.fq.q2 { top: 100px; right: 100px; text-align: right; }   /* upper-right */
.fq.q3 { top: 230px; left: 60px; }
.fq.q4 { top: 230px; right: 60px; text-align: right; }
```

#### 규칙 3: 큰 숫자 다음 element는 line-height 보장
| 직전 요소 | 다음 요소까지 최소 margin-top |
|---|---|
| H1 (96px) | 24px |
| H2 (64px) | 20px |
| 큰 숫자 (140px+) | **24px (절대값)** |
| Eyebrow | 16px (gold rule) |

#### 규칙 4: Z-index 명시 (부유 데코 ≠ 본문)
```css
#subtitle-pill { z-index: 10; }
.scene > .content, .tok-cards { z-index: 2; position: relative; }
.floating-qs { z-index: 1; }
```
이렇게 해야 부유 데코가 본문 위로 떠오르지 않음.

#### 검수 체크리스트
- [ ] grep으로 `margin-top: -` 검색 결과 0건
- [ ] 모든 `.fq`, `.floating-*` 클래스가 Headline Zone 밖
- [ ] 큰 숫자(`font-size > 140px`) 다음 요소의 `margin-top >= 24px`
- [ ] z-index 계층 명시: 부유(1) < 본문(2) < 자막(10)

---

### 5.6 렌더 명령

#### 검토용 (빠름)
```bash
npx hyperframes render -q draft -o ../projects/NNN_<slug>/output/horizontal_raw.mp4
```
- draft = ~3-4분 / 73초 영상
- standard = 화질 좋음, ~10분
- high = 최종, ~20분 이상

#### 절대 잊지 말 것
- 렌더 디렉토리는 `index.html`이 있는 곳에서 실행 (또는 인자로 지정)
- 출력 경로는 `-o`로 명시 (기본은 `renders/<name>.mp4`)
- 백그라운드 렌더 시 `run_in_background: true`로 보내고 task notification 대기

---

## 6. 디자인 시스템 토큰 (코드 그대로 복붙)

```css
:root {
  --cream: #FDF8F3;          /* 메인 배경 */
  --warm-gray: #F5F2ED;
  --beige-light: #E8DCC6;     /* 칩, 보더 */
  --beige: #8A7968;
  --beige-dark: #6B5B4F;      /* 본문 텍스트 */
  --gold: #C9A876;            /* 액센트(룰, 강조) */
  --dark: #0F0A06;            /* 강조 씬 배경, 자막 알약 */
}

/* 그라디언트 */
background: linear-gradient(135deg, #FDF8F3 0%, #F5F2ED 50%, #E8DCC6 100%); /* 가로 */
background: linear-gradient(160deg, ...);                                     /* 세로 */
```

### 타이포 (가로 1920×1080 기준)
| 요소 | 크기 | 굵기 |
|---|---|---|
| H1/Hero | 96px | 500 |
| H2/Section | 64px | 500 |
| H3/Card | 40px | 500 |
| Lead | 28px | 400 |
| Body | 24px | 400 |
| Eyebrow | 24px UPPERCASE +0.12em | 500 |
| Subtitle (가로) | 36px | 500 |
| Subtitle (세로) | 38–44px | 500 |

**bold(700+) 절대 금지** — medium(500)이 브랜드 톤.

### 모션 표준
- 기본 entry: `opacity 0→1 + y +20→0`, 0.6s, `power3.out` (`cubic-bezier(0.16,1,0.3,1)`)
- Stagger: 자식 0.15s 간격
- Lift 강조: `scale 1→1.02, y 0→-8`, 0.4s
- Gold rule: `scaleX 0→1` from left, 0.6s
- 자막 cue 전환: opacity 0.12s
- 씬 전환: cross-fade 0.5s 또는 gold sweep 0.7s
- **금지**: bounce, blur, particle, 3D rotation

---

## 7. 사용자 검토 사이클

### 검토용 첫 렌더는 항상 가로만, draft 품질
1초라도 빨리 사용자에게 보여주는 게 우선. 세로는 가로 OK 확인 후.

### 사용자 피드백 수렴 패턴
1. 사용자가 스크린샷 + "X 부분 수정"
2. Edit으로 index.html 1곳만 수정 (전면 재작성 금지)
3. lint 통과 확인
4. draft 재렌더 → open으로 띄움
5. OK 받으면 standard/high로 재렌더 + 세로 작업 시작

### 자주 나오는 수정 요청 카테고리
- **배경 이미지 제거** — `.image-wash` div 삭제 (어수선해 보임)
- **자막 위치 조정** — `#subtitle-pill { bottom: ... }` 수정
- **컬러 강조 변경** — `.gold` 클래스 적용 위치 조정
- **모션 속도 조정** — `duration` 값 0.4–0.8 사이에서 튜닝

---

## 8. 신규 영상 시작 체크리스트 (복붙용)

```
[ ] scripts/new_project.sh <slug> 실행
[ ] 01_script.md 작성 (60–120초, 5–6씬, 카피 규칙 준수)
[ ] 사용자 녹음 → recordings/voice.mp4 (이름 통일!)
[ ] cd /Users/kimdean/Desktop/claude_code/Hyperframe_animation
[ ] bash scripts/transcribe.sh projects/NNN_<slug>
[ ] voice.srt 검토 → voice_corrected.srt 작성 (오인식 + 호흡 재병합)
[ ] 새 오인식은 shared/transcribe-prompts.md에 추가
[ ] 02_storyboard.md 작성 (가로/세로 두 레이아웃 모두)
[ ] mkdir hyperframes_<slug>, 디렉토리 구조 셋업
[ ] assets/voice.m4a, subtitles.srt, logo.svg, 씬별 이미지 복사
[ ] index.html 작성:
    [ ] Pretendard CDN
    [ ] GSAP CDN
    [ ] <audio id="voice-audio">
    [ ] root data-composition-id="main"
    [ ] window.__timelines["main"] = tl
    [ ] 모든 씬 class="clip" data-start data-duration
    [ ] 자막 pill (id="subtitle-pill")
[ ] export PATH="/opt/homebrew/opt/node@22/bin:$PATH" && npx hyperframes lint
    → Error 0개 확인
[ ] draft 렌더 (가로) → 사용자 검토
[ ] 수정 반영 → 재렌더 (필요 시 반복)
[ ] hyperframes_<slug>_vertical/ 디렉토리 만들고 index.html 세로 레이아웃으로 재작성
[ ] 세로 lint → 세로 draft 렌더 → 검토
[ ] 둘 다 OK면 standard 또는 high 품질로 최종 재렌더
[ ] projects/NNN_<slug>/output/{horizontal,vertical}_raw.mp4로 저장
[ ] meta.yaml status: done
```

---

## 9. 자주 막히는 5가지 + 즉시 해결법

| 증상 | 원인 | 해결 |
|---|---|---|
| `cmake: command not found` | whisper.cpp 빌드 의존성 | `brew install cmake` |
| hyperframes 명령이 침묵 | Node v20 시스템 PATH | `export PATH="/opt/homebrew/opt/node@22/bin:$PATH"` |
| 렌더는 됐는데 무음 | `<audio>`에 id 없음 | `id="voice-audio"` 추가 |
| 모든 씬이 동시 표시 | clip class + data-start 누락 | `class="clip" data-start="..." data-duration="..."` |
| 자막 한국어 깨짐 | whisper UTF-8 byte 절단 | `voice_corrected.srt`로 수동 교정 |
| `cd` 후 다음 명령 cwd 리셋 | bash 도구 cwd 비영구 | 매 명령마다 절대 경로 또는 한 줄로 `cd && cmd` |
| init이 중첩 폴더 만듦 | cwd 안에 폴더 생성 정책 | `npx hyperframes init <full-name>` 한 번만, 이름에 워크스페이스 포함 |

---

## 10. 다음 영상 시 시간 절약 포인트

1. **이 PLAYBOOK + design tokens + index.html 템플릿**을 새 프로젝트에 복사부터 시작 — zero에서 시작하지 말 것
2. 첫 영상의 `hyperframes_workspace/index.html`를 **마스터 템플릿**으로 두고 새 영상은 텍스트/씬 시간만 교체
3. SRT 교정 시 voice.json(word-level)에서 시간을 정확히 가져오면 cue 경계가 깔끔
4. draft 렌더가 3분이면 그동안 세로 index.html 미리 작성 — 병렬 진행
5. 영상 톤이 비슷하면 자막 색·위치, 폰트, 모션 사양은 **절대 만지지 말 것** — 매번 같아야 브랜드 일관성 유지
