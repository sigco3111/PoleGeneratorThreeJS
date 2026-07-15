import React, { useState, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Vector3 } from 'three';
import { CableWire } from './CableWire';
import { getBezierPoints } from '../../utils/math';
import { PoleSockets } from '../../types';

export interface ClosestDoubleWireProps {
  fromId: string;
  toId: string;
  socketMapRef: React.RefObject<Map<string, PoleSockets>>;
  cableRadius: number;
  interPoleSag: number;
  side: 'left' | 'right' | 'top';
}

export function ClosestDoubleWire({ fromId, toId, socketMapRef, cableRadius, interPoleSag, side }: ClosestDoubleWireProps) {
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

    const sA = side === 'right' 
      ? fromSockets.rightSocket 
      : (side === 'left' ? fromSockets.leftSocket : fromSockets.topSocket);
    const sA_001 = side === 'right' 
      ? fromSockets.rightSocket_001 
      : (side === 'left' ? fromSockets.leftSocket_001 : fromSockets.topSocket_001);

    const sB = side === 'right' 
      ? toSockets.rightSocket 
      : (side === 'left' ? toSockets.leftSocket : toSockets.topSocket);
    const sB_001 = side === 'right' 
      ? toSockets.rightSocket_001 
      : (side === 'left' ? toSockets.leftSocket_001 : toSockets.topSocket_001);

    if (!sA || !sA_001 || !sB || !sB_001) {
      if (pointsLen.current > 0) {
        pointsLen.current = 0;
        setPoints([]);
      }
      return;
    }

    sA.updateMatrixWorld(true);
    sA_001.updateMatrixWorld(true);
    sB.updateMatrixWorld(true);
    sB_001.updateMatrixWorld(true);

    const posA = new Vector3().setFromMatrixPosition(sA.matrixWorld);
    const posA_001 = new Vector3().setFromMatrixPosition(sA_001.matrixWorld);
    const posB = new Vector3().setFromMatrixPosition(sB.matrixWorld);
    const posB_001 = new Vector3().setFromMatrixPosition(sB_001.matrixWorld);

    // Calculate the distances between all four combinations of sockets
    const pairs = [
      { from: posA, to: posB },
      { from: posA, to: posB_001 },
      { from: posA_001, to: posB },
      { from: posA_001, to: posB_001 }
    ];

    let minDistanceSq = Infinity;
    let bestPair = pairs[0];

    for (const pair of pairs) {
      const distSq = pair.from.distanceToSquared(pair.to);
      if (distSq < minDistanceSq) {
        minDistanceSq = distSq;
        bestPair = pair;
      }
    }

    const p0 = bestPair.from;
    const p2 = bestPair.to;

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
