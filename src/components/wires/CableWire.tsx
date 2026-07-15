import React, { useMemo } from 'react';
import { Vector3, CatmullRomCurve3 } from 'three';

export interface CableWireProps {
  points: Vector3[];
  radius: number;
}

export function CableWire({ points, radius }: CableWireProps) {
  const curve = useMemo(() => {
    if (points.length < 2) return null;
    return new CatmullRomCurve3(points);
  }, [points]);

  if (!curve) return null;

  // Convert visual scale radius to world space meters (approx 0.0035 factor)
  const worldRadius = radius * 0.0035;

  return (
    <mesh castShadow receiveShadow>
      <tubeGeometry args={[curve, 40, worldRadius, 6, false]} />
      <meshStandardMaterial color="#000000" roughness={0.3} metalness={0.15} />
    </mesh>
  );
}
