# 게임용 경량화 내보내기 (Blender 5.0+ / GLB)

MPFB2의 기본 메시 밀도는 프롬프트의 체형 설정으로 바뀌지 않는다. 캐릭터를 완성한 뒤 내보내기용 사본에서 텍스처와 메시를 줄인다. 적합한 에셋이 설치돼 있다면 [저해상도 프록시](https://static.makehumancommunity.org/mpfb/docs/assets/concept_proxymeshes.html)를 쓰는 것도 방법이다. 그 경우 원본은 그대로 두고, 내보내기에는 프록시만 포함되는지 확인한다.

## 1. 원본 보존과 기준 측정

1. `mpfb_create_export_copy`로 내보내기용 사본을 만든다. 원본 `.blend`를 덮어쓰지 말고 `File → Save As`로 작업 파일을 따로 저장한다. 수정할 텍스처도 원본과 다른 파일로 저장한다.
2. 사본에서 캐릭터 메시(몸, 눈, 옷, 머리 등)와 필요한 Armature만 선택한다. `File → Export → glTF 2.0`에서 `Format: glTF Binary (.glb)`, `Include → Selected Objects`를 선택한다. 필요한 스킨, 애니메이션, Shape Keys가 포함됐는지 확인하고 압축 없이 `character_base.glb`로 저장한다. 브리지 내보내기에서 필요한 설정을 제공하지 않으면 Blender의 glTF 내보내기를 사용한다.
3. 파일 크기와 실제 내보낸 삼각형 수, 텍스처 크기, 애니메이션 목록을 기록한다. 이 저장소의 초기 데모 GLB(커밋 `08c53fa`)는 약 17.7 MB와 29,724 삼각형 중, 내장 이미지가 약 16.1 MB였다. 이런 경우 파일 용량에는 텍스처 축소가, 렌더링 부하에는 삼각형 감소가 더 직접적이다.

## 2. 텍스처부터 줄이기

- 작업 파일의 Shader Editor에서 캐릭터에 연결된 Image Texture 노드를 확인한다. Image Editor에서 각 이미지를 열어 `Image → Resize`로 가로·세로 비율을 유지하면서 긴 변을 줄인다. 얼굴·몸은 2048 → 1024, 옷·헤어·신발은 1024/2048 → 512부터 비교한다. 정사각형이 아니라면 두 변에 같은 배율을 적용한다. 더 작은 이미지는 확대하지 않는다.
- `Image → Save As`로 별도 파일에 저장하고, 내보낼 머티리얼이 새 이미지를 참조하는지 확인한다. 원본 이미지의 색 공간을 유지한다(예: Base Color는 sRGB, Normal과 Roughness는 Non-Color). 헤어·속눈썹 등은 알파 채널을 유지하고 JPG로 바꾸지 않는다.
- 기본 호환성은 PNG/JPEG 경로부터 확인한다. 대상 로더가 `EXT_texture_webp`를 지원하면 glTF 내보내기의 `Data → Material → Images`에서 `WebP`를 시험하거나, 아래 gltfpack의 `-tw`를 사용한다. PNG/JPEG 없이 WebP만 내보낸 파일은 해당 확장을 지원하는 로더가 필요하다. 얼굴·헤어 경계와 노멀맵을 꼭 비교한다.

## 3. 실제 삼각형 수 줄이기

1. **셰이프키가 없는 메시:** Object Mode에서 사본 메시 선택 → `Modifier Properties → Add Modifier`에서 `Decimate` 검색 → `Collapse`. `Ratio`는 `0.5`부터 시도한다. 손가락·눈·얼굴이나 얇은 헤어 카드가 깨지면 해당 메시만 비율을 높이거나 제외한다. 좌우 대칭이 확실할 때만 `Symmetry: X`를 시험한다.
2. 적용 전에 `Decimate`를 스택의 맨 위, `Armature`보다 위로 옮겨 변형되지 않은 메시를 대상으로 한다. `Decimate` 헤더 메뉴에서 `Apply`한다. `Armature` 자체는 적용하지 않는다. 적용 후 관절 웨이트와 옷 관통을 확인한다. `0.5`와 `0.3`은 대상 메시가 원래 삼각형 수의 약 50%, 30%를 남기는 출발점이다. 전체 캐릭터 비율이나 품질은 보장하지 않는다.
3. **얼굴 표정·립싱크용 셰이프키가 있는 메시:** 해당 메시에는 Decimate를 적용하지 않는다. 키를 삭제하거나 glTF의 `Apply Modifiers`로 우회하지 않는다. Blender에서 `Data → Shape Keys`를 켜고 표정 애니메이션이 필요하면 `Animation → Shape Keys → Shape Keys Animations`도 켠다. 우선 키가 없는 옷·헤어를 줄이고, 얼굴 메시까지 줄여야 하면 비압축 GLB에 아래 `gltfpack -si`를 시험한다. 모프 데이터가 남아도 표정이 원래처럼 작동하는지는 확인해야 한다.

## 4. 메시 압축은 하나만 선택

**Draco (Blender 내보내기)**: `File → Export → glTF 2.0`에서 `Format: glTF Binary (.glb)` → `Data → Compression`(버전에 따라 `Draco Compression`)을 켠다. 기본 Compression Level 6과 기본 양자화 설정부터 시험한다. `KHR_draco_mesh_compression`이 필요하므로, Three.js라면 해당 버전의 디코더 파일을 배포하고 `loader.setDRACOLoader(new DRACOLoader().setDecoderPath('/draco/'))`를 호출한 뒤 연다. `/draco/`는 실제 배포 경로로 바꾼다.

**meshopt (gltfpack)**: [meshoptimizer 릴리스](https://github.com/zeux/meshoptimizer/releases)의 바이너리로 설치하고 `gltfpack -h`로 설치 버전의 플래그를 확인한다. Blender에서 축소한 텍스처를 포함한 **압축 없는 PNG/JPEG GLB**를 `character_source.glb`로 먼저 내보낸다. Draco 파일을 gltfpack에 넣지 않는다.

```sh
# 메시를 이미 Blender에서 줄였거나, 삼각형 수를 그대로 둘 때
# 새 출력 이름을 사용하고 기존 파일은 덮어쓰지 않는다.
gltfpack -i character_source.glb -o character_game.glb -c -kn

# Blender에서 Decimate를 적용하지 않았고 GLB에서 단순화도 시도할 때
gltfpack -i character_source.glb -o character_game_simplified.glb -c -kn -si 0.5
```

- `-c`는 `EXT_meshopt_compression`, `-kn`은 이름 있는 노드와 그 노드의 메시를 유지한다. `-si 0.5`는 삼각형 수 50%를 목표로 한다. 같은 메시를 Decimate한 뒤 같은 비율로 또 줄이지 않는다. gltfpack은 애니메이션을 다시 샘플링하거나 노드 구조를 바꿀 수 있으니 클립·리그와 런타임에서 참조하는 이름을 비교한다.
- Three.js에서는 `GLTFLoader.setMeshoptDecoder(MeshoptDecoder)`를 설정하고, 로더가 `KHR_mesh_quantization`도 지원하는지 확인한다. 텍스처는 필요에 따라 `-tw`(WebP) 또는 `-tc`(KTX2/Basis Universal, Three.js `KTX2Loader`와 트랜스코더 필요)를 하나만 추가한다. 로더의 지원이 확인되지 않으면 압축 확장 없이 줄인 GLB를 사용한다.

## 5. 예산 예시와 확인

다음 숫자는 모바일 웹게임 캐릭터 **1개당 시작 목표**이며, 엔진 제한이나 달성 보장이 아니다. 동시 캐릭터 수, 화면에서의 크기, 네트워크에 따라 조정한다.

| 항목 | 일반 캐릭터 | 원거리 NPC |
| --- | ---: | ---: |
| 삼각형 | 1만~1.5만 | 약 5천 |
| 텍스처 긴 변 | 1024 px 이하 | 512 px 이하 |
| 최종 GLB | 2~5 MB | 약 1 MB |

- 파일 크기와 삼각형 수를 **완성 GLB**에서 다시 확인한다. 목표에 못 미치면 이미지 바이트부터 확인하고, 얼굴·손·관절을 무리하게 줄이지 않는다.
- 실제 게임 엔진 또는 같은 버전·설정의 웹 로더에서 열어 쉐이딩, 헤어 투명도, 스킨, 관절 포즈, 필요한 표정·립싱크, 애니메이션 재생을 원본과 비교한다. glTF 형식 검사만으로 실제 재생 검증을 대체할 수 없다.
- 원본/최종 용량과 삼각형 수, 최종 GLB 절대 경로, 선택한 압축과 필요한 로더 확장을 보고한다. 실제 엔진에서 확인하지 못했다면 그 항목을 미검증으로 표시한다.

참고: [Blender Decimate](https://docs.blender.org/manual/en/5.0/modeling/modifiers/generate/decimate.html), [Blender Image Editor](https://docs.blender.org/manual/en/5.0/editors/image/editing.html), [Blender glTF 2.0](https://docs.blender.org/manual/en/5.0/addons/import_export/scene_gltf2.html), [MPFB 내보내기](https://static.makehumancommunity.org/mpfb/docs/exporting/index.html), [gltfpack 옵션](https://raw.githubusercontent.com/zeux/meshoptimizer/master/gltf/README.md).
