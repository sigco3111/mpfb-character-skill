# 뷰어 애니메이션 출처

[Quaternius Universal Animation Library](https://quaternius.com/packs/universalanimationlibrary.html)의 [Godot Standard 무료판](https://store.godotengine.org/asset/quaternius/universal-animation-library/)에서 아래 동작을 골랐습니다. 원본 팩의 `License.txt`에 명시된 라이선스는 [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)입니다.

| 뷰어 버튼 | 원본 클립 |
| --- | --- |
| 대기 | `Idle_Loop` |
| 걷기 | `Walk_Loop` |
| 달리기 | `Jog_Fwd_Loop` |
| 춤 | `Dance_Loop` |
| 상호작용 | `Interact` |

동작은 이 데모의 MakeHuman 뼈대에 맞추어 변환했고, 걷기와 달리기는 화면 안에서 제자리 재생합니다. GLB에 해당 동작만 담았습니다. 이 출처 문서는 동작에 대한 것이며, 기존 캐릭터 모델·의상·텍스처의 라이선스를 변경하지 않습니다.

캐릭터 1~4와 캐릭터 2~4의 로우폴리 버전 모두 위 다섯 동작을 지원합니다. 뷰어는 현재 선택한 캐릭터의 GLB만 불러옵니다. 로우폴리 GLB는 `EXT_meshopt_compression`을 사용하며, 뷰어에 포함된 Meshopt 디코더로 열립니다. 다른 엔진에서 열려면 같은 확장을 지원해야 합니다.
