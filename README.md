# MPFB 캐릭터 스킬

Blender에서 MakeHuman 기반 3D 인물을 만들고, 게임이나 웹에서 읽을 수 있는 파일로 내보내는 로컬 에이전트용 스킬입니다. 설치와 연결부터 체형, 리그, 의상, 스킨, 포즈, 경량 GLB 내보내기까지 한 흐름으로 안내합니다. 웹 데모에서는 완성된 캐릭터의 모델과 동작을 바로 확인할 수 있습니다. **캐릭터 생성은 로컬 Blender에서, 확인은 웹 브라우저에서** 합니다.

**[웹에서 3D 데모 열기](https://sigco3111.github.io/mpfb-character-skill/)** · [스킬 본문](SKILL.md) · [게임용 내보내기](references/game-export-optimization.md)

## 실제 데모 화면

![웹 뷰어에서 풀디테일 캐릭터 1의 전신과 모델 정보, 애니메이션 버튼이 보이는 화면](docs/screenshots/character-1.png)

캐릭터 1의 기본 자세. 삼각형 29,724개, 본 163개, GLB 17.70 MB.

![웹 뷰어에서 캐릭터 4 로우폴리 버전이 춤을 추는 화면](docs/screenshots/character-4-lowpoly-dance.png)

캐릭터 4의 로우폴리 버전에서 '춤' 재생 중. 삼각형 16,175개, 본 163개, GLB 2.66 MB. 아래 화면을 포함해 모두 실제 GitHub Pages에서 캡처했습니다.

<img src="docs/screenshots/character-3-lowpoly-mobile.png" alt="390px 모바일 화면 에뮬레이션에서 캐릭터 3 로우폴리 모델과 선택기, 정보 및 동작 버튼이 표시된 모습" width="320">

캐릭터 3의 로우폴리 버전. Chromium 모바일 화면 에뮬레이션(390 × 844)에서 모델과 조작 패널을 확인했습니다.

## 데모 사용법

1. 우측 상단 선택기에서 풀디테일 캐릭터 1~4 또는 로우폴리 캐릭터 2~4를 고릅니다. 처음에는 풀디테일 캐릭터 1을 불러옵니다.
2. 마우스로 드래그해 회전하고, 휠로 확대·축소하거나 오른쪽 버튼으로 드래그해 화면을 이동합니다. 터치에서는 한 손가락 드래그로 회전하고, 두 손가락으로 확대·축소 또는 이동합니다.
3. 정보 패널에서 대기·걷기·달리기·춤·상호작용을 고르면 반복 재생합니다. 같은 버튼을 다시 누르면 멈춥니다. 걷기와 달리기는 제자리 동작입니다.
4. 자동 회전, 바닥 그리드, 스켈레톤, 밝은 배경을 켜거나 끌 수 있습니다. 카메라 초기화는 현재 모델이 화면에 다시 들어오도록 맞춥니다.

## 설치 및 실행

### 로컬에서 캐릭터 만들기

1. Blender **5.0 이상**, Python **3.10 이상**과 `venv`, Git, `stdio` MCP 클라이언트를 준비합니다.
2. 이 저장소를 로컬 에이전트가 접근할 수 있는 경로에 클론하고 [`SKILL.md`](SKILL.md)를 읽힙니다. 사용 중인 에이전트가 별도 스킬 디렉터리를 요구하면 그 디렉터리에 넣습니다.
3. [설치 가이드](references/install.md)에 따라 Blender에 **MPFB2**와 **MakeHuman system assets** 팩을 설치합니다. `mpfb-mcp`를 별도로 클론하고, **같은 체크아웃**에서 Blender용 MPFB Bridge와 Python용 MCP 서버를 설치합니다.
4. MCP 클라이언트에 가상환경의 `mpfb-mcp` 실행 파일을 절대 경로로 등록합니다. Blender에서 Bridge 서버를 켠 뒤 `mpfb_get_status`의 `state: "ok"`와 버전을 확인하고, 테스트 씬에서 `mpfb_create_human`을 호출합니다.

### 뷰어만 로컬에서 실행하기

아래 명령을 실행한 뒤 브라우저에서 `http://127.0.0.1:8000/`을 엽니다. ES 모듈과 GLB를 HTTP로 불러오므로 `index.html`을 파일로 직접 열지 않습니다. 뷰어를 보는 데 Blender, MCP 서버, Node.js 빌드는 필요하지 않습니다.

```sh
git clone https://github.com/sigco3111/mpfb-character-skill.git
cd mpfb-character-skill
python -m http.server 8000 --bind 127.0.0.1 --directory docs
```

## 구현된 시스템 상세

### 1. 스킬과 참고 문서

| 파일 | 역할 |
| --- | --- |
| [`SKILL.md`](SKILL.md) | 스킬 진입점. 필요한 프로그램, MCP 연결 검증, 생성 순서와 결과 확인 기준 |
| [`references/install.md`](references/install.md) | 운영체제별 설치 경로, Bridge 설치, MCP 클라이언트 설정, GUI·헤드리스 실행, 업데이트 |
| [`references/character-workflow.md`](references/character-workflow.md) | 캐릭터 생성 절차, 주요 도구, 프리셋·포즈·여러 캐릭터 배치 |
| [`references/game-export-optimization.md`](references/game-export-optimization.md) | 압축 전 기준 측정, 텍스처 축소, 메시 단순화, 압축 선택과 엔진 검증 |
| [`references/troubleshooting.md`](references/troubleshooting.md) | 연결, 에셋, 리그, 파일 저장에 문제가 있을 때 확인할 항목 |

### 2. 캐릭터 생성과 내보내기

- **생성·형상:** 기본 인물 생성이나 저장한 프리셋 불러오기로 시작합니다. `mpfb_set_macro_details`로 기본 체형을, `mpfb_set_targets`로 세부 형상을 조절합니다. 형상 변경 뒤 기존 의상이 맞지 않으면 다시 피팅합니다.
- **리깅·에셋:** 기본 리그를 먼저 붙이고(`mpfb_add_rig`), 옷과 헤어를 장착한 뒤(`mpfb_add_asset`) 스킨과 재질을 선택합니다. Rigify를 쓰는 경우 메타리그를 기준으로 의상을 맞춘 후 최종 리그를 생성합니다.
- **배치·포즈:** 의상 장착을 마친 후 씬에 배치합니다. 포즈 조작과 재질 변경은 필요에 따라 별도 도구를 사용합니다. 캐릭터를 다시 만들 때는 프리셋을 저장해 재사용할 수 있습니다.
- **내보내기:** `mpfb_create_export_copy`로 사본을 만든 뒤 `mpfb_export_character`로 glTF/GLB, FBX 또는 USD를 내보냅니다. 출력은 Bridge에 설정한 디렉터리에 저장됩니다. Blender 씬의 원본과 경량화 작업용 사본을 분리하고, 실제 출력 파일이 생겼는지 확인합니다.

### 3. 웹 뷰어와 모델 전환

- [`docs/index.html`](docs/index.html)이 카메라, 조명, 버튼, 로딩 화면과 모델 목록을 관리합니다. 자동 회전 중 직접 조작하면 회전을 잠시 멈추고, 토글이 켜져 있을 때 조작 종료 3초 후 다시 회전합니다.
- 모델은 선택한 GLB만 요청합니다. 첫 진입 시 1개를 불러오고 나머지 6개는 선택할 때 읽습니다. 전환 중에는 중복 요청을 막고, 새 모델을 읽지 못하면 이전 모델과 선택값을 유지합니다.
- 전환에 성공하면 이전 애니메이션과 스켈레톤 헬퍼를 정리하고, 지오메트리·텍스처·재질·스켈레톤의 GPU 자원을 해제합니다. 새 모델의 경계 상자로 카메라와 바닥 높이를 맞춥니다.
- 정보 패널은 로드된 모델의 메시·삼각형·본을 세고, 재질과 텍스처 표시 항목을 집계합니다. GLB 용량은 모델 목록에 기록한 배포 파일의 바이트를 십진 MB로 변환한 값입니다. 로딩 중 다운로드 표시는 1,048,576바이트 단위를 사용하므로 완료 후 용량 표기와 숫자가 다를 수 있습니다.

### 4. 애니메이션과 리타게팅

원본 [Quaternius Universal Animation Library](https://quaternius.com/packs/universalanimationlibrary.html)의 동작을 데모의 MakeHuman 리그에 옮긴 뒤 GLB에 포함합니다. 변환은 **내보내기 파일을 준비할 때** 이루어지며, 웹에서는 원본 애니메이션 팩을 다운로드하거나 서로 다른 뼈대를 다시 매핑하지 않습니다.

| 뷰어 이름 | 원본 클립 |
| --- | --- |
| 대기 | `Idle_Loop` |
| 걷기 | `Walk_Loop` |
| 달리기 | `Jog_Fwd_Loop` |
| 춤 | `Dance_Loop` |
| 상호작용 | `Interact` |

7개 GLB 모두 163개 관절을 가진 스킨 1개와 5개 클립을 포함합니다. 각 클립은 MakeHuman 대상 노드에 연결된 회전 채널 52개와 이동 채널 1개로 구성됩니다. 뷰어는 `GLTFLoader`가 읽은 클립으로 버튼을 만들고, `AnimationMixer`에서 한 번에 한 클립을 재생하며 프레임마다 시간을 업데이트합니다. 리타게팅 변환 스크립트와 본 매핑표는 이 저장소에 포함되어 있지 않습니다. 출처와 적용 범위는 [애니메이션 출처 문서](docs/animation-sources.md)에 정리했습니다.

### 5. 눈과 헤어의 렌더링 보정

- **눈:** 데모 GLB에 흰자와 갈색 홍채 재질이 있습니다. 별도로 [`docs/forward-gaze.js`](docs/forward-gaze.js)는 오목한 눈 표면 때문에 카메라를 따라오는 것처럼 보이는 착시를 줄입니다. 눈 재질이 쓰는 정점만 골라 좌우를 나눠 얕은 볼록면을 만듭니다. 공유 위치 버퍼를 복제하고, 눈 UV와 웨이트는 그대로 두며, 법선과 경계 캐시를 갱신합니다. 눈 본으로 카메라를 추적하거나 시선을 움직이는 기능은 아닙니다. 이 뷰어 보정은 GLB를 다른 엔진에서 열면 자동으로 적용되지 않습니다.
- **헤어:** 얇은 헤어 카드는 투명 블렌딩 대신 `alphaTest: 0.4`, 양면 렌더링, 깊이 기록으로 정렬 아티팩트를 줄입니다. 알파 블렌딩으로 잘못 설정된 나머지 재질에는 불투명 처리를 적용합니다. 스킨드 메시가 포즈에 따라 갑자기 사라지는 일을 막기 위해 데모 모델의 프러스텀 컬링을 끕니다.

### 6. 경량 내보내기와 실측

모핑 프롬프트는 인물의 형태를 바꾸는 도구이고, 게임용 삼각형 수와 용량 예산은 별도의 내보내기 단계에서 맞춥니다.

1. **기준 GLB:** 원본과 사본을 분리하고 파일 크기, 각 메시의 삼각형 수, 내장 이미지 바이트, 리그와 클립을 기록합니다. 캐릭터 1의 17.70 MB 중 약 16.07 MB가 내장 이미지입니다.
2. **텍스처 예산:** 얼굴·몸은 긴 변 1024px, 옷·헤어는 512px부터 비교하는 것이 가이드의 출발점입니다. 헤어 카드의 알파와 재질별 색 공간을 유지합니다. 텍스처 크기와 GPU 메모리, GLB 전송 용량은 같은 지표가 아닙니다.
3. **메시 예산:** Blender Decimate나 내보낸 GLB에서의 단순화 중 하나를 적용하고, 같은 비율로 두 번 줄이지 않습니다. 눈·얼굴·헤어 카드·관절·셰이프키는 별도 점검합니다. 캐릭터 4의 `short04`는 최종 로우폴리에서 풀디테일과 같은 1,050 삼각형을 유지합니다.
4. **압축과 로더:** 이 데모의 로우폴리 3개에는 `EXT_meshopt_compression`이 필수입니다. 뷰어는 로컬 Meshopt 디코더를 `GLTFLoader.setMeshoptDecoder()`로 연결합니다. Draco는 가이드에서 다루는 별도 선택지이며 이 뷰어에는 Draco 디코더를 연결하지 않았습니다.
5. **검수:** 최종 파일에서 수치와 클립을 다시 읽고, 실제 사용 엔진에서 여러 각도·동작으로 확인합니다. 작은 파일이라고 스킨이나 표정이 보존됐다고 보지 않습니다.

| 캐릭터 | 풀디테일 삼각형 / 용량 | 로우폴리 삼각형 / 용량 | 삼각형 감소 | 용량 감소 |
| --- | ---: | ---: | ---: | ---: |
| 1 | 29,724 / 17.70 MB | 미제공 | - | - |
| 2 | 28,520 / 12.43 MB | 15,811 / 2.68 MB | 44.6% | 78.4% |
| 3 | 37,346 / 16.02 MB | 18,491 / 2.65 MB | 50.5% | 83.4% |
| 4 | 29,172 / 18.16 MB | 16,175 / 2.66 MB | 44.6% | 85.4% |

용량과 감소율은 저장소의 GLB 바이트를 기준으로 계산했습니다. 삼각형은 GLB의 인덱스 개수를 읽어 집계했습니다. 용량 감소율에는 메시 구조, 이미지 및 압축 변경이 함께 반영되며, Meshopt만의 절감률이 아닙니다.

## 기술 상세

| 계층 | 구성과 역할 |
| --- | --- |
| 로컬 편집 | Blender 5.0+와 MPFB2. 체형 모핑, 에셋 장착, 스킨·리그와 내보내기용 사본 관리 |
| 로컬 연결 | Python 3.10+의 `mpfb-mcp`, MCP 클라이언트와 `stdio` JSON-RPC. Blender 내부 MPFB Bridge와 기본 TCP `127.0.0.1:9877`로 연결 |
| 모델 포맷 | glTF 2.0 바이너리(GLB). 스킨, 내장 이미지, 애니메이션 채널과 필요한 압축 확장을 같은 파일에 저장 |
| 웹 구현 | HTML·CSS·JavaScript ES 모듈, Three.js **r170** (`WebGLRenderer`, `OrbitControls`, `GLTFLoader`, `AnimationMixer`). `importmap`으로 `docs/vendor/`의 모듈을 읽음 |
| 화면 | 원근 카메라, ACES Filmic 톤 매핑과 sRGB 출력, 반구광과 방향광 3개, 소프트 섀도, 픽셀 비율 최대 2. 폭 600px 이하는 UI와 카메라 프레이밍을 따로 조정 |
| 배포 | GitHub Pages의 `docs/` 정적 파일. GLB URL의 버전 쿼리는 파일 변경 시 캐시를 구분. 외부 CDN에서 Three.js나 Meshopt를 읽지 않음 |

## 검증 범위

- **파일에서 확인:** 7개 GLB의 바이트, 삼각형, 스킨 관절, 클립과 채널, 로우폴리 압축 확장을 읽었습니다. 파일 크기는 뷰어 모델 목록과 일치합니다.
- **실행에서 확인:** 데스크톱 Chromium의 공개 Pages에서 캐릭터 1과 캐릭터 4 로우폴리 전환을 확인했습니다. 캐릭터 4의 춤 버튼을 누르고 본 회전이 프레임 간 달라지는 것을 확인했습니다. 390px 모바일 화면 에뮬레이션에서는 캐릭터 3 로우폴리 전환과 패널 표시를 확인했습니다.
- **별도 검증 필요:** 이 라운드에서는 새 PC에 Blender를 설치하는 과정, 모든 MCP 도구의 실행, 토큰 사용량 실측, 실제 모바일 기기와 Unity·Unreal·Godot에서의 동작, 모든 각도에서의 관통·표정 품질을 확인하지 않았습니다. 공개 뷰어가 열린다고 임의의 GLB가 모든 엔진에서 동작하는 것은 아닙니다.

## 출처와 라이선스

- [MPFB2 공식 문서](https://static.makehumancommunity.org/mpfb/docs/getting_started.html) · [mpfb-mcp](https://github.com/makehumancommunity/mpfb-mcp): Blender 설치·캐릭터 생성 절차와 MCP 연결의 원 출처입니다. 업스트림 라이선스는 각 프로젝트에서 확인합니다.
- [Quaternius Universal Animation Library](https://quaternius.com/packs/universalanimationlibrary.html): 이 데모의 5개 동작은 CC0 1.0 팩에서 가져왔습니다. 이 표기는 동작에만 적용되며 캐릭터 메시·의상·텍스처의 라이선스까지 뜻하지 않습니다. 재사용 전 해당 에셋의 출처와 조건을 확인하세요.
- Three.js는 MIT, Meshopt 디코더는 [MIT](docs/vendor/meshoptimizer-LICENSE.md)입니다. 저장소 자체에는 별도의 최상위 `LICENSE` 파일이 없습니다.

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
