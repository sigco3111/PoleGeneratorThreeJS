import React, { useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { PCFSoftShadowMap, Vector3 } from 'three';
import { ChevronDown, ChevronRight, Trash2 } from 'lucide-react';
import { StudioScene } from './components/StudioScene';
import { ControlSlider } from './components/ui/ControlSlider';
import { PoleData } from './types';
import { t } from './i18n';

export default function App() {
  const [keyIntensity, setKeyIntensity] = useState(150);
  const [fillIntensity, setFillIntensity] = useState(80);
  const [backIntensity, setBackIntensity] = useState(180);
  const [cableRadius, setCableRadius] = useState(4.0);
  const [shortCableLooseness, setShortCableLooseness] = useState(1.0);
  const [longCableLooseness, setLongCableLooseness] = useState(1.0);
  const [interPoleSag, setInterPoleSag] = useState(1.5);

  const [isPlacementMode, setIsPlacementMode] = useState(true);
  const [drawPoints, setDrawPoints] = useState<Vector3[]>([]);
  const [poles, setPoles] = useState<PoleData[]>([]);

  const [isRightPanelCollapsed, setIsRightPanelCollapsed] = useState(false);
  const [isCableExpanded, setIsCableExpanded] = useState(true);
  const [expandedPoles, setExpandedPoles] = useState<Record<string, boolean>>({});

  const [selectedPoleId, setSelectedPoleId] = useState<string | null>(null);
  const [hoveredPoleId, setHoveredPoleId] = useState<string | null>(null);

  useEffect(() => {
    if (selectedPoleId) {
      setExpandedPoles((prev) => {
        if (prev[selectedPoleId]) return prev;
        return { ...prev, [selectedPoleId]: true };
      });
    }
  }, [selectedPoleId]);

  const handleGridClick = (point: Vector3) => {
    setDrawPoints([...drawPoints, point.clone()]);
  };

  const handleFinishDraw = () => {
    if (drawPoints.length === 0) return;
    
    const newPolesList: PoleData[] = [];
    const timestamp = Date.now();

    drawPoints.forEach((point, idx) => {
      const totalPolesCount = poles.length + idx;
      const nextLetter = String.fromCharCode(65 + (totalPolesCount % 26)) + (totalPolesCount >= 26 ? Math.floor(totalPolesCount / 26) : '');
      
      const newPole: PoleData = {
        id: `pole-draw-${timestamp}-${idx}`,
        name: `Pole ${nextLetter}`,
        x: parseFloat(point.x.toFixed(2)),
        y: parseFloat(point.y.toFixed(2)),
        z: parseFloat(point.z.toFixed(2)),
        rotationY: 0
      };
      newPolesList.push(newPole);
    });

    // Chain connect them
    for (let i = 0; i < newPolesList.length - 1; i++) {
      newPolesList[i].connectedPoleId = newPolesList[i + 1].id;
    }

    // Connect last existing unconnected pole to first drawn pole for a seamless wire chain
    const updatedPoles = [...poles];
    if (updatedPoles.length > 0) {
      const lastPole = updatedPoles[updatedPoles.length - 1];
      if (!lastPole.connectedPoleId) {
        lastPole.connectedPoleId = newPolesList[0].id;
      }
    }

    const newlyExpanded = { ...expandedPoles };
    newPolesList.forEach((p) => {
      newlyExpanded[p.id] = true;
    });
    setExpandedPoles(newlyExpanded);

    setPoles([...updatedPoles, ...newPolesList]);
    setDrawPoints([]);
    setIsPlacementMode(false);
  };

  const handleClearDraw = () => {
    setDrawPoints([]);
  };

  return (
    <div className="w-full h-screen bg-[#0a0a0a] text-white flex flex-col font-sans overflow-hidden">
      {/* Header */}
      <header className="h-16 border-b border-white/10 flex items-center justify-between px-8 bg-[#0d0d0d] shrink-0">
        <div className="flex items-center gap-4">
          <span className="font-serif italic text-2xl tracking-tight text-white/90">{t('appBrand')}</span>
          <span className="px-2 py-0.5 border border-white/20 rounded text-[10px] uppercase tracking-widest text-white/50">{t('appVersion')}</span>
        </div>
        <div className="flex gap-6 text-[11px] uppercase tracking-[0.2em] text-white/60">
          <span className="text-white border-b border-white/40 pb-1 cursor-pointer">{t('navViewport')}</span>
        </div>
      </header>

      <main className="flex-1 flex overflow-hidden">
        {/* Sidebar Controls */}
        <aside className="w-80 border-r border-white/10 bg-[#0d0d0d] p-6 flex flex-col shrink-0 overflow-y-auto justify-between">
          <div>
            {/* Path Designer Section */}
            <section className="mb-8 pb-6 border-b border-white/5">
              <div className="flex justify-between items-center mb-4">
                <h2 className="font-serif italic text-lg text-white/80">{t('pathDesigner')}</h2>
              </div>

              {isPlacementMode ? (
                <div className="p-3 bg-white/5 border border-white/10 rounded-sm">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[9px] uppercase tracking-wider text-white/40">{t('activeDraft')}</span>
                    <span className="text-[10px] font-mono font-bold bg-blue-500/20 text-blue-300 px-1.5 py-0.5 rounded">
                      {drawPoints.length}{t('pointsSuffix')}
                    </span>
                  </div>
                  {drawPoints.length > 0 ? (
                    <div className="flex flex-col gap-1.5">
                      <button
                        type="button"
                        onClick={handleFinishDraw}
                        className="w-full py-1.5 bg-blue-600 hover:bg-blue-500 text-[10px] text-white uppercase font-bold tracking-wider rounded transition-colors cursor-pointer"
                      >
                        {t('finishPathSpawn')}
                      </button>
                      <button
                        type="button"
                        onClick={handleClearDraw}
                        className="w-full py-1 border border-red-500/30 hover:border-red-500 hover:bg-red-500/10 text-[9px] text-red-400 uppercase font-semibold tracking-wider rounded transition-colors cursor-pointer"
                      >
                        {t('clearDraft')}
                      </button>
                    </div>
                  ) : (
                    <div className="text-[9px] text-white/30 italic text-center py-3 bg-white/5 rounded border border-dashed border-white/5">
                      {t('draftHint')}
                    </div>
                  )}
                </div>
              ) : (
                <div className="p-3 bg-white/[0.02] border border-white/5 rounded-sm text-center text-[10px] text-white/40 italic">
                  {(() => { const parts = t('selectionModeHint').split('\n'); return <>{parts.map((p, i) => <span key={i}>{p}<br /></span>)}</>; })()}
                </div>
              )}
            </section>

             {/* Lighting Setup */}
            <section>
              <h2 className="font-serif italic text-lg mb-4 text-white/80">{t('lightingSetup')}</h2>

              <ControlSlider
                label={t('keyLight')}
                value={keyIntensity}
                onChange={setKeyIntensity}
                temp="5600K"
                size="1.2m"
              />
              <ControlSlider
                label={t('fillLight')}
                value={fillIntensity}
                onChange={setFillIntensity}
                temp="4200K"
                size="3.5m"
              />
              <ControlSlider
                label={t('backLight')}
                value={backIntensity}
                onChange={setBackIntensity}
                temp="7000K"
                size="0.45"
                max={300}
              />
            </section>
          </div>

          <div className="pt-8">
            <button
              onClick={() => {
                setKeyIntensity(150);
                setFillIntensity(80);
                setBackIntensity(180);
                setCableRadius(4.0);
                setShortCableLooseness(1.0);
                setLongCableLooseness(1.0);
                setInterPoleSag(1.5);
                setIsPlacementMode(true);
                setDrawPoints([]);
                setPoles([]);
                setSelectedPoleId(null);
                setHoveredPoleId(null);
              }}
              className="w-full py-4 border border-white/20 text-[11px] uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-all duration-300 cursor-pointer"
            >
              {t('resetStudioDefault')}
            </button>
          </div>
        </aside>

        {/* Main 3D Viewport Simulation */}
        <div className="flex-1 relative bg-[#060606] flex items-center justify-center p-0">
          
          <Canvas shadows={{ type: PCFSoftShadowMap }} camera={{ position: [0, 6, 18], fov: 45 }} className="w-full h-full outline-none">
            <StudioScene 
              keyIntensity={keyIntensity} 
              fillIntensity={fillIntensity} 
              backIntensity={backIntensity} 
              cableRadius={cableRadius}
              shortCableLooseness={shortCableLooseness}
              longCableLooseness={longCableLooseness}
              poles={poles}
              setPoles={setPoles}
              isPlacementMode={isPlacementMode}
              onGridClick={handleGridClick}
              interPoleSag={interPoleSag}
              drawPoints={drawPoints}
              selectedPoleId={selectedPoleId}
              setSelectedPoleId={setSelectedPoleId}
              hoveredPoleId={hoveredPoleId}
              setHoveredPoleId={setHoveredPoleId}
            />
          </Canvas>
          
          {/* Floating Collapsible Poles Sidebar on the Right */}
          <div 
            className={`absolute top-6 right-6 z-10 w-80 max-h-[calc(100vh-140px)] flex flex-col bg-[#0d0d0d]/90 backdrop-blur-md border border-white/10 rounded-lg shadow-2xl transition-all duration-300 overflow-hidden ${
              isRightPanelCollapsed ? 'h-12 w-44' : 'h-[600px] max-h-[calc(100vh-140px)]'
            }`}
          >
            {/* Right Panel Header */}
            <div
              className="h-12 px-4 flex items-center justify-between border-b border-white/10 bg-white/5 cursor-pointer select-none shrink-0"
              onClick={() => setIsRightPanelCollapsed(!isRightPanelCollapsed)}
            >
              <div className="flex items-center gap-2 overflow-hidden">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse shrink-0"></span>
                <span className="text-[10px] uppercase tracking-wider font-semibold text-white/90 truncate">
                  {isRightPanelCollapsed ? `${t('studioSetup')} (${poles.length})` : t('studioSetup')}
                </span>
              </div>
              <button
                type="button"
                className="text-white/60 hover:text-white transition-colors cursor-pointer"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsRightPanelCollapsed(!isRightPanelCollapsed);
                }}
              >
                {isRightPanelCollapsed ? (
                  <ChevronRight size={14} />
                ) : (
                  <ChevronDown size={14} />
                )}
              </button>
            </div>

            {/* Right Panel Content */}
            {!isRightPanelCollapsed && (
              <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar">
                {/* Cable Properties Section */}
                <div
                  className={`border rounded-sm transition-all duration-200 ${
                    isCableExpanded
                      ? 'bg-white/5 border-white/15 p-3'
                      : 'bg-white/[0.02] border-white/5 hover:border-white/10 p-2.5'
                  }`}
                >
                  <div
                    className="flex items-center justify-between cursor-pointer select-none"
                    onClick={() => setIsCableExpanded(!isCableExpanded)}
                  >
                    <div className="flex items-center gap-2 overflow-hidden mr-2">
                      {isCableExpanded ? (
                        <ChevronDown size={12} className="text-white/40 shrink-0" />
                      ) : (
                        <ChevronRight size={12} className="text-white/40 shrink-0" />
                      )}
                      <span className="text-[10px] uppercase tracking-wider font-semibold text-white/90 truncate flex items-center gap-1.5">
                        {t('cableProperties')}
                      </span>
                    </div>
                  </div>

                  {isCableExpanded && (
                    <div className="mt-3 pt-3 border-t border-white/5 space-y-4 animate-fade-in">
                      <ControlSlider
                        label={t('cableThickness')}
                        value={cableRadius * 100}
                        onChange={(val) => setCableRadius(val / 100)}
                        min={100}
                        max={1000}
                        size={`${cableRadius.toFixed(2)}px`}
                      />
                      <ControlSlider
                        label={t('shortCablesSag')}
                        value={shortCableLooseness * 100}
                        onChange={(val) => setShortCableLooseness(val / 100)}
                        min={0}
                        max={300}
                        size={shortCableLooseness === 0 ? t('straightIndicator') : `${shortCableLooseness.toFixed(2)}x`}
                      />
                      <ControlSlider
                        label={t('longCablesSag')}
                        value={longCableLooseness * 100}
                        onChange={(val) => setLongCableLooseness(val / 100)}
                        min={0}
                        max={300}
                        size={longCableLooseness === 0 ? t('straightIndicator') : `${longCableLooseness.toFixed(2)}x`}
                      />
                      <ControlSlider
                        label={t('interPoleWiresSag')}
                        value={interPoleSag * 100}
                        onChange={(val) => setInterPoleSag(val / 100)}
                        min={0}
                        max={400}
                        size={interPoleSag === 0 ? t('straightIndicator') : `${interPoleSag.toFixed(2)}x`}
                      />
                    </div>
                  )}
                </div>

                {/* Header Actions & Poles List */}
                <div className="flex items-center justify-between mb-1 pb-1 border-b border-white/5 pt-1">
                  <span className="text-[9px] uppercase tracking-wider text-white/40">
                    {poles.length}{t('activePoles')}{poles.length !== 1 ? t('pointsSuffix') : ''}
                  </span>
                  {poles.length > 0 && (
                    <button
                      onClick={() => {
                        setPoles([]);
                        setExpandedPoles({});
                      }}
                      className="px-2 py-0.5 bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500 hover:text-white rounded text-[8px] uppercase tracking-wider font-semibold transition-all cursor-pointer"
                    >
                      {t('clearAll')}
                    </button>
                  )}
                </div>

                {/* Poles List */}
                {poles.length === 0 ? (
                  <div className="text-center py-6 px-4 border border-dashed border-white/10 rounded bg-white/5 text-[10px] text-white/40 italic">
                    {(() => { const parts = t('noPolesYet').split('\n'); return <>{parts.map((p, i) => <span key={i}>{p}<br /></span>)}</>; })()}
                  </div>
                ) : (
                  poles.map((pole) => {
                    const isExpanded = expandedPoles[pole.id] ?? false;
                    const isSelected = selectedPoleId === pole.id;
                    return (
                      <div 
                        key={pole.id} 
                        className={`border rounded-sm transition-all duration-200 ${
                          isSelected
                            ? 'bg-blue-500/10 border-blue-500/50 p-3 shadow-[0_0_12px_rgba(59,130,246,0.15)]'
                            : isExpanded 
                              ? 'bg-white/5 border-white/15 p-3' 
                              : 'bg-white/[0.02] border-white/5 hover:border-white/10 p-2.5'
                        }`}
                        onMouseEnter={() => setHoveredPoleId(pole.id)}
                        onMouseLeave={() => setHoveredPoleId(null)}
                      >
                        {/* Pole Card Header */}
                        <div 
                          className="flex items-center justify-between cursor-pointer select-none"
                          onClick={() => {
                            setExpandedPoles(prev => ({
                              ...prev,
                              [pole.id]: !isExpanded
                            }));
                            setSelectedPoleId(pole.id);
                          }}
                        >
                          <div className="flex items-center gap-2 overflow-hidden mr-2">
                            {isExpanded ? (
                              <ChevronDown size={12} className="text-white/40 shrink-0" />
                            ) : (
                              <ChevronRight size={12} className="text-white/40 shrink-0" />
                            )}
                            <span className="text-[10px] uppercase tracking-wider font-semibold text-white/90 truncate">
                              {pole.name}
                            </span>
                            {!isExpanded && (
                              <span className="text-[8px] font-mono text-white/30 truncate">
                                [{pole.x.toFixed(1)}, {pole.z.toFixed(1)}]
                              </span>
                            )}
                          </div>
                          
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setPoles(poles.filter((p) => p.id !== pole.id));
                              const newExpanded = { ...expandedPoles };
                              delete newExpanded[pole.id];
                              setExpandedPoles(newExpanded);
                            }}
                            className="p-1 hover:bg-white/10 rounded text-red-400/60 hover:text-red-400 transition-colors cursor-pointer shrink-0"
                            title={t('removePole')}
                          >
                            <Trash2 size={11} />
                          </button>
                        </div>

                        {/* Collapsible Pole Settings */}
                        {isExpanded && (
                          <div className="mt-3 pt-3 border-t border-white/5 space-y-3 animate-fade-in">
                            {/* Connection Target Dropdown */}
                            <div>
                              <div className="flex justify-between items-center mb-1">
                                <label className="text-[9px] text-white/40 uppercase tracking-wider font-semibold">{t('connectTo')}</label>
                              </div>
                              <select
                                value={pole.connectedPoleId || ''}
                                onChange={(e) => {
                                  const val = e.target.value || undefined;
                                  setPoles(poles.map((p) => p.id === pole.id ? { ...p, connectedPoleId: val } : p));
                                }}
                                className="w-full bg-black/40 border border-white/10 rounded px-2 py-1 text-[10px] text-white/95 focus:outline-none focus:border-blue-500/80 transition-colors cursor-pointer"
                              >
                                <option value="" className="bg-[#0f0f0f] text-white/50">{t('unconnectedOption')}</option>
                                {poles
                                  .filter((other) => other.id !== pole.id)
                                  .map((other) => (
                                    <option key={other.id} value={other.id} className="bg-[#0f0f0f] text-white">
                                      {other.name}
                                    </option>
                                  ))}
                              </select>
                            </div>

                            {/* X Position slider */}
                            <div>
                              <div className="flex justify-between text-[9px] text-white/40 mb-1">
                                <span>{t('xPosition')}</span>
                                <span className="font-mono text-white/80">{pole.x.toFixed(1)}{t('unitMeter')}</span>
                              </div>
                              <div className="relative w-full h-1 bg-white/10 rounded-full">
                                <div
                                  className="absolute h-full bg-blue-500 rounded-full"
                                  style={{ left: `${((pole.x + 20) / 40) * 100}%`, width: '4px' }}
                                ></div>
                                <input
                                  type="range"
                                  min="-20"
                                  max="20"
                                  step="0.5"
                                  value={pole.x}
                                  onChange={(e) => {
                                    const newX = parseFloat(e.target.value);
                                    setPoles(poles.map((p) => p.id === pole.id ? { ...p, x: newX } : p));
                                  }}
                                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer m-0"
                                />
                              </div>
                            </div>

                            {/* Y Position (Elevation) slider */}
                            <div>
                              <div className="flex justify-between text-[9px] text-white/40 mb-1">
                                <span>{t('yElevation')}</span>
                                <span className="font-mono text-white/80">{pole.y.toFixed(1)}{t('unitMeter')}</span>
                              </div>
                              <div className="relative w-full h-1 bg-white/10 rounded-full">
                                <div
                                  className="absolute h-full bg-blue-400 rounded-full"
                                  style={{ left: `${((pole.y + 10) / 20) * 100}%`, width: '4px' }}
                                ></div>
                                <input
                                  type="range"
                                  min="-10"
                                  max="10"
                                  step="0.5"
                                  value={pole.y}
                                  onChange={(e) => {
                                    const newY = parseFloat(e.target.value);
                                    setPoles(poles.map((p) => p.id === pole.id ? { ...p, y: newY } : p));
                                  }}
                                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer m-0"
                                />
                              </div>
                            </div>

                            {/* Z Position slider */}
                            <div>
                              <div className="flex justify-between text-[9px] text-white/40 mb-1">
                                <span>{t('zPosition')}</span>
                                <span className="font-mono text-white/80">{pole.z.toFixed(1)}{t('unitMeter')}</span>
                              </div>
                              <div className="relative w-full h-1 bg-white/10 rounded-full">
                                <div
                                  className="absolute h-full bg-emerald-500 rounded-full"
                                  style={{ left: `${((pole.z + 10) / 20) * 100}%`, width: '4px' }}
                                ></div>
                                <input
                                  type="range"
                                  min="-10"
                                  max="10"
                                  step="0.5"
                                  value={pole.z}
                                  onChange={(e) => {
                                    const newZ = parseFloat(e.target.value);
                                    setPoles(poles.map((p) => p.id === pole.id ? { ...p, z: newZ } : p));
                                  }}
                                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer m-0"
                                />
                              </div>
                            </div>

                            {/* Y Rotation slider */}
                            <div>
                              <div className="flex justify-between text-[9px] text-white/40 mb-1">
                                <span>{t('yRotation')}</span>
                                <span className="font-mono text-white/80">{(pole.rotationY || 0).toFixed(0)}{t('unitDegree')}</span>
                              </div>
                              <div className="relative w-full h-1 bg-white/10 rounded-full">
                                <div 
                                  className="absolute h-full bg-violet-400 rounded-full" 
                                  style={{ left: `${((pole.rotationY || 0) / 360) * 100}%`, width: '4px' }}
                                ></div>
                                <input 
                                  type="range" 
                                  min="0" 
                                  max="360" 
                                  step="1"
                                  value={pole.rotationY || 0}
                                  onChange={(e) => {
                                    const newRot = parseFloat(e.target.value);
                                    setPoles(poles.map((p) => p.id === pole.id ? { ...p, rotationY: newRot } : p));
                                  }}
                                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer m-0"
                                />
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            )}
          </div>


          
          <div className="absolute bottom-6 right-6 pointer-events-none">
            <div className="flex items-center gap-4 bg-black/40 backdrop-blur-md p-4 border border-white/5 rounded-lg">
              <div className="flex flex-col">
                <span className="text-[9px] text-white/30 uppercase tracking-tighter">{t('cameraFocalLength')}</span>
                <span className="text-xs font-mono">35.00mm</span>
              </div>
              <div className="w-[1px] h-6 bg-white/10"></div>
              <div className="flex flex-col">
                <span className="text-[9px] text-white/30 uppercase tracking-tighter">{t('isoSpeed')}</span>
                <span className="text-xs font-mono">800</span>
              </div>
            </div>
          </div>

          {/* Bottom-Center Mode Switcher */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex bg-black/85 backdrop-blur-md border border-white/10 rounded-full p-1 shadow-2xl">
            <button
              type="button"
              onClick={() => {
                setIsPlacementMode(true);
                setSelectedPoleId(null);
                setHoveredPoleId(null);
              }}
              className={`px-5 py-2 rounded-full text-[10px] uppercase font-bold tracking-wider transition-all duration-150 cursor-pointer ${
                isPlacementMode
                  ? 'bg-blue-600 text-white shadow-[0_0_12px_rgba(37,99,235,0.4)]'
                  : 'text-white/40 hover:text-white border border-transparent'
              }`}
            >
              {t('pathDrawingMode')}
            </button>
            <button
              type="button"
              onClick={() => {
                setIsPlacementMode(false);
                setDrawPoints([]);
                setSelectedPoleId(null);
                setHoveredPoleId(null);
              }}
              className={`px-5 py-2 rounded-full text-[10px] uppercase font-bold tracking-wider transition-all duration-150 cursor-pointer ${
                !isPlacementMode
                  ? 'bg-blue-600 text-white shadow-[0_0_12px_rgba(37,99,235,0.4)]'
                  : 'text-white/40 hover:text-white border border-transparent'
              }`}
            >
              {t('selectionMode')}
            </button>
          </div>

          {/* Center Focus Reticle */}
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-10">
            <div className="w-12 h-12 border border-white"></div>
            <div className="absolute w-[1px] h-full bg-white/30"></div>
            <div className="absolute w-full h-[1px] bg-white/30"></div>
          </div>
        </div>
      </main>

      {/* Bottom Status Bar */}
      <footer className="h-10 bg-[#0d0d0d] border-t border-white/10 flex items-center justify-between px-8 text-[10px] text-white/40 tracking-wide shrink-0">
        <div className="flex gap-6">
          <span>{t('sceneLabel')}: {t('sceneMultiPoleStudio')}</span>
          <span>{t('polesLabel')}: {String(poles.length).padStart(3, '0')}</span>
          <span>{t('lightsLabel')}: {t('lightsCount')}</span>
        </div>
        <div className="flex gap-4">
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
            {t('renderEngine')}: {t('renderEngineCyclesOptix')}
          </span>
        </div>
      </footer>
    </div>
  );
}
