# 캐릭터 생성 워크플로우와 도구 목록 (mpfb-mcp README 기준, 2026-12-17 확인)

업스트림 문서에서 mpfb-mcp를 초기 베타로 소개하며 도구 56개를 명시한다. Blender 실행 테스트는 업스트림의 검증 범위이며, 이 저장소에서 56개를 모두 재실행했다는 뜻은 아니다.
아래는 캐릭터 하나를 만들어 내보내는 표준 경로와 도구 분류.

## 표준 생성 경로

### 1. 생성
- `mpfb_create_human` — MPFB의 `HumanService.create_human()` 래퍼.
- `mpfb_create_human_from_preset` — 저장된 프리셋으로 재생성.
- 생성 후 `mpfb_get_character_summary`로 한 번에 상태 파악 (표현형·리그·에셋·스킨·모프·얼굴).

### 2. 형상
- `mpfb_set_macro_details` — 표현형(성별·나이·근육·체중·키·인종 비율)을 제자리에서 변경.
- `mpfb_set_targets` — 모델링 타겟 배치 설정. `mpfb_list_targets`로 가용 타겟 확인.
- `mpfb_symmetrize_targets` — 한쪽을 다른 쪽에 복사.
- 얼굴: `mpfb_set_face_units` (ARKit face units, faceunits01 팩 필요, 프리셋에 저장되지 않는 일시 변경),
  `mpfb_apply_expressions` (저장된 표정 블렌딩), `mpfb_save_expression` (구성한 얼굴을 표정 파일로 저장해야 유지됨).
- 형상을 바꾼 뒤에는 `mpfb_refit_human`으로 장착물 전체를 재피팅.

### 3. 리그 (옷 입히기 전!)
- `mpfb_list_rigs` → `mpfb_add_rig`.
- Rigify 사용 시: 옷·헤어 장착 **후** `mpfb_generate_rigify_rig`. Blender의 Rigify 애드온 활성화 필요.

### 4. 에셋 장착
- `mpfb_list_assets` — 설치된 의상·신체부위·프록시·스킨 확인 (인자 없으면 라이브러리 요약).
- `mpfb_add_asset` / `mpfb_remove_asset` — MHCLO 에셋 장착/해제. 이미 입은 것에 어떻게 맞출지 지정 가능.
- `mpfb_list_asset_materials` / `mpfb_set_asset_material` — 에셋의 대체 머티리얼 확인/색상 변경.

### 5. 스킨·머티리얼
- `mpfb_set_skin` — MPFB의 5가지 머티리얼 모델 중 하나로 스킨 적용.
- `mpfb_set_material_settings` — 홍채 색, 레이어드 스킨, 헤어·의상 틴트를 배치로 변경 (프리셋에 저장됨).
- `mpfb_get_material_settings` — 현재 값 읽기.

### 6. 배치·포즈 (옷을 다 입힌 뒤)
- `mpfb_place_character` — 씬의 원하는 위치·방향(카메라/지점 향하기)으로 이동. MPFB는 모든 캐릭터를 원점에 만든다.
  여러 캐릭터를 나란히 세울 때 차지하는 공간을 답해준다.
- 포즈: `mpfb_get_pose_controls` (부위별 컨트롤 파악) → `mpfb_set_pose_bones` (캐릭터 기준 forward/left/up으로 이동·회전·조준·스케일, 배치) → `mpfb_get_pose` (읽기).
- Rigify: `mpfb_set_pose_switches` (IK/FK·폴·페어런트·스트레치 스위치), `mpfb_set_rigify_hand_shape` / `mpfb_get_rigify_hand_shape` (주먹·가리키기·그립·핀치, 손가락 curl/spread).
- `mpfb_reset_pose` — rest 포즈로 복귀. **Blender의 undo는 이 도구들의 변경을 모른다.** 이 도구의 답변에 포함된 `restore_with` 호출로 되돌린다.

