# mpfb-character-skill

PC 로컬 에이전트(Claude Code 등)가 **프롬프트 하나로 Blender 설치 확인부터 MPFB2·MPFB Bridge·mpfb-mcp 연결, 3D 캐릭터 생성, glTF/FBX/USD 내보내기까지** 수행하도록 하는 에이전트 스킬.

## 구조
- `SKILL.md` — 스킬 본문. 에이전트는 이 파일부터 읽는다.
- `references/install.md` — 설치 상세 (플랫폼별 경로, 클라이언트별 설정, headless 실행, 업데이트)
- `references/character-workflow.md` — 캐릭터 생성 순서와 56개 도구 정리
- [게임용 경량화 내보내기](references/game-export-optimization.md): 텍스처 축소, 메시 단순화, GLB 압축과 검증
- `references/troubleshooting.md` — 증상별 해결 표

## 사용법
이 저장소를 로컬 에이전트의 스킬 디렉터리에 두거나, 에이전트에게 `SKILL.md`를 읽히고 캐릭터 생성을 지시한다.

## 예시 프롬프트 모음
로컬 에이전트(Claude Code 등)에게 그대로 붙여넣을 수 있는 한국어 프롬프트. 각 프롬프트는 에이전트가 이 저장소의 `SKILL.md`와 `references/`를 읽고 따른다는 전제로 작성했다.

### 처음 사용자: 설치·연결
```
이 PC에 MPFB 캐릭터 생성 환경을 처음부터 설치해줘. 먼저 이 스킬의 SKILL.md와 references/install.md를 읽고 그 순서대로 진행해:
1. Blender 5.0 이상 설치 여부 확인 (없거나 낮으면 blender.org 다운로드를 안내)
2. Blender 확장에서 MPFB2 설치
3. MakeHuman system assets 팩 설치 후 Blender 재시작
4. mpfb-mcp 저장소 클론
5. MPFB Bridge 설치·활성화 (설정 패널에 "MPFB is loaded and initialized" 확인)
6. mpfb-mcp 서버를 venv에 editable로 설치
7. MCP 클라이언트에 서버의 절대 경로를 등록
8. Blender에서 브리지 서버 시작 ("Start server when Blender starts" 체크)
9. mpfb_get_status 호출 → state: "ok"와 MPFB·Blender 버전 확인
각 단계가 끝날 때마다 결과를 한 줄로 보고하고, 막히면 references/troubleshooting.md 표에서 해당 증상을 찾아 조치를 먼저 시도해줘.
```

### 캐릭터 생성
기본 (지정 변형):
```
새 캐릭터 하나를 만들어줘. SKILL.md의 생성 순서를 반드시 지켜:
mpfb_create_human으로 생성 → mpfb_set_macro_details로 20대 여성, 마른 체형, 키 165cm로 설정 → mpfb_add_rig로 기본 리그 부착 → mpfb_list_assets로 캐주얼 의상과 헤어를 골라 mpfb_add_asset로 장착 → mpfb_set_skin으로 스킨 적용.
리그는 옷보다 먼저, 순서가 어긋나면 에러 없이 어색해지니 주의해. 완성 후 mpfb_get_character_summary로 상태를 확인하고 결과를 보고해줘.
```
랜덤 변형:
```
랜덤 캐릭터를 만들어줘. 성별·나이·근육·체중·키·인종 비율은 네가 임의로 정해서 mpfb_set_macro_details에 넣고, 의상·헤어·스킨도 설치된 에셋 중에서 임의로 골라줘. SKILL.md의 생성 순서(생성→형상→리그→의상→스킨)는 지키고, 어떤 값을 골랐는지 마지막에 정리해서 보고해줘.
```
저장 프리셋 재사용:
```
mpfb_list_presets로 저장된 프리셋을 보여주고, 그중 <프리셋 이름>으로 mpfb_create_human_from_preset을 호출해 캐릭터를 다시 만들어줘.
```

