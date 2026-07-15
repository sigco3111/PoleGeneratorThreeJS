import React, { useState, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Vector3 } from 'three';
import { CableWire } from './CableWire';
import { getBezierPoints } from '../../utils/math';
import { PoleSockets } from '../../types';

export interface SingleWireProps {
  fromId: string;
  toId: string;
  socketType: 'single' | 'single_001';
  socketMapRef: React.RefObject<Map<string, PoleSockets>>;
  cableRadius: number;
  interPoleSag: number;
}

export function SingleWire({ fromId, toId, socketType, socketMapRef, cableRadius, interPoleSag }: SingleWireProps) {
  const [points, setPoints] = useState<Vector3[]>([]);
  const pointsLen = useRef(0);
  const lastP0 = useRef<Vector3>(new Vector3());
  const lastP2 = useRef<Vector3>(new Vector3());
  const lastSag = useRef<number>(-1);

  useFrame(() => {
    const map = socketMapRef.current;
    if (!map) return;
    const fromSockets = map.get(fromId) as any;
    const toSockets = map.get(toId) as any;
    
    if (!fromSockets || !toSockets) {
      if (pointsLen.current > 0) {
        pointsLen.current = 0;
        setPoints([]);
      }
      return;
    }
    
    const fromObj = socketType === 'single' ? fromSockets.socket : fromSockets.socket_001;
    const toObj = socketType === 'single' ? toSockets.socket : toSockets.socket_001;
    
    if (!fromObj || !toObj) {
      if (pointsLen.current > 0) {
        pointsLen.current = 0;
        setPoints([]);
      }
      return;
    }

    fromObj.updateMatrixWorld(true);
    toObj.updateMatrixWorld(true);

    const p0 = new Vector3().setFromMatrixPosition(fromObj.matrixWorld);
    const p2 = new Vector3().setFromMatrixPosition(toObj.matrixWorld);

    if (p0.distanceToSquared(p2) < 0.05) {
      if (pointsLen.current > 0) {
        pointsLen.current = 0;
        setPoints([]);
      }
      return;
    }

    const distance = p0.distanceTo(p2);
    const computedSag = Math.max(0.1, distance * 0.15 * interPoleSag);

    const hasChanged = 
      pointsLen.current === 0 ||
      p0.distanceToSquared(lastP0.current) > 0.0001 ||
      p2.distanceToSquared(lastP2.current) > 0.0001 ||
      Math.abs(computedSag - lastSag.current) > 0.001;

    if (hasChanged) {
      lastP0.current.copy(p0);
      lastP2.current.copy(p2);
      lastSag.current = computedSag;
      const bezierPoints = getBezierPoints(p0, p2, computedSag, 40);
      pointsLen.current = bezierPoints.length;
      setPoints(bezierPoints);
    }
  });

  if (points.length === 0) return null;

  return (
    <CableWire 
      points={points} 
      radius={cableRadius * 1.5} 
    />
  );
}
