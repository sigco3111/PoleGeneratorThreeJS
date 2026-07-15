import React, { useRef, useMemo, Suspense } from 'react';
import { GLBModel } from './GLBModel';
import { SelectedPoleControls } from './SelectedPoleControls';
import { ErrorBoundary } from '../ErrorBoundary';
import { PoleData } from '../../types';

export function PoleItem({
  pole,
  isSelected,
  isHovered,
  isPlacementMode,
  setHoveredPoleId,
  setSelectedPoleId,
  onPoleTranslate,
  onPoleRotate,
  setOrbitEnabled,
  cableRadius,
  shortCableLooseness,
  longCableLooseness,
  registerSockets,
  unregisterSockets
}: any) {
  const poleRef = useRef<any>(null);

  const handlePointerOver = (e: any) => {
    if (!isPlacementMode) {
      e.stopPropagation();
      setHoveredPoleId(pole.id);
    }
  };

  const handlePointerOut = (e: any) => {
    if (!isPlacementMode) {
      e.stopPropagation();
      setHoveredPoleId(null);
    }
  };

  const handleClick = (e: any) => {
    if (!isPlacementMode) {
      e.stopPropagation();
      setSelectedPoleId(pole.id);
    }
  };

  const glbModelContent = useMemo(() => (
    <ErrorBoundary fallback={null}>
      <Suspense fallback={null}>
        <GLBModel 
          cableRadius={cableRadius} 
          shortCableLooseness={shortCableLooseness} 
          longCableLooseness={longCableLooseness} 
          poleId={pole.id}
          highlighted={isSelected || isHovered}
          registerSockets={registerSockets}
          unregisterSockets={unregisterSockets}
        />
      </Suspense>
    </ErrorBoundary>
  ), [cableRadius, shortCableLooseness, longCableLooseness, pole.id, isSelected, isHovered, registerSockets, unregisterSockets]);

  return (
    <>
      <group
        ref={poleRef}
        position={[pole.x, pole.y || 0, pole.z]}
        rotation={[0, (pole.rotationY || 0) * Math.PI / 180, 0]}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
        onClick={handleClick}
      >
        {glbModelContent}
        
        {/* Base Ring Highlight for Selected or Hovered state */}
        {(isSelected || isHovered) && (
          <group>
            {/* Soft vertical glow cylinder */}
            <mesh position={[0, 6, 0]}>
              <cylinderGeometry args={[0.5, 0.5, 12, 16]} />
              <meshBasicMaterial 
                color={isSelected ? "#3b82f6" : "#60a5fa"} 
                transparent 
                opacity={isSelected ? 0.15 : 0.08} 
                depthWrite={false} 
              />
            </mesh>
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.05, 0]}>
              <ringGeometry args={[1.5, 1.7, 32]} />
              <meshBasicMaterial 
                color={isSelected ? "#3b82f6" : "#60a5fa"} 
                transparent 
                opacity={isSelected ? 0.8 : 0.4} 
                depthWrite={false} 
              />
            </mesh>
          </group>
        )}
      </group>

      {isSelected && !isPlacementMode && (
        <SelectedPoleControls
          pole={pole}
          onPoleTranslate={onPoleTranslate}
          onPoleRotate={onPoleRotate}
          setOrbitEnabled={setOrbitEnabled}
          targetRef={poleRef}
        />
      )}
    </>
  );
}
