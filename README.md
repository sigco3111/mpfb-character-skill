# mpfb-character-skill

PC 로컬 에이전트(Claude Code 등)가 **프롬프트 하나로 Blender 설치 확인부터 MPFB2·MPFB Bridge·mpfb-mcp 연결, 3D 캐릭터 생성, glTF/FBX/USD 내보내기까지** 수행하도록 하는 에이전트 스킬.

## 구조
- `SKILL.md` — 스킬 본문. 에이전트는 이 파일부터 읽는다.
- `references/install.md` — 설치 상세 (플랫폼별 경로, 클라이언트별 설정, headless 실행, 업데이트)
- `references/character-workflow.md` — 캐릭터 생성 순서와 56개 도구 정리
- `references/troubleshooting.md` — 증상별 해결 표

## 사용법
이 저장소를 로컬 에이전트의 스킬 디렉터리에 두거나, 에이전트에게 `SKILL.md`를 읽히고 캐릭터 생성을 지시한다.

## 근거
모든 절차는 mpfb-mcp 공식 저장소(https://github.com/makehumancommunity/mpfb-mcp, GPL-3.0)의 INSTALL.md와 README를 2026-12-17에 대조해 작성했다. Blender 5.0+, MPFB2, Python 3.10+ 기준.

## 검증 범위
이 스킬 자체는 문서다. 실제 설치·실행 검증은 이 스킬을 읽는 PC 로컬 에이전트가 수행하며, 문서의 정확성(공식 문서 대조)과 절차의 완결성까지만 여기서 확인했다.
