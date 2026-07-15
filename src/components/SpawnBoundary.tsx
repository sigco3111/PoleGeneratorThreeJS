import React from 'react';
import * as THREE from 'three';

export function SpawnBoundary() {
  const radius = 60 * Math.SQRT2;
  const innerRadius = 59.5 * Math.SQRT2;

  return (
    <group>
      {/* Vertical fading rectangular boundary */}
      <mesh position={[0, 5, 0]} rotation={[0, Math.PI / 4, 0]}>
        <cylinderGeometry args={[radius, radius, 10, 4, 1, true]} />
        <shaderMaterial
          transparent
          depthWrite={false}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
          uniforms={{
            color: { value: new THREE.Color('#3b82f6') },
          }}
          vertexShader={`
            varying vec2 vUv;
            void main() {
              vUv = uv;
              gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
          `}
          fragmentShader={`
            uniform vec3 color;
            varying vec2 vUv;
            void main() {
              // vUv.y goes from 0 at bottom to 1 at top for cylinder
              float alpha = 1.0 - vUv.y;
              // Make it fade out nicely towards the top
              alpha = pow(alpha, 1.5) * 0.6;
              gl_FragColor = vec4(color, alpha);
            }
          `}
        />
      </mesh>
      
      {/* Outer rim glow */}
      <mesh rotation={[-Math.PI / 2, 0, Math.PI / 4]} position={[0, 0.02, 0]}>
        <ringGeometry args={[innerRadius, radius, 4]} />
        <meshBasicMaterial color="#60a5fa" transparent opacity={0.6} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
    </group>
  );
}
