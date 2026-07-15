import React, { useMemo, useState, useEffect } from 'react';
import { useGLTF } from '@react-three/drei';
import { Vector3, Object3D } from 'three';
import { CableWire } from '../wires/CableWire';
import { findObjectByName, getBezierPoints } from '../../utils/math';

export interface GLBModelProps {
  cableRadius: number;
  shortCableLooseness: number;
  longCableLooseness: number;
  poleId?: string;
  highlighted?: boolean;
  registerSockets?: (
    id: string, 
    socket: Object3D, 
    socket_001: Object3D,
    rightSocket?: Object3D,
    rightSocket_001?: Object3D,
    leftSocket?: Object3D,
    leftSocket_001?: Object3D,
    topSocket?: Object3D,
    topSocket_001?: Object3D
  ) => void;
  unregisterSockets?: (id: string) => void;
}

interface CablePointsState {
  short1: Vector3[] | null;
  short2: Vector3[] | null;
  short3: Vector3[] | null;
  long1: Vector3[] | null;
  long2: Vector3[] | null;
  long3: Vector3[] | null;
  long4: Vector3[] | null;
}

export function GLBModel({ 
  cableRadius, 
  shortCableLooseness, 
  longCableLooseness,
  poleId,
  highlighted = false,
  registerSockets,
  unregisterSockets
}: GLBModelProps) {
  const { scene } = useGLTF('/dynamic%20pole.glb') as any;
  
  // Clone the scene so each pole instance maintains independent hierarchy and matrix transformations
  const clonedScene = useMemo(() => {
    if (!scene) return null;
    const clone = scene.clone();
    clone.rotation.y = Math.PI;
    return clone;
  }, [scene]);

  const [cablePoints, setCablePoints] = useState<CablePointsState | null>(null);

  useEffect(() => {
    if (!clonedScene) return;

    // Force updating of world matrices for all children
    clonedScene.updateMatrixWorld(true);

    // Group A (Short connections)
    const s1 = findObjectByName(clonedScene, 'Doubleconnection.rightsocket');
    const s1_001 = findObjectByName(clonedScene, 'Doubleconnection.rightsocket.001');
    const s2 = findObjectByName(clonedScene, 'Doubleconnection.leftsocket');
    const s2_001 = findObjectByName(clonedScene, 'Doubleconnection.leftsocket.001');
    const s3 = findObjectByName(clonedScene, 'Topmetal.socket');
    const s3_001 = findObjectByName(clonedScene, 'Topmetal.socket.001');

    // Group B (Long connections)
    const s4 = findObjectByName(clonedScene, 'StorageUnitsSocket');
    const s4_001 = findObjectByName(clonedScene, 'Singleconnectionsocket.001');
    const s5 = findObjectByName(clonedScene, 'BottomSocket.003');
    const s5_001 = findObjectByName(clonedScene, 'Singleconnectionsocket');
    const s6 = findObjectByName(clonedScene, 'BottomSocket.002');
    const s6_001 = findObjectByName(clonedScene, 'Doubleconnection.leftsocket.001');
    const s7 = findObjectByName(clonedScene, 'StorageUnitsSocket.001');
    const s7_001 = findObjectByName(clonedScene, 'Doubleconnection.rightsocket.001');

    const getPoints = (socketA: any, socketB: any, sag: number) => {
      if (!socketA || !socketB) return null;
      socketA.updateMatrixWorld(true);
      socketB.updateMatrixWorld(true);
      const p0 = new Vector3().setFromMatrixPosition(socketA.matrixWorld);
      const p2 = new Vector3().setFromMatrixPosition(socketB.matrixWorld);
      
      // Convert to scene local space so cables float perfectly in sync with the model
      clonedScene.worldToLocal(p0);
      clonedScene.worldToLocal(p2);
      return getBezierPoints(p0, p2, sag, 30);
    };

    const short1 = getPoints(s1, s1_001, 0.35 * shortCableLooseness);
    const short2 = getPoints(s2, s2_001, 0.35 * shortCableLooseness);
    const short3 = getPoints(s3, s3_001, 0.50 * shortCableLooseness);

    const long1 = getPoints(s4, s4_001, 0.80 * longCableLooseness);
    const long2 = getPoints(s5, s5_001, 0.80 * longCableLooseness);
    const long3 = getPoints(s6, s6_001, 0.80 * longCableLooseness);
    const long4 = getPoints(s7, s7_001, 0.80 * longCableLooseness);

    setCablePoints({
      short1,
      short2,
      short3,
      long1,
      long2,
      long3,
      long4,
    });
  }, [clonedScene, shortCableLooseness, longCableLooseness]);

  useEffect(() => {
    if (!clonedScene || !registerSockets || !poleId) return;

    const socket_001 = findObjectByName(clonedScene, 'Singleconnectionsocket.001');
    const socket = findObjectByName(clonedScene, 'Singleconnectionsocket');
    
    const rightSocket = findObjectByName(clonedScene, 'Doubleconnection.rightsocket');
    const rightSocket_001 = findObjectByName(clonedScene, 'Doubleconnection.rightsocket.001');
    const leftSocket = findObjectByName(clonedScene, 'Doubleconnection.leftsocket');
    const leftSocket_001 = findObjectByName(clonedScene, 'Doubleconnection.leftsocket.001');
    const topSocket = findObjectByName(clonedScene, 'Topmetal.socket');
    const topSocket_001 = findObjectByName(clonedScene, 'Topmetal.socket.001');

    if (socket && socket_001) {
      registerSockets(
        poleId, 
        socket, 
        socket_001, 
        rightSocket || undefined, 
        rightSocket_001 || undefined,
        leftSocket || undefined,
        leftSocket_001 || undefined,
        topSocket || undefined,
        topSocket_001 || undefined
      );
    }

    return () => {
      if (unregisterSockets && poleId) {
        unregisterSockets(poleId);
      }
    };
  }, [clonedScene, poleId, registerSockets, unregisterSockets]);

  if (!clonedScene) return null;

  clonedScene.traverse((child: any) => {
    // Hide mesh nodes representing sockets as requested so they remain invisible
    if (child.name && child.name.toLowerCase().includes('socket')) {
      child.visible = false;
    }
    if (child.isMesh) {
      child.castShadow = true;
      child.receiveShadow = true;
    }
  });

  return (
    <group>
      <primitive object={clonedScene} scale={1.0} position={[0, 0, 0]} />
      
      {cablePoints && (
        <group>
          {/* Short connections */}
          {cablePoints.short1 && <CableWire points={cablePoints.short1} radius={cableRadius} />}
          {cablePoints.short2 && <CableWire points={cablePoints.short2} radius={cableRadius} />}
          {cablePoints.short3 && <CableWire points={cablePoints.short3} radius={cableRadius * 1.125} />}

          {/* Long connections (same global radius of cables) */}
          {cablePoints.long1 && <CableWire points={cablePoints.long1} radius={cableRadius} />}
          {cablePoints.long2 && <CableWire points={cablePoints.long2} radius={cableRadius} />}
          {cablePoints.long3 && <CableWire points={cablePoints.long3} radius={cableRadius} />}
          {cablePoints.long4 && <CableWire points={cablePoints.long4} radius={cableRadius} />}
        </group>
      )}
    </group>
  );
}