### 7. 내보내기
- `mpfb_create_export_copy` — MPFB의 Export copy 패널처럼 가공 사본 생성 (viseme·ARKit face units·GameEngine 머티리얼 옵션).
- `mpfb_export_character` — FBX/glTF/USD 한 파일로. Unity·Unreal·Godot 프리셋 있음.
  **파일은 Bridge 설정에 지정된 export 디렉터리에만 저장된다** (에이전트가 경로를 고르지 못한다).
- 세션을 넘겨 보관: `mpfb_save_preset` / `mpfb_list_presets`.
- 게임·웹 배포용 텍스처 축소, Decimate, Draco/meshopt 압축은 [게임용 경량화 내보내기](game-export-optimization.md)를 따른다.

## 순서 규칙 (MPFB는 순서 오류를 에러로 알리지 않는다)
1. 리그는 옷보다 **먼저**.
2. Rigify 생성은 옷을 입힌 **뒤**.
3. 이동(`mpfb_place_character`)은 옷을 다 입힌 **뒤**. 포니테일처럼 자체 서브리그가 있는 의상을 원점 밖 캐릭터에 입히면 refit 전까지 잘못 바인드된다.
도구는 발견한 위반을 보고할 뿐 강제하지 않는다.

## 유용한 성질
- **refit은 포즈를 유지한다** (MPFB 자체는 생성된 Rigify 리그에서 유지 못 함). `keep_pose`로 제어, 답변의 `pose_after_refit`으로 결과 확인.
- **캐릭터의 컬렉션이 view layer에서 제외돼 있어도** 호출 중에는 포함돼 동작하고 다시 제외된다. 캐릭터당 컬렉션 하나 구성이 가능. 답변의 `temporarily_included`로 확인.
- 파일을 쓰는 도구 6개 (`mpfb_save_preset`, `mpfb_save_expression`, `mpfb_export_character`, `mpfb_store_makeskin_material`, `mpfb_write_mesh_asset`, `mpfb_store_rig`) 는 **덮어쓰기를 명시해야만** 한다.

## 인트로스펙션 (읽기 전용, 항상 답함)
`mpfb_get_status`, `mpfb_get_character_summary`, `mpfb_list_objects`, `mpfb_get_object_info`, `mpfb_get_macro_details`, `mpfb_get_target_stack`, `mpfb_get_face_units`, `mpfb_get_expression`, `mpfb_get_material_settings`, `mpfb_get_pose_controls`, `mpfb_get_pose`, `mpfb_get_rigify_hand_shape`

## 카탈로그
`mpfb_list_rigs`, `mpfb_list_assets`, `mpfb_list_targets`, `mpfb_list_asset_materials`, `mpfb_list_presets`, `mpfb_list_expressions`

## 문서
`mpfb_list_urls` (MPFB 다운로드·에셋 팩·포럼·버그 리포트 주소 — Blender/MPFB가 안 떠 있어도 답함), `mpfb_list_docs` (개발자 문서 목록)

## NPC 여러 개를 한 대화에서 만들 때
- 캐릭터마다 `mpfb_create_human` → 형상 → 리그 → 의상 → 스킨 후 `mpfb_place_character`로 나란히 배치.
- 캐릭터를 지우는 도구는 아직 없다. 시험 생성은 보관하지 않을 파일에서 한다.
- 각 캐릭터를 `mpfb_save_preset`으로 저장해 두면 다음 세션에서 `mpfb_create_human_from_preset`으로 재사용해 토큰을 아낀다.

## 토큰 참고 (2026-12-17, 미측정 추정치)
캐릭터 1개 완성(생성→형상→리그→의상→스킨)까지 도구 호출 10회 안팎, 도구 설명문 오버헤드 포함 대략 1~3만 토큰으로 예상. 10만 토큰을 넘는 것은 캐릭터 여러 개를 한 대화에서 잇달아 만들거나 스크린샷으로 상태를 계속 읽는 방식일 때. 첫 실사용 시 실제 소비량을 측정해 이 파일에 기록할 것.
