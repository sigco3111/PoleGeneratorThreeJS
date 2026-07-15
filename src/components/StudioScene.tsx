import React, { useState, useRef, useCallback } from 'react';
import { useThree } from '@react-three/fiber';
import { OrbitControls, Line } from '@react-three/drei';
import { Object3D, Vector3 } from 'three';
import { PoleItem } from './pole/PoleItem';
import { InterPoleWires } from './wires/InterPoleWires';
import { PoleData, PoleSockets } from '../types';
import { SpawnBoundary } from './SpawnBoundary';

export interface StudioSceneProps {
  keyIntensity: number;
  fillIntensity: number;
  backIntensity: number;
  cableRadius: number;
  shortCableLooseness: number;
  longCableLooseness: number;
  poles: PoleData[];
  setPoles: React.Dispatch<React.SetStateAction<PoleData[]>>;
  isPlacementMode: boolean;
  onGridClick?: (point: Vector3) => void;
  interPoleSag: number;
  drawPoints: Vector3[];
  selectedPoleId: string | null;
  setSelectedPoleId: (id: string | null) => void;
  hoveredPoleId: string | null;
  setHoveredPoleId: (id: string | null) => void;
}

export function StudioScene({ 
  keyIntensity, 
  fillIntensity, 
  backIntensity, 
  cableRadius, 
  shortCableLooseness, 
  longCableLooseness, 
  poles,
  setPoles,
  isPlacementMode,
  onGridClick,
  interPoleSag,
  drawPoints,
  selectedPoleId,
  setSelectedPoleId,
  hoveredPoleId,
  setHoveredPoleId
}: StudioSceneProps) {
  const socketMapRef = useRef<Map<string, PoleSockets>>(new Map());
  const pointerDownRef = useRef<{ x: number; y: number } | null>(null);
  const [orbitEnabled, setOrbitEnabled] = useState(true);

  const onPoleTranslate = useCallback((id: string, x: number, y: number, z: number) => {
    setPoles((prevPoles) =>
      prevPoles.map((p) =>
        p.id === id
          ? {
              ...p,
              x: parseFloat(x.toFixed(2)),
              y: parseFloat(y.toFixed(2)),
              z: parseFloat(z.toFixed(2)),
            }
          : p
      )
    );
  }, [setPoles]);

  const onPoleRotate = useCallback((id: string, rotationY: number) => {
    setPoles((prevPoles) =>
      prevPoles.map((p) =>
        p.id === id
          ? {
              ...p,
              rotationY: parseFloat((rotationY * 180 / Math.PI).toFixed(2)),
            }
          : p
      )
    );
  }, [setPoles]);

  const registerSockets = useCallback((
    id: string, 
    socket: Object3D, 
    socket_001: Object3D,
    rightSocket?: Object3D,
    rightSocket_001?: Object3D,
    leftSocket?: Object3D,
    leftSocket_001?: Object3D,
    topSocket?: Object3D,
    topSocket_001?: Object3D
  ) => {
    socketMapRef.current.set(id, { 
      socket, 
      socket_001, 
      rightSocket, 
      rightSocket_001, 
      leftSocket, 
      leftSocket_001,
      topSocket,
      topSocket_001
    });
  }, []);

  const unregisterSockets = useCallback((id: string) => {
    socketMapRef.current.delete(id);
  }, []);

  // Center point of the 12-meter pole
  const focalHeight = 6.0;
  const targetObj = useRef<Object3D>(new Object3D());
  targetObj.current.position.set(0, focalHeight, 0);

  const [hoveredPos, setHoveredPos] = useState<Vector3 | null>(null);

  // Bright, high-angle light configurations scaled for the wider 60x60 grid
  const keyPos = new Vector3(35, 45, 28);
  const fillPos = new Vector3(-40, 35, 20);
  const backPos = new Vector3(0, 50, -40);

  return (
    <>
      <color attach="background" args={['#121214']} />
      
      <primitive object={targetObj.current} />

      {/* Key Light: Bright, main illumination covering the entire grid with soft shadows */}
      <spotLight 
        position={keyPos} 
        intensity={(keyIntensity / 100) * 140 * Math.PI} 
        angle={1.1} 
        penumbra={0.7} 
        castShadow 
        color="#fff1e0"
        target={targetObj.current}
        distance={200}
        decay={1.0}
        shadow-bias={-0.0003}
        shadow-mapSize={[2048, 2048]}
        shadow-radius={6}
      />

      {/* Fill Light: Soft, cool, fills shadow areas across the grid */}
      <spotLight 
        position={fillPos} 
        intensity={(fillIntensity / 100) * 80 * Math.PI} 
        angle={1.3} 
        penumbra={0.9} 
        color="#e0f0ff"
        target={targetObj.current}
        distance={200}
        decay={1.0}
      />

      {/* Back/Rim Light: Intense backlighting to separate models from backdrop */}
      <spotLight 
        position={backPos} 
        intensity={(backIntensity / 100) * 180 * Math.PI} 
        angle={1.1} 
        penumbra={0.7} 
        castShadow
        color="#ffffff"
        target={targetObj.current}
        distance={200}
        decay={1.0}
        shadow-bias={-0.0003}
        shadow-mapSize={[2048, 2048]}
        shadow-radius={4}
      />

      {/* Ambient Light: Generous environment base light to avoid dark spots */}
      <ambientLight intensity={0.25 * Math.PI} />

      {/* Vertical gradient boundary spawn area */}
      <SpawnBoundary />

      {/* Invisible Interactive Ground Plane for capture of mouse placement raycasts */}
      <mesh 
        rotation={[-Math.PI / 2, 0, 0]} 
        position={[0, 0.015, 0]} 
        onPointerMove={(e) => {
          if (isPlacementMode) {
            e.stopPropagation();
            setHoveredPos(e.point);
          }
        }}
        onPointerOut={() => {
          setHoveredPos(null);
        }}
        onPointerDown={(e) => {
          pointerDownRef.current = { x: e.clientX, y: e.clientY };
        }}
        onPointerUp={(e) => {
          if (pointerDownRef.current) {
            const dx = e.clientX - pointerDownRef.current.x;
            const dy = e.clientY - pointerDownRef.current.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            // Count as a click if the mouse didn't drag/move the viewport
            if (distance < 6) {
              e.stopPropagation();
              if (isPlacementMode) {
                onGridClick?.(e.point);
              } else {
                setSelectedPoleId(null);
              }
            }
          }
          pointerDownRef.current = null;
        }}
      >
        <planeGeometry args={[120, 120]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>

      {/* Path Draw tool visual representation when in drawing mode */}
      {isPlacementMode && (
        <group>
          {/* Render all currently placed temporary draw dots */}
          {drawPoints.map((pt, idx) => (
            <group key={`draw-pt-${idx}`} position={[pt.x, 0, pt.z]}>
              <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.04, 0]}>
                <ringGeometry args={[0.3, 0.45, 24]} />
                <meshBasicMaterial color="#3b82f6" transparent opacity={0.9} />
              </mesh>
              <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.04, 0]}>
                <circleGeometry args={[0.15, 16]} />
                <meshBasicMaterial color="#ffffff" />
              </mesh>
              {/* Vertical blueprint line of the pole */}
              <mesh position={[0, 6, 0]}>
                <cylinderGeometry args={[0.04, 0.1, 12, 8]} />
                <meshBasicMaterial color="#3b82f6" wireframe transparent opacity={0.2} />
              </mesh>
            </group>
          ))}

          {/* Render a line connecting all temporary draw dots */}
          {drawPoints.length >= 2 && (
            <Line 
              points={drawPoints}
              color="#3b82f6"
              lineWidth={2.0}
            />
          )}

          {/* Render the rubber-band line from the last dot to current mouse position */}
          {drawPoints.length > 0 && hoveredPos && (
            <Line 
              points={[drawPoints[drawPoints.length - 1], hoveredPos]}
              color="#3b82f6"
              lineWidth={1.5}
              dashed
              dashSize={0.4}
              gapSize={0.2}
            />
          )}

          {/* Render current hovered position preview dot */}
          {hoveredPos && (
            <group position={[hoveredPos.x, 0, hoveredPos.z]}>
              <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.04, 0]}>
                <ringGeometry args={[0.3, 0.45, 24]} />
                <meshBasicMaterial color="#60a5fa" transparent opacity={0.7} />
              </mesh>
              <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.04, 0]}>
                <circleGeometry args={[0.15, 16]} />
                <meshBasicMaterial color="#60a5fa" transparent opacity={0.5} />
              </mesh>
            </group>
          )}
        </group>
      )}

      {/* Dynamic Pole Models with individual position offsets */}
      <group>
        {poles.map((pole) => (
          <PoleItem
            key={pole.id}
            pole={pole}
            isSelected={selectedPoleId === pole.id}
            isHovered={hoveredPoleId === pole.id}
            isPlacementMode={isPlacementMode}
            setHoveredPoleId={setHoveredPoleId}
            setSelectedPoleId={setSelectedPoleId}
            onPoleTranslate={onPoleTranslate}
            onPoleRotate={onPoleRotate}
            setOrbitEnabled={setOrbitEnabled}
            cableRadius={cableRadius}
            shortCableLooseness={shortCableLooseness}
            longCableLooseness={longCableLooseness}
            registerSockets={registerSockets}
            unregisterSockets={unregisterSockets}
          />
        ))}
      </group>

      {/* Render connections between different poles */}
      <InterPoleWires 
        poles={poles} 
        socketMapRef={socketMapRef} 
        cableRadius={cableRadius} 
        interPoleSag={interPoleSag} 
      />

      {/* Infinite Ground Plane to catch shadows and blend seamlessly with dark background */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
        <planeGeometry args={[2000, 2000]} />
        <meshStandardMaterial color="#121214" roughness={0.8} metalness={0.15} />
      </mesh>

      <OrbitControls 
        makeDefault 
        enabled={orbitEnabled}
        minPolarAngle={0} 
        maxPolarAngle={Math.PI / 2 + 0.05} 
        minDistance={4}
        maxDistance={125}
        target={[0, focalHeight, 0]}
      />
    </>
  );
}
