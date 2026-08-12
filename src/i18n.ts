// ============================================================================
//  한국어 / English i18n — UI 문자열만 노출, 식별자는 절대 건드리지 않음
// ============================================================================

const KO = {
  // ---- 앱 / 메타 ----
  appTitle: '폴 배치 스튜디오 (한글판)',
  appBrand: '폴 스튜디오',
  appVersion: 'v1.4.0 프로페셔널',

  // ---- 헤더 / 네비 ----
  navViewport: '뷰포트',

  // ---- 사이드바 ----
  pathDesigner: '경로 디자이너',
  activeDraft: '활성 드래프트',
  pointsSuffix: '개',
  point: '개',
  finishPathSpawn: '경로 확정 및 생성',
  clearDraft: '드래프트 지우기',
  draftHint: '3D 그리드를 좌클릭하여 배치 시작',
  selectionModeHint: '선택 모드 활성화.\n3D 씬의 폴을 클릭하여 3D 기즈모로 이동하세요.',

  // ---- 조명 설정 ----
  lightingSetup: '조명 설정',
  keyLight: '01. 키 라이트',
  fillLight: '02. 필 라이트',
  backLight: '03. 백 라이트',

  // ---- 리셋 ----
  resetStudioDefault: '스튜디오 기본값 재설정',

  // ---- 우측 패널 ----
  studioSetup: '스튜디오 설정',
  cableProperties: '🔌 케이블 속성',
  cableThickness: '케이블 두께',
  shortCablesSag: '짧은 케이블 처짐',
  longCablesSag: '긴 케이블 처짐',
  interPoleWiresSag: '폴간 전선 처짐',
  straightIndicator: '0.00 (직선)',

  // ---- 폴 목록 ----
  activePoles: '개의 활성 폴',
  clearAll: '전체 지우기',
  noPolesYet: '아직 배치된 폴이 없습니다.\n왼쪽의 "경로 그리기" 모드를 사용하세요.',

  // ---- 폴 카드 ----
  connectTo: '연결 대상',
  unconnectedOption: '(없음 - 미연결)',
  xPosition: 'X 위치',
  yElevation: 'Y 고도',
  zPosition: 'Z 위치',
  yRotation: 'Y 회전',
  removePole: '폴 제거',
  unitMeter: 'm',
  unitDegree: '°',

  // ---- 카메라 HUD ----
  cameraFocalLength: '카메라 초점 거리',
  isoSpeed: 'ISO 감도',

  // ---- 모드 전환 ----
  pathDrawingMode: '✏️ 경로 그리기',
  selectionMode: '🔍 선택 모드',

  // ---- 하단 상태 바 ----
  sceneLabel: '씬',
  sceneMultiPoleStudio: 'MULTI_POLE_STUDIO',
  polesLabel: '폴 수',
  lightsLabel: '조명',
  lightsCount: '003',
  renderEngine: '렌더 엔진',
  renderEngineCyclesOptix: 'CYCLES_OPTIX',
  renderReady: '준비 완료',

  // ---- ControlSlider 단위 표시 ----
  tempUnit: '온도',
  radiusUnit: '반경',
  sizeUnit: '크기',
};

const EN = {
  appTitle: 'Pole Studio',
  appBrand: 'Pole Studio',
  appVersion: 'v1.4.0 Professional',

  navViewport: 'Viewport',

  pathDesigner: 'Path Designer',
  activeDraft: 'Active Draft',
  pointsSuffix: '',
  point: ' Point',
  finishPathSpawn: 'Finish Path & Spawn',
  clearDraft: 'Clear Draft',
  draftHint: 'Left-click on the 3D ground grid to start placing points',
  selectionModeHint: 'Selection Mode active.\nClick on any pole on the 3D scene to translate it using the 3D Gizmo.',

  lightingSetup: 'Lighting Setup',
  keyLight: '01. Key Light',
  fillLight: '02. Fill Light',
  backLight: '03. Back Light',

  resetStudioDefault: 'Reset Studio Default',

  studioSetup: 'Studio Setup',
  cableProperties: '🔌 Cable Properties',
  cableThickness: 'Cable Thickness',
  shortCablesSag: 'Short Cables Sag',
  longCablesSag: 'Long Cables Sag',
  interPoleWiresSag: 'Inter-pole Wires Sag',
  straightIndicator: '0.00 (Straight)',

  activePoles: ' active pole',
  clearAll: 'Clear All',
  noPolesYet: 'No poles placed yet.\nUse "Path Drawing" mode on the left to spawn.',

  connectTo: 'Connect To',
  unconnectedOption: '(None - Unconnected)',
  xPosition: 'X Position',
  yElevation: 'Y Elevation',
  zPosition: 'Z Position',
  yRotation: 'Y Rotation',
  removePole: 'Remove Pole',
  unitMeter: 'm',
  unitDegree: '°',

  cameraFocalLength: 'Camera Focal Length',
  isoSpeed: 'ISO Speed',

  pathDrawingMode: '✏️ Path Drawing',
  selectionMode: '🔍 Selection Mode',

  sceneLabel: 'SCENE',
  sceneMultiPoleStudio: 'MULTI_POLE_STUDIO',
  polesLabel: 'POLES',
  lightsLabel: 'LIGHTS',
  lightsCount: '003',
  renderEngine: 'RENDER ENGINE',
  renderEngineCyclesOptix: 'CYCLES_OPTIX',
  renderReady: 'RENDER READY',

  tempUnit: 'Temp',
  radiusUnit: 'Radius',
  sizeUnit: 'Size',
};

let current = KO;

export function setLanguage(lang: 'ko' | 'en'): void {
  current = lang === 'en' ? EN : KO;
}

export function t(key: string): string {
  const v = (current as Record<string, string>)[key];
  if (v !== undefined) return v;
  const e = (EN as Record<string, string>)[key];
  if (e !== undefined) return e;
  return key;
}

export const L = {
  KO,
  EN,
  current: () => current,
};
