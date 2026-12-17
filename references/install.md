# 설치 상세 (mpfb-mcp 공식 INSTALL.md 기준, 2026-12-17 확인)

출처: https://github.com/makehumancommunity/mpfb-mcp 의 INSTALL.md
PyPI 패키지나 extensions.blender.org 등록이 없으므로 **모든 것을 클론에서 설치**한다.
서버와 브리지는 **같은 체크아웃**에서 설치해야 프로토콜 버전이 항상 일치한다.

## 1. Blender 설치
- https://www.blender.org/download/ 에서 5.0 이상 설치.
- 이미 MPFB를 Blender 5.0+에서 쓰고 있다면 MPFB 설치 단계는 건너뛴다.

## 2. MPFB2 + 에셋 팩
1. Blender → *Edit → Preferences → Get Extensions* → **MPFB** 검색·설치.
   (mpfb2 소스 체크아웃으로 설치해도 동일하게 동작한다.)
2. MakeHuman 커뮤니티 사이트에서 **MakeHuman system assets** 팩(+원하는 다른 팩) 다운로드.
   연결 후 `mpfb_list_urls` 도구가 주소를 알려준다 (MPFB 미설치 상태에서도 답한다).
3. MPFB 사이드바 패널 → *Apply assets → Library settings* → **Load pack from zip file** 을 팩마다 실행.
4. Blender 재시작.
- 스크린샷 있는 공식 가이드: https://static.makehumancommunity.org/mpfb/docs/getting_started.html

### 선택 구성요소 (특정 도구에만 필요)
- **Rigify** (Blender 내장, 기본 비활성) — `mpfb_generate_rigify_rig`, Rigify 메타리그 부착에 필요. *Edit → Preferences → Add-ons*에서 활성화.
- **faceunits01 에셋 팩** — `mpfb_set_face_units`에 필요. 없으면 이 도구만 거부 메시지를 반환한다.
- **기타 에셋 팩** (옷·헤어·프록시 등) — 카탈로그 도구가 나열할 대상.

## 3. mpfb-mcp 클론
```bash
git clone https://github.com/makehumancommunity/mpfb-mcp.git
cd mpfb-mcp
```
아래 모든 상대 경로는 이 디렉터리 기준. 절대 경로가 필요한 곳에는 `/path/to/mpfb-mcp`로 표기.

## 4. MPFB Bridge 설치 (두 가지 방법)

### 옵션 A: 심볼릭 링크 (체크아웃을 계속 업데이트할 경우 권장)
Blender 사용자 확장 디렉터리 (버전 `5.1`은 본인 버전으로):

