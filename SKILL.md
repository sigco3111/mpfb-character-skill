---
name: mpfb-character
description: PC 로컬 에이전트가 Blender + MPFB2 + mpfb-mcp를 설치·연결하고, AI 프롬프트만으로 3D 캐릭터를 생성·내보내기할 때 사용하는 스킬. Blender 설치 확인부터 MPFB Bridge 연결, 캐릭터 생성, glTF/FBX/USD 내보내기까지의 전체 절차를 다룬다.
---

# MPFB 캐릭터 생성

Blender 안에서 MPFB2(MakeHuman Plugin for Blender)를 mpfb-mcp로 조종해 캐릭터를 만든다.
일반 Blender MCP로 MPFB를 직접 조종하는 것보다 토큰을 크게 아낀다. 전용 브리지가 토큰 절약을 목적으로 설계됐다.

## 이 스킬을 쓸 때
- 사용자가 PC에서 3D human 캐릭터를 만들어 달라고 할 때
- Blender/MPFB/mpfb-mcp 설치·연결·점검이 필요할 때

## 전체 그림

```
MCP 클라이언트(Claude Code 등, 이 스킬을 읽는 에이전트)
  │ stdio (JSON-RPC)
  ▼
mpfb-mcp  파이썬 MCP 서버 (github.com/makehumancommunity/mpfb-mcp)
  │ TCP 127.0.0.1:9877
  ▼
MPFB Bridge  Blender 확장 (같은 저장소의 bridge/mpfb_bridge)
  │ Blender 내부 파이썬 호출
  ▼
MPFB2  캐릭터 생성 애드온 (별도 설치)
```

## 사전 조건
- Blender 5.0 이상 (MPFB Bridge의 하한)
- Python 3.10 이상 + venv (Blender의 파이썬과 무관)
- git
- MCP 클라이언트 (Claude Code 기준으로 설명, stdio MCP 클라이언트면 무엇이든 가능)

## 설치·연결 절차 (요약)
각 단계의 상세 명령과 플랫폼별 경로는 references/install.md.

1. **Blender 설치 확인** — 없거나 5.0 미만이면 blender.org에서 설치.
2. **MPFB2 설치** — Blender → Edit → Preferences → Get Extensions → "MPFB" 검색·설치.
3. **MakeHuman system assets 팩 설치** — MPFB 사이드바 → Apply assets → Library settings → Load pack from zip file → Blender 재시작. 이 팩이 없으면 스킨·눈 등 기본 에셋이 없어 여러 도구가 빈 목록을 반환한다.
4. **mpfb-mcp 클론** — `git clone https://github.com/makehumancommunity/mpfb-mcp.git`
5. **MPFB Bridge 설치** — 체크아웃의 `bridge/mpfb_bridge`를 Blender 확장 디렉터리에 심볼릭 링크(권장)하거나 zip으로 빌드해 설치. Blender에서 MPFB Bridge 활성화 후 설정 패널에 **"MPFB is loaded and initialized"** 가 떠야 한다.
6. **mpfb-mcp 서버 설치** — 클론 안에서 `python3 -m venv .venv && .venv/bin/pip install -e .` (editable 설치).
7. **MCP 클라이언트 등록** — `claude mcp add --scope user mpfb -- /절대경로/mpfb-mcp/.venv/bin/mpfb-mcp` (절대 경로 필수).
8. **브리지 서버 시작** — Blender 애드온 설정에서 **Start MPFB Bridge server**. 매 실행마다 필요하니 **Start server when Blender starts** 체크 권장.
9. **검증** — `mpfb_get_status` 호출 → `state: "ok"` 와 MPFB·Blender 버전이 오면 성공. 이어서 `mpfb_create_human`으로 캐릭터 하나를 만들어 씬에 나타나는지 확인.

## 캐릭터 생성 순서 (중요)
MPFB는 순서가 틀려도 에러를 내지 않는다. 아래 순서를 반드시 지킬 것:

1. `mpfb_create_human` (또는 `mpfb_create_human_from_preset`으로 저장 캐릭터 재생성)
2. `mpfb_set_macro_details` (체형: 성별·나이·근육·체중 등) → `mpfb_set_targets` (세부 모핑, 배치 가능)
3. `mpfb_add_rig` — **옷 입히기 전에** 리그 부착
4. `mpfb_add_asset` — 옷·헤어 장착. Rigify 리그 생성(`mpfb_generate_rigify_rig`)은 옷을 입힌 **뒤**
5. `mpfb_set_skin` / `mpfb_set_asset_material` / `mpfb_set_material_settings`
6. `mpfb_place_character` — **옷을 다 입힌 뒤** 이동 (MPFB는 모든 캐릭터를 원점에 만든다)
7. `mpfb_create_export_copy` → `mpfb_export_character` — glTF/FBX/USD, Unity·Unreal·Godot 프리셋. 파일은 Bridge 설정에 지정된 export 디렉터리에만 저장된다.
   로우폴리 또는 게임·웹용 경량 GLB 요청에는 [게임용 경량화 내보내기](references/game-export-optimization.md)를 따른다.

전체 도구 목록(56개)과 세부 레시피는 references/character-workflow.md.

## 완료 기준
- `mpfb_get_status` 가 `state: "ok"`
- 요청받은 캐릭터가 씬에 생성돼 있음
- export 파일이 export 디렉터리에 실제로 존재함 (확인 후 사용자에게 경로 전달)

## 막혔을 때
references/troubleshooting.md 의 증상별 표를 먼저 확인.

## 주의
- 파일을 쓰는 도구(save_preset, export_character 등 6개)는 덮어쓰기를 거부한다. 명시적으로 overwrite를 지시해야 한다.
- Blender의 undo는 이 도구들의 변경을 되돌리지 못한다. 포즈 되돌리기는 `mpfb_reset_pose`.
- 에셋 팩(faceunits01 등)이 필요한 도구는 팩 없이는 거부 메시지를 반환한다.