### 게임용 경량화 내보내기

```text
이 캐릭터를 모바일 웹게임에서 쓸 경량 GLB로 내보내줘. references/game-export-optimization.md의 순서대로 진행해.
1. 캐릭터와 원본 파일은 그대로 두고 내보내기용 사본에서만 작업해. 원본 GLB의 용량과 삼각형 수를 먼저 확인해.
2. 얼굴·몸 텍스처의 긴 변은 최대 1024px, 옷·헤어는 512px부터 시험해. 헤어의 알파 채널은 유지해.
3. 셰이프키가 없는 메시에는 Decimate Collapse 0.5부터 적용하고, 얼굴 표정·립싱크용 셰이프키와 Armature는 보존해. 손이나 관절이 깨지면 해당 부위의 감소량을 낮춰.
4. 실제 게임 로더가 지원하는 Draco 또는 meshopt 중 하나만 선택해. 지원 여부를 확인할 수 없으면 압축 확장 없는 경량 GLB부터 저장해.
5. 삼각형 1만~1.5만 개와 GLB 2~5MB를 출발점으로 삼되 품질을 우선해. 가능하면 실제 게임 로더에서 모델과 애니메이션을 확인하고, 원본/최종 용량과 삼각형 수, 압축 방식, 절대 경로, 미검증 항목을 알려줘. 기존 파일은 덮어쓰지 마.
```

### 그 외 유용한 프롬프트
연결 상태 점검:
```
MPFB 연결 상태를 점검해줘. mpfb_get_status를 호출해 state: "ok"와 MPFB·Blender 버전이 오는지 확인하고, 다른 값이 오면 references/troubleshooting.md 표에서 증상을 찾아 원인과 조치를 알려줘.
```
GLB(glTF) 내보내기:
```
현재 캐릭터를 glTF 바이너리(.glb)로 내보내줘. mpfb_create_export_copy로 내보내기용 사본을 만들고 mpfb_export_character로 glb 포맷을 지정해 저장해. 파일은 브리지 설정에 지정된 export 디렉터리에만 저장되니, 실제로 파일이 생겼는지 확인한 뒤 절대 경로를 알려줘. 같은 이름이 있으면 덮어쓰기를 명시해야 하니 먼저 물어봐줘.
```
여러 캐릭터 배치 생성:
```
NPC 3명을 만들어 한 줄로 나란히 세워줘. 캐릭터마다 생성→형상→리그→의상→스킨 순서로 완성한 뒤, 옷을 다 입히고 나서 mpfb_place_character로 서로 겹치지 않게 배치해 (MPFB는 모든 캐릭터를 원점에 만든다). 각 캐릭터는 mpfb_save_preset으로 저장해서 다음 세션에서 재사용할 수 있게 해줘.
```
문제 진단:
```
MPFB 도구 호출이 안 된다. references/troubleshooting.md의 증상별 표를 기준으로 진단해줘. 브리지 서버 시작 여부, 포트(기본 9877) 일치, MPFB 활성화 상태, 에셋 팩 설치 여부를 순서대로 확인하고 원인과 고친 방법을 보고해줘.
```

## 근거
기본 설치·생성 절차는 mpfb-mcp 공식 저장소(https://github.com/makehumancommunity/mpfb-mcp, GPL-3.0)의 INSTALL.md와 README를 2026-12-17에 대조해 작성했다. Blender 5.0+, MPFB2, Python 3.10+ 기준. 게임용 경량화에 쓴 Blender와 gltfpack 문서는 [경량화 가이드](references/game-export-optimization.md)에서 확인할 수 있다.

## 검증 범위
이 스킬 자체는 문서다. 실제 설치·실행 검증은 이 스킬을 읽는 PC 로컬 에이전트가 수행하며, 문서의 정확성(공식 문서 대조)과 절차의 완결성까지만 여기서 확인했다.
