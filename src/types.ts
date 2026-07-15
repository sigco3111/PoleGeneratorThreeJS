import * as THREE from 'three';

export interface PoleData {
  id: string;
  name: string;
  x: number;
  y: number;
  z: number;
  rotationY?: number;
  connectedPoleId?: string;
}

export interface PoleSockets {
  [socketName: string]: THREE.Object3D | undefined;
}
