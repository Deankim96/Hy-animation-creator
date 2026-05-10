# Whisper Initial Prompt — IB 용어 사전

whisper.cpp의 `--prompt` 옵션으로 주입할 컨텍스트. 한국어 IB 교육 영상 전사 시 오인식을 줄이기 위해 자주 등장하는 용어를 미리 알려준다.

> 사용법: `transcribe.sh`가 이 파일의 첫 단락을 자동 prompt로 사용. 새 오인식이 발견되면 여기에 추가.

## Prompt (whisper.cpp에 주입)

```
이것은 한국 IB(International Baccalaureate) 교육 학원 IB SOLUTION의 영상 내레이션입니다. 자주 등장하는 용어: IB DP1, IB DP2, Math AA SL, Math AA HL, Math AI, Physics, Chemistry, Biology, IA(Internal Assessment), EE(Extended Essay), TOK, Imperial College London, UCL, Princeton, 압구정, 김도엽 대표원장, 황세원 대표강사, 이승은 대표강사, 26 Summer 특강, 매클로린 급수, 도플러 효과, 벡터, 미적분, 삼각함수, 이항정리, 광합성, 효소, 산화환원, 유기화학, 전자기학.
```

## 자주 오인식되는 용어 (수동 교정 시 참고)

| 발음 | 자주 오인식되는 결과 | 정답 |
|---|---|---|
| 디피원 | 디피1, DP 1 | DP1 |
| 매스 더블에이 에이치엘 | 매수 AA HL | Math AA HL |
| 매클로린 | 맥로린, 맥크로린 | 매클로린 |
| 도플러 | 도플라 | 도플러 |
| 아이비솔루션 | IB 솔루션, 아이비 솔루션 | IB SOLUTION |
| 압구정 | 압구정동 | 압구정 |
| 이론물리학과 | 이론 물리학과 | 이론물리학과 |
| 26 섬머 | 26 썸머, 이십육 섬머 | 26 Summer |
| MYP | MIP | MYP |
| Examiner | 익세미너, 익재미너 | Examiner |
| 경력 | 경적 | 경력 |
| 추천드리겠습니다 | 주목할 수 있습니다 | 추천드리겠습니다 |
| PYP | 피와이피 | PYP |
| 채드윅 | 채도익, 챠드윅 | 채드윅 |
| 제주 기숙형 | 재수 기숙청 | 제주 기숙형 |
| IA | IAEA | IA |
| 지켜도 | 시켜도 | 지켜도 |
| 디플로마 | 디플로이마 | 디플로마 |
| Core | 코어 | Core |
| 대학원 | 대학생 | 대학원 (논문 맥락) |
| 아는가 | 하는가 | 아는가 (인식론 맥락) |

## 추가 시 절차
1. 오인식 발견 → 위 표에 행 추가
2. 해당 단어가 자주 등장하면 상단 Prompt 단락에도 단어 포함
3. `transcribe.sh`는 자동으로 갱신된 prompt를 사용
