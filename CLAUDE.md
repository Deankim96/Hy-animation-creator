# CLAUDE.md — Hyperframe Animation Pipeline 작업 규칙

> **신규 영상 시작 전 필독**: [shared/PLAYBOOK.md](shared/PLAYBOOK.md) — 모든 시행착오와 해결책, 디자인 토큰, index.html 필수 패턴, 검수 체크리스트가 정리됨. 같은 실수 반복 금지.


## 언어
- 사용자 응답: 한국어
- 산출물 코드 주석/파일명: 영어
- 영상 내 텍스트(스크립트/자막/타이틀): 한국어 본문 + 영문 프로그램명 인라인

## 디자인 시스템 (불변)
모든 영상은 `shared/brand/`의 IBSOLUTION 디자인 시스템을 따른다. 단일 소스: `colors_and_type.css` + `design-tokens.json`.

핵심 규칙:
- 컬러: 베이지/크림/골드만 (`#FDF8F3`, `#F5F2ED`, `#E8DCC6`, `#8A7968`, `#6B5B4F`, `#C9A876`)
- 폰트: Pretendard / Apple SD Gothic Neo, **medium(500) heading**, bold 금지
- 모션: fade-up 0.6s + ease-out, lift는 scale 1.02 + y −8px, bounce/blur 금지
- 시그니처: Eyebrow(UPPERCASE 0.12em) + Gold rule(4rem×4px) + Title 컴포지션
- 자막: 다크 알약 + 골드 보더, 가로 30자 / 세로 18자 limit
- 데코 이모지 금지, lucide 스타일 아이콘만

자세히는 `shared/brand/README.md`, `shared/brand/motion-spec.md` 참고.

## 새 프로젝트 진행 절차

1. **스크립트 단계**
   - 사용자가 주제 제공 → `bash scripts/new_project.sh <slug>`
   - `projects/NNN_<slug>/01_script.md` 작성 (1~2분 분량, 250~500자 한국어, [S1]~[Sn] 마커)
   - 카피 톤: 따뜻하고 자신감 있는 어조, 세일즈 톤 금지, 마침표 없는 한국어 헤딩
   - meta.yaml의 `status: scripting → recorded`(사용자가 녹음 완료 시)

2. **녹음 도착 시**
   - `recordings/voice.mp4` 확인
   - `bash scripts/transcribe.sh projects/NNN_<slug>` 실행
   - `transcripts/voice.srt` + `voice.json` 생성 확인
   - SRT 정확도 점검 (IB 용어, 영문 프로그램명)
   - 오인식 발견 시 `shared/transcribe-prompts.md`에 추가

3. **스토리보드 단계**
   - SRT 타임스탬프를 기준으로 `02_storyboard.md` 작성
   - 씬마다 **가로(16:9) + 세로(9:16) 두 레이아웃 모두** 명시
   - 각 씬: 시간, 내레이션, 레이아웃, 모션, 자산, 자막 cue
   - 콘텐츠와 자막 영역 ≥80px(가로) / ≥120px(세로) 갭 유지

4. **Hyperframe 제작**
   - `shared/templates/hyperframe-starter.md` 가이드를 따라 multi-canvas 셋업
   - 디자인 토큰을 캔버스에 미리 주입 (color swatches, type styles)
   - 사용자가 직접 작업 — Claude는 씬별 모션 사양을 텍스트로 안내

5. **Mux**
   - 사용자가 Hyperframe export(가로/세로 mp4) → `output/`에 배치
   - `bash scripts/mux_final.sh projects/NNN_<slug>` → 자막 burn-in + 오디오 mux

## 절대 하지 말 것

- 차가운 회색/파랑 톤 사용
- Bold(700/800) heading
- Bounce/elastic/particle/blur 트랜지션
- 데코 이모지 (🎉, ✨, 🚀 등)
- 영상 내 얼굴 노출 (콘셉트상 모션만)
- 디자인 시스템 외 임의 컬러 추가

## IB 교육 콘텐츠 컨텍스트

상위 `~/CLAUDE.md`의 IB 커리큘럼·강사진·시간표 정보를 스크립트 작성 시 참조. IB SOLUTION(아이비솔루션)은 압구정 IB 학원, 대표원장 김도엽(Imperial College London).
