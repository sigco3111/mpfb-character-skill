# 트러블슈팅 (mpfb-mcp 공식 INSTALL.md 표 기준)

| 증상 | 원인과 조치 |
|---|---|
| 모든 도구가 connection refused | 브리지 서버가 시작되지 않음(install.md 7단계). 또는 `MPFB_BRIDGE_HOST`/`MPFB_BRIDGE_PORT`가 브리지와 다름. |
| **Start MPFB Bridge server** 실패 "address already in use", 또는 패널이 자동 시작 실패 표시 | 9877 포트를 다른 것이 점유 — 대부분 브리지가 이미 켜진 다른 Blender (그쪽이 클라이언트와 통신 중). 그것을 끄거나, 설정과 클라이언트 구성의 포트를 함께 변경. |
| `mpfb_get_status`가 `absent` | 그 Blender에 MPFB가 설치·활성화되지 않음. 브리지 설정 패널에 어디를 찾았는지 표시됨. |
| `mpfb_get_status`가 `not_initialized` | MPFB는 로드됐으나 시작 중 실패. Blender 콘솔(Windows: *Window → Toggle System Console*, 그 외: Blender를 시작한 터미널)에 MPFB의 에러가 있다. |
| `blender --background --command mpfb_bridge`가 command unknown | 애드온이 설치됐지만 그 Blender에서 활성화되지 않음. 비활성 확장은 명령행 명령을 등록하지 않는다. |
| 애드온 목록에 MPFB Bridge가 없음 | Blender 5.0 미만이거나, 심볼릭 링크가 `bridge/mpfb_bridge/`가 아닌 `bridge/`를 가리키거나, 추가 후 Blender를 재시작하지 않음. |
| 클라이언트가 서버를 failed/disconnected로 표시 | 구성의 mpfb-mcp 경로가 절대 경로가 아니거나 venv 밖을 가리킴. `claude mcp list` 또는 Claude Desktop의 MCP 로그에서 실제 에러 확인. |
| 스킨·옷·리그 목록이 빈 채로 옴 | 에셋 팩이 MPFB에 설치되지 않음(install.md 2단계), 또는 팩 설치 후 Blender 미재시작. |
| `mpfb_generate_rigify_rig` 실패 | Blender 애드온에서 Rigify가 활성화되지 않음. |
| `mpfb_set_face_units` 거부 | 선택 팩 `faceunits01` 미설치. |
