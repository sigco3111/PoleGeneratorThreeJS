import React, { useRef, useEffect } from 'react';
import { TransformControls } from '@react-three/drei';
import { PoleData } from '../../types';

export interface SelectedPoleControlsProps {
  pole: PoleData;
  onPoleTranslate: (id: string, x: number, y: number, z: number) => void;
  onPoleRotate: (id: string, rotationY: number) => void;
  setOrbitEnabled: (enabled: boolean) => void;
  targetRef: React.RefObject<any>;
}

export function SelectedPoleControls({
  pole,
  onPoleTranslate,
  onPoleRotate,
  setOrbitEnabled,
  targetRef
}: SelectedPoleControlsProps) {
  const translateRef = useRef<any>(null);
  const rotateRef = useRef<any>(null);

  useEffect(() => {
    const translateControls = translateRef.current;
    const rotateControls = rotateRef.current;
    const handleDragging = (e: any) => {
      setOrbitEnabled(!e.value);
    };

    if (translateControls) {
      translateControls.addEventListener('dragging-changed', handleDragging);
    }
    if (rotateControls) {
      rotateControls.addEventListener('dragging-changed', handleDragging);
    }
    return () => {
      if (translateControls) {
        translateControls.removeEventListener('dragging-changed', handleDragging);
      }
      if (rotateControls) {
        rotateControls.removeEventListener('dragging-changed', handleDragging);
      }
    };
  }, [setOrbitEnabled]);

  return (
    <>
      <TransformControls
        ref={translateRef}
        object={targetRef}
        mode="translate"
        space="world"
        onObjectChange={(e: any) => {
          if (targetRef.current) {
            const { x, y, z } = targetRef.current.position;
            onPoleTranslate(pole.id, x, y, z);
          }
        }}
      />
      <TransformControls
        ref={rotateRef}
        object={targetRef}
        mode="rotate"
        space="world"
        showX={false}
        showZ={false}
        onObjectChange={(e: any) => {
          if (targetRef.current) {
            const rotationY = targetRef.current.rotation.y;
            onPoleRotate(pole.id, rotationY);
          }
        }}
      />
    </>
  );
}