| 플랫폼 | 디렉터리 |
|---|---|
| Linux | `~/.config/blender/5.1/extensions/user_default/` |
| macOS | `~/Library/Application Support/Blender/5.1/extensions/user_default/` |
| Windows | `%APPDATA%\Blender Foundation\Blender\5.1\extensions\user_default\` |

Linux/macOS:
```bash
mkdir -p ~/.config/blender/5.1/extensions/user_default
ln -s "$PWD/bridge/mpfb_bridge" ~/.config/blender/5.1/extensions/user_default/mpfb_bridge
```
Windows (cmd, 관리자 권한 불필요):
```
mklink /J "%APPDATA%\Blender Foundation\Blender\5.1\extensions\user_default\mpfb_bridge" C:\path\to\mpfb-mcp\bridge\mpfb_bridge
```
**주의:** `bridge/`가 아니라 `bridge/mpfb_bridge`를 링크한다. 매니페스트는 한 단계 아래에 있다.

### 옵션 B: zip 빌드 후 디스크에서 설치
```bash
mkdir -p dist
blender --command extension build --source-dir bridge/mpfb_bridge --output-dir dist
```
`dist/mpfb_bridge-<version>.zip`이 생긴다. Blender → *Edit → Preferences → Get Extensions* → 오른쪽 위 드롭다운 → **Install from Disk...** → zip 선택. zip 설치는 복사본이므로 코드를 갱신하면 다시 빌드·설치해야 한다.

### 활성화
Blender 재시작 → *Edit → Preferences → Add-ons* → **MPFB Bridge** 체크.
설정 패널에 **MPFB is loaded and initialized** 가 떠야 한다. "not loaded"면 여기서 멈추고 MPFB부터 고친다.
이 애드온은 소켓을 여는 `network` 권한을 선언하지만 **127.0.0.1에만 바인드**하고, Blender의 Allow Online Access 설정과 무관하게 동작한다.

## 5. mpfb-mcp 서버 설치
```bash
python3 -m venv .venv
.venv/bin/pip install -e .
```
Windows: `py -m venv .venv`, `.venv\Scripts\pip install -e .`

**editable 설치**이므로 `git pull` 후 재시작만으로 반영된다. 단, pyproject.toml의 의존성이 바뀌면 `pip install -e .` 재실행.

명령 위치: `/path/to/mpfb-mcp/.venv/bin/mpfb-mcp` (Windows: `.venv\Scripts\mpfb-mcp.exe`)
**MCP 클라이언트에는 반드시 이 절대 경로를 등록**한다 (venv가 활성화돼 있지 않으므로).
```bash
ls "$PWD/.venv/bin/mpfb-mcp"   # 존재 확인
```
손으로 실행해 테스트하지 않는다. stdin/stdout으로 JSON-RPC를 기다리며 멈춰 있을 뿐이다.

## 6. MCP 클라이언트 연결

### Claude Code
```bash
claude mcp add --scope user mpfb -- /path/to/mpfb-mcp/.venv/bin/mpfb-mcp
```
- `--scope local`(기본): 실행 디렉터리에서만. `--scope project`: 그 디렉터리의 `.mcp.json`에 기록(커밋 가능).
- 비기본 포트의 브리지: `claude mcp add --scope user -e MPFB_BRIDGE_PORT=9900 mpfb -- /path/to/mpfb-mcp/.venv/bin/mpfb-mcp`

확인:
```bash
claude mcp list
```
세션 안에서는 `/mcp` (새 코드를 pull한 뒤 재접속도 이것으로).
Claude Code에서 도구는 `mcp__mpfb__mpfb_get_status` 처럼 서버 이름 접두사가 붙는다.

### Claude Desktop
*Settings → Developer → Edit Config* → `claude_desktop_config.json`:

| 플랫폼 | 파일 |
|---|---|
| macOS | `~/Library/Application Support/Claude/claude_desktop_config.json` |
| Windows | `%APPDATA%\Claude\claude_desktop_config.json` |
| Linux | `~/.config/Claude/claude_desktop_config.json` |

`mcpServers` 아래에 추가 (기존 항목 유지):
```json
{
  "mcpServers": {
    "mpfb": {
      "command": "/path/to/mpfb-mcp/.venv/bin/mpfb-mcp",
      "args": []
    }
  }
}
```
Windows는 백슬래시 두 번: `C:\\path\\to\\mpfb-mcp\\.venv\\Scripts\\mpfb-mcp.exe`.
환경 변수는 `"args"` 옆에 `"env": { "MPFB_BRIDGE_PORT": "9900" }`.
Claude Desktop을 **완전히 종료 후 재시작** (시작할 때만 읽는다).

### 기타 클라이언트
stdio 서버를 띄울 수 있는 MCP 클라이언트면 된다: `.venv/bin/mpfb-mcp` 절대 경로, 인자 없음, 필요한 환경 변수.

### 환경 변수 (모두 선택, 클라이언트 설정의 서버 항목에 지정)
| 변수 | 기본값 | 역할 |
|---|---|---|
| `MPFB_BRIDGE_HOST` | `127.0.0.1` | 브리지가 listen하는 곳 |
| `MPFB_BRIDGE_PORT` | `9877` | 브리지 포트. 브리지 설정 또는 `--port`와 일치해야 함 |
| `MPFB_MCP_LOG_LEVEL` | off | `INFO`/`DEBUG` 시 호출을 stderr에 로그 |
| `MPFB_MCP_RECORD_DIR` | off | 모든 요청/응답을 파일로 보관. 공유 전 내용 확인, 저장소 안을 가리키지 말 것 |

`MPFB_MCP_BACKEND`은 더 이상 읽지 않는다. 남아 있으면 제거.

## 7. 브리지 서버 시작
**소켓은 Blender를 켤 때마다 꺼져 있다.** 설치만으로 포트가 열리지 않는다.

- **창이 있는 Blender:** *Edit → Preferences → Add-ons → MPFB Bridge* → **Start MPFB Bridge server**.
  매번 켜기 싫으면 **Start server when Blender starts** 체크 (기본 off, 다음 실행부터 적용).
  Auto-Save Preferences가 꺼져 있으면 *Save Preferences* 해야 유지된다.
  서버가 켜져 있는 동안 이 컴퓨터의 어떤 프로세스든 이 소켓으로 Blender를 조종할 수 있다.
  포트는 첫 번째 Blender만 가져간다. 두 번째 Blender는 패널에 그 사실을 표시하고 브리지 없이 동작.
- **창이 없는 Blender** (서버·파이프라인·테스트용):
  ```bash
  blender --background --command mpfb_bridge
  ```
  Ctrl+C/SIGTERM까지 서빙 (종료 코드 0). `--port 9900`으로 포트 변경 가능.
  `--command` 앞에는 Blender 인자(`.blend` 경로, `--python setup.py`, `--addons bl_ext.user_default.mpfb_bridge` 등)를 둘 수 있다.
  스크립트는 `MPFB Bridge listening on: ` 라인이 뜨면 바인드 완료로 보면 된다.

순서는 무관하다. 클라이언트가 mpfb-mcp를 먼저 띄워도 되고, 브리지가 뜨기 전에는 각 도구가 설정 패널을 가리키는 에러로 답한다 (`mpfb_list_urls`, `mpfb_list_docs` 제외).

## 8. 동작 확인
1. 클라이언트에서 `mpfb_get_status` → `state: "ok"` + MPFB·Blender 버전.
2. `mpfb_create_human` → Blender 씬에 캐릭터 출현.

추가 점검(체크아웃에서):
```bash
.venv/bin/python -m unittest discover -s tests   # 유닛 테스트 (Blender 불필요)
```
스모크 런 (실제 Blender 대상 전 도구 1회씩, 약 2초; 캐릭터를 씬에 남기므로 버릴 Blender에):
```bash
blender --background --command mpfb_bridge --port 9900
MPFB_BRIDGE_PORT=9900 PYTHONPATH=. .venv/bin/python verification/smoke.py
```

## 업데이트
심볼릭 링크 + editable 설치라 `git pull` 후:
- **Blender 재시작** (또는 MPFB Bridge 비활성→재활성)
- **MCP 서버 재시작** (Claude Code: `/mcp`, Claude Desktop: 완전 종료 후 재시작)

둘 다 할 것. 클라이언트와 브리지의 커밋이 다르면 프로토콜 버전 불일치로 모든 호출이 실패한다.
