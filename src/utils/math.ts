import { Object3D, Vector3 } from 'three';

// Robust finder for GLB nodes
export function findObjectByName(root: Object3D, name: string): Object3D | null {
  let found: Object3D | null = null;
  
  // Exact match search first
  root.traverse((child) => {
    if (child.name === name) {
      found = child;
    }
  });

  if (found) return found;

  // Stripped match search fallback
  const target = name.toLowerCase().replace(/[^a-z0-9]/g, '');
  root.traverse((child) => {
    if (child.name) {
      const childName = child.name.toLowerCase().replace(/[^a-z0-9]/g, '');
      if (childName === target) {
        found = child;
      }
    }
  });
  return found;
}

// Generate points for a smooth hanging curve (Quadratic Bezier)
export function getBezierPoints(p0: Vector3, p2: Vector3, sag: number, segments = 30): Vector3[] {
  const points: Vector3[] = [];
  const p1 = new Vector3().addVectors(p0, p2).multiplyScalar(0.5);
  p1.y -= sag; // Simulate gravity sag

  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const mt = 1 - t;
    const x = mt * mt * p0.x + 2 * mt * t * p1.x + t * t * p2.x;
    const y = mt * mt * p0.y + 2 * mt * t * p1.y + t * t * p2.y;
    const z = mt * mt * p0.z + 2 * mt * t * p1.z + t * t * p2.z;
    points.push(new Vector3(x, y, z));
  }
  return points;
}
