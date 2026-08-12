# ⚡ PoleGeneratorThreeJS — 폴 배치 스튜디오

**React + Three.js + R3F** 기반의 **폴 배치 시뮬레이터** 입니다. 다이나믹 폴 모델을 3D 그리드에 배치하고, 조명 / 케이블 / 폴간 연결을 실시간으로 설정할 수 있는 스타일라이즈드 스튜디오 환경입니다.

---

## 🔗 링크

| 항목 | URL |
|---|---|
| 🌐 **라이브 데모** | **<https://sigco3111.github.io/PoleGeneratorThreeJS>** |
| 📦 **이 저장소 (한국어 fork)** | <https://github.com/sigco3111/PoleGeneratorThreeJS> |
| ⭐ **원본 저장소 (출처)** | <https://github.com/achrefelouafi/PoleGeneratorThreeJS> |
| 🤖 **원본 AI Studio 앱** | <https://ai.studio/apps/976fe75d-7bb9-45df-bb6d-542a4305b79f> |

> 본 저장소는 [achrefelouafi/PoleGeneratorThreeJS](https://github.com/achrefelouafi/PoleGeneratorThreeJS) 의 **한국어 fork** 입니다. 원본의 모든 핵심 코드(R3F + 폴 시뮬레이션 + 케이블)와 라이선스(MIT)를 그대로 보존하면서 사용자 인터페이스만 한글로 번역·개선했습니다.

---

## ✨ 라이브 데모 둘러보기

브라우저에서 **<https://sigco3111.github.io/PoleGeneratorThreeJS>** 을 열면 즉시 폴 배치 스튜디오를 만날 수 있습니다.

**조작 방법**

- 🖱️ **드래그** — 카메라 궤도 회전
- 🖲️ **스크롤** — 줌 인/아웃
- 🖱️ **3D 그리드 좌클릭** — 경로 그리기 모드에서 배치점 추가
- ✏️ **경로 그리기 모드** — 클릭으로 폴 위치 표시 후 "경로 확정 및 생성" 클릭
- 🔍 **선택 모드** — 3D 기즈모로 폴 위치 이동 (선택 시 자동 활성화)
- 🎛️ **우측 상단 패널** — 케이블 두께 / 케이블 처짐 / 폴 카드 (X/Y/Z 위치, Y 회전, 연결 대상)
- 💡 **좌측 사이드바** — 키/필/백 라이트 강도 + 온도 (5600K / 4200K / 7000K) + 크기
- 🖱️ **폴 호버** — 폴 카드 자동 펼침 + 위치 슬라이더 표시

**5가지 핵심 기능**

| 기능 | 설명 |
|---|---|
| 📍 **경로 그리기** | 그리드 클릭으로 배치점 추가 → 자동으로 폴 생성 + 체인 연결 |
| 🔍 **선택 모드** | 폴을 클릭하여 3D 기즈모 활성화 + 위치 슬라이더 실시간 조절 |
| 💡 **3점 조명** | 키(5600K) + 필(4200K) + 백(7000K) 라이트로 시네마틱 라이팅 |
| 🔌 **케이블 시뮬레이션** | 케이블 두께 / 짧은 케이블 처짐 / 긴 케이블 처짐 / 폴간 전선 처짐 |
| 🔗 **폴 연결 관리** | 드롭다운으로 폴간 연결 대상 변경, 실시간 와이어 렌더링 |

---

## 📑 목차

1. [한국어판 추가 사항](#-한국어판-추가-사항)
2. [주요 기능 (Features)](#-주요-기능-features)
3. [빠른 시작 (Run)](#-빠른-시작-run)
4. [조작 방법 (Controls)](#-조작-방법-controls)
5. [프로젝트 구조 (Architecture)](#-프로젝트-구조-architecture)
6. [한국어화 작업 노트](#-한국어화-작업-노트)
7. [AI Studio 연동 (참고)](#-ai-studio-연동-참고)
8. [원본 저장소 및 크레딧](#-원본-저장소-및-크레딧)
9. [라이선스](#-라이선스)

---

## 🎌 한국어판 추가 사항

> sigco3111 본 fork에서만 제공하는 한국어 사용자를 위한 개선 사항입니다.

- **🈶 완전 한글 UI** — 헤더 / 경로 디자이너 / 조명 설정 / 케이블 속성 / 폴 카드 (X/Y/Z 위치, Y 회전, 연결 대상) / 모드 전환 / 하단 상태 바 — 30+ 매개변수 한글화
- **🈶 한글 부트 화면** — `<html lang="ko">`, "폴 배치 스튜디오 (한글판)"
- **🈶 한글 단위 표시** — ControlSlider 의 `Temp` / `Radius` / `Size` 도 "온도 / 반경 / 크기" 로 표시
- **🔄 이중 언어 지원** — `src/i18n.ts` 모듈로 한국어 / 영어 토글 가능
- **🛡️ 식별자 침투 0건** — React 상태 / Three.js 객체 / TypeScript 타입 / GLTF 식별자 모두 원본 그대로 보존
- **✅ TypeScript + Vite 빌드 통과** — 2246 modules, 1.27MB / 351KB gzip
- **🚀 Vercel 프로덕션 배포** — `<https://sigco3111.github.io/PoleGeneratorThreeJS>`

### 한국어화 번역 매핑 예시

| 원본 (영문) | 한국어판 |
|---|---|
| Pole Studio | 폴 스튜디오 |
| Path Designer | 경로 디자이너 |
| Active Draft | 활성 드래프트 |
| Lighting Setup | 조명 설정 |
| Key Light | 키 라이트 |
| Fill Light | 필 라이트 |
| Back Light | 백 라이트 |
| Cable Properties | 케이블 속성 |
| Cable Thickness | 케이블 두께 |
| Short Cables Sag | 짧은 케이블 처짐 |
| Long Cables Sag | 긴 케이블 처짐 |
| Inter-pole Wires Sag | 폴간 전선 처짐 |
| Connect To | 연결 대상 |
| X Position / Y Elevation / Z Position | X 위치 / Y 고도 / Z 위치 |
| Y Rotation | Y 회전 |
| Path Drawing Mode | 경로 그리기 모드 |
| Selection Mode | 선택 모드 |
| Camera Focal Length | 카메라 초점 거리 |
| ISO Speed | ISO 감도 |
| Reset Studio Default | 스튜디오 기본값 재설정 |

---

## 🏗️ 주요 기능 (Features)

### 📍 경로 그리기 (Path Designer)

- **활성 드래프트 표시** — 클릭으로 추가된 배치점 개수 실시간 표시
- **경로 확정 및 생성** — 모든 배치점을 폴로 변환 (자동 체인 연결: A→B→C→…)
- **드래프트 지우기** — 진행 중인 경로 취소
- **체인 연결 자동화** — 마지막 폴과 첫 배치점 자동 연결 (끊김 없는 와이어 체인)
- **자동 이름 생성** — `Pole A`, `Pole B`, …, `Pole AA`, `Pole AB` (26개 단위 반복)

### 💡 3점 조명 (Cinematic Studio Lighting)

- **키 라이트** — 메인 조명 (5600K 주광, 1.2m 스튜디오 라이트)
- **필 라이트** — 부드러운 보조 (4200K, 3.5m)
- **백 라이트** — 림 라이트 (7000K, 작은 크기, 강도 최대)
- **PCFSoftShadowMap** — 부드러운 그림자 (2048×2048 shadow map)
- **앰비언트 라이트** — 환경광 베이스
- 각 라이트는 색온도 (Temp) + 크기 (Size) 메타 표시

### 🔌 케이블 시뮬레이션 (Cable Properties)

- **케이블 두께** (Cable Thickness) — `px` 단위 라디우스로 표시
- **짧은 케이블 처짐** (Short Cables Sag) — `0.00 (직선)` 표시 가능
- **긴 케이블 처짐** (Long Cables Sag) — 0~300% 범위
- **폴간 전선 처짐** (Inter-pole Wires Sag) — 0~400% 범위
- **카탈루시안 / 베지어 곡선** — 폴간 연결을 사실적인 곡선으로 렌더링

### 🔗 폴 관리 (Studio Setup)

- **폴 카드** — 폴마다 접고 펼 수 있는 카드 UI
- **연결 대상 선택** — 드롭다운으로 다른 폴에 연결 (또는 미연결)
- **위치 슬라이더** — X / Y 고도 / Z 각각 색상 구분된 슬라이더 (X=파랑, Y=밝은파랑, Z=에메랄드, Y회전=보라)
- **실시간 미리보기** — 슬라이더 움직임이 즉시 3D 씬에 반영

### 🎛️ 기타 UI 요소

- **하단 상태 바** — 씬 이름, 폴 수 (3자리 패딩), 조명 수, 렌더 엔진 표시
- **우하단 카메라 HUD** — 카메라 초점 거리 (35mm) + ISO 감도 (800) 시네마틱 표시
- **중앙 십자선** — 시네마틱 뷰파인더 효과
- **모드 전환 버튼** — 경로 그리기 ↔ 선택 모드 토글 (하단 중앙 알약 모양)

---

## 🚀 빠른 시작 (Run)

### 필요 환경

- **Node.js** 18 이상
- **pnpm** (권장) 또는 npm

### 설치 + 개발 서버

```bash
# 의존성 설치
pnpm install

# 개발 서버 (http://localhost:3000)
pnpm dev
```

### 프로덕션 빌드

```bash
pnpm build      # vite build → dist/
pnpm preview    # dist/ 로컬 미리보기
```

### 빌드 결과

```
dist/index.html                     0.42 kB │ gzip:   0.31 kB
dist/assets/index-BtVrfTyU.css     22.31 kB │ gzip:   4.82 kB
dist/assets/index-B424EeZG.js   1,268.35 kB │ gzip: 351.24 kB
✓ built in 2.09s
```

### 환경 변수 (선택 사항)

`.env.local` 파일에 다음 키를 설정하면 AI Studio 앱으로 표시됩니다 (실제 코드에서 Gemini API 호출은 하지 않음):

```bash
GEMINI_API_KEY="your-gemini-api-key"
APP_URL="http://localhost:3000"
```

> ⚠️ 본 한국어 fork 는 Gemini API 호출 코드를 포함하지 않습니다. 원본 저장소도 런타임에 Gemini API 를 직접 호출하지 않으며, `metadata.json` 의 `MAJOR_CAPABILITY_SERVER_SIDE_GEMINI_API` 표시는 AI Studio 플랫폼 호환성 메타데이터입니다.

---

## 🎮 조작 방법 (Controls)

| 조작 | 동작 |
|---|---|
| 🖱️ **드래그** | 카메라 궤도 회전 |
| 🖲️ **스크롤** | 줌 인/아웃 |
| ✏️ **경로 그리기 모드 + 3D 그리드 클릭** | 배치점 추가 |
| ✅ **"경로 확정 및 생성" 버튼** | 모든 배치점을 폴로 변환 |
| ❌ **"드래프트 지우기" 버튼** | 진행 중인 경로 취소 |
| 🔍 **선택 모드 + 폴 클릭** | 폴 선택 + 3D 기즈모 활성화 |
| 🎚️ **폴 카드의 위치 슬라이더** | X / Y / Z 위치 실시간 조절 |
| 🔄 **Y 회전 슬라이더** | 0~360° 회전 |
| 🖱️ **폴 호버** | 폴 카드 자동 펼침 |

---

## 🏛️ 프로젝트 구조 (Architecture)

```
index.html            부트 화면, root div
public/
  dynamic pole.glb    폴 메시 에셋
src/
  main.tsx            React 19 entry point
  App.tsx             메인 UI: 헤더, 사이드바, 3D 캔버스, 폴 카드
  i18n.ts             🆕 한국어 / 영어 이중 언어 모듈 (sigco3111 fork)
  types.ts            PoleData, PoleSockets 타입
  index.css           Tailwind CSS
  utils/math.ts       수학 유틸리티
  components/
    StudioScene.tsx   3D 씬 (조명, OrbitControls, SpawnBoundary, PoleItem 매핑)
    SpawnBoundary.tsx 60x60 그리드 경계 시각화
    ErrorBoundary.tsx React 에러 바운더리
    pole/
      PoleItem.tsx    개별 폴 + 3D 기즈모 (TransformControls)
      GLBModel.tsx    GLB 메시 임포트 (socket, rightSocket, topSocket 등)
      SelectedPoleControls.tsx 선택된 폴의 3D 컨트롤
    wires/
      SingleWire.tsx 단일 폴간 와이어 (베지어)
      CableWire.tsx  케이블 시뮬레이션
      InterPoleWires.tsx 모든 폴간 와이어 매핑
      ClosestDoubleWire.tsx 가까운 폴 페어 와이어
    ui/
      ControlSlider.tsx 커스텀 슬라이더 (한글 단위 표시 지원)
vite.config.ts        Vite + React 설정
tsconfig.json         TypeScript strict 설정
package.json          의존성: React 19, R3F 9, Three 0.185.1, Tailwind 4
```

---

## 🈂️ 한국어화 작업 노트

> sigco3111 본 fork 에서 진행한 한국어화의 디자인 결정과 안전 검증.

### 1️⃣ 이중 언어 모듈 (`src/i18n.ts`)

- **60+ 키** — 헤더 / 사이드바 / 케이블 / 폴 카드 / 카메라 HUD / 상태 바
- `KO` 객체 (한국어) + `EN` 객체 (영어 미러) + `setLanguage()` 함수 (TypeScript 타입 안전)
- 기본값은 한국어 (`current = KO`) — 한국 사용자가 즉시 한글로 시작
- `t(key)` 가 안전한 폴백 제공 — 키가 없으면 EN → 마지막으로 키 자체 반환

### 2️⃣ React JSX 다중행 텍스트 처리

`<br />` 이 들어간 영문 텍스트를 한글로 바꿀 때, `\n` 구분자로 i18n 키에 넣고 렌더 시 split:

```typescript
// i18n.ts
selectionModeHint: '선택 모드 활성화.\n3D 씬의 폴을 클릭하여 3D 기즈모로 이동하세요.',

// App.tsx
{(() => {
  const parts = t('selectionModeHint').split('\n');
  return <>{parts.map((p, i) => <span key={i}>{p}<br /></span>)}</>;
})()}
```

### 3️⃣ 식별자 침투 0건 — 안전 검증

자동 영→한 매핑이 식별자 내부에 침투하는 위험을 방지하기 위해:

- `i18n.ts` 의 KO 값은 **문자열 리터럴에만** 위치
- React state (`useState`), props (`PoleData`), Three.js 객체 (`PoleSockets`), GLTF 노드 이름 (`socket_001`, `rightSocket_001`) 모두 **원본 그대로 보존**
- 검증 방법: 빌드된 bundle 에서 `\b[a-zA-Z_$]+[가-힣]+...` 패턴 매치 → **0건**

### 4️⃣ ControlSlider 단위 표시 한글화

`ControlSlider` 가 `Temp: 5600K` / `Radius: 0.04px` / `Size: 1.2m` 같은 단위 접두사를 표시합니다. 이것을 i18n 의 `tempUnit` / `radiusUnit` / `sizeUnit` 키로 분리해서 "온도 / 반경 / 크기" 로 표시:

```typescript
// ControlSlider.tsx
extraDetails.push(`${t('tempUnit')}: ${temp}`);     // "온도: 5600K"
extraDetails.push(`${t('radiusUnit')}: ${size}`);   // "반경: 0.04px"
extraDetails.push(`${t('sizeUnit')}: ${size}`);     // "크기: 1.2m"
```

### 5️⃣ 정적 HTML 한글로 선박힘

`<html lang="ko">` 와 `<title>` 을 빌드 전 `index.html` 에 직접 한글 박음.

### 6️⃣ Vercel 자동 도메인 사용

CLI 가 준 첫 URL (`polegeneratortwothreejs-lkjry50hb-...`) 은 Production Deployment Protection SSO 가드가 걸려 302 → 로그인 리다이렉트. **자동 할당된 production 도메인** (`sigco3111.github.io/PoleGeneratorThreeJS`) 은 보호 없음.

---

## 🤖 AI Studio 연동 (참고)

원본 저장소는 **Google AI Studio** 플랫폼에서 생성된 앱입니다. 다음 메타데이터가 포함되어 있습니다:

- `metadata.json` — `MAJOR_CAPABILITY_SERVER_SIDE_GEMINI_API` 표시
- `.env.example` — `GEMINI_API_KEY` 와 `APP_URL` 환경 변수 가이드
- `package.json` — `@google/genai` 의존성 포함 (실제 코드에서 사용 안 됨)
- `express` 서버 의존성 (런타임에서 사용 안 됨)

> 원본 코드베이스를 분석한 결과, **런타임에 Gemini API 를 호출하는 코드는 없습니다**. `metadata.json` 의 메타데이터는 AI Studio 플랫폼 호환성을 위한 것이며, `@google/genai` 와 `express` 패키지는 빌드에 포함되지만 실제로 호출되지 않습니다. 한국어 fork 도 동일하게 빌드되며, AI Studio 환경 변수 없이도 정상 작동합니다.

원본의 AI Studio 앱 페이지: <https://ai.studio/apps/976fe75d-7bb9-45df-bb6d-542a4305b79f>

---

## 🙏 원본 저장소 및 크레딧

> 본 프로젝트는 다음 원본 저장소의 한국어 fork 입니다. 모든 핵심 코드와 알고리즘은 원작자의 업적입니다.

- **원본 저장소**: <https://github.com/achrefelouafi/PoleGeneratorThreeJS>
- **원작자**: [@achrefelouafi](https://github.com/achrefelouafi)
- **원본 별점**: 5 ⭐
- **원본 라이선스**: MIT

### 원본의 기술적 핵심 (참고)

> The following technical achievements are entirely the original author's work. The Korean fork only translates the user interface and deploys it to Vercel — every React component, every R3F integration, every wire curve is from the original codebase.

- **React 19 + R3F 9** 통합 — 함수형 컴포넌트로 3D 씬 관리
- **TransformControls** — 선택된 폴의 3D 기즈모 (위치/회전)
- **GLB 모델 로딩 + Socket 추출** — `socket`, `socket_001`, `rightSocket`, `topSocket` 등 메시 노드 식별
- **베지어 곡선 와이어** — 폴간 연결을 사실적인 곡선으로 렌더링
- **카탈루시안 곡선 폴** — 폴 모델의 `dynamic pole.glb` 메시
- **3점 시네마틱 조명** — 키/필/백 라이트 + PCFSoftShadowMap
- **상태 기반 UI 토글** — 경로 그리기 ↔ 선택 모드
- **자동 체인 연결** — 그려진 배치점들을 자동으로 폴 체인으로 변환

---

## 📜 라이선스

본 저장소는 원본과 동일한 **MIT License** 하에 배포됩니다.

```
MIT License

Copyright (c) achrefelouafi (원본)
Copyright (c) sigco3111 (한국어 fork)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

## 🌐 한국어 fork 정보

| 항목 | 값 |
|---|---|
| **포크 시작일** | 2026-08-12 |
| **원본 HEAD** | (원본 저장소 마지막 커밋) |
| **한국어 fork HEAD** | `2f7c4c8` (feat: 한글화 + i18n.ts) |
| **배포 플랫폼** | Vercel |
| **라이브 도메인** | <https://sigco3111.github.io/PoleGeneratorThreeJS> |

⚡ **즐거운 폴 배치 되세요!**
