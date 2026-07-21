import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface NeuralNetworkBackgroundProps {
  nodeCount?: number;
}

export const NeuralNetworkBackground: React.FC<NeuralNetworkBackgroundProps> = ({
  nodeCount = 120,
}) => {
  const pointsRef = useRef<THREE.Points>(null);
  const linesRef = useRef<THREE.LineSegments>(null);

  // Generate random 3D nodes & connections
  const { positions, linePositions, lineColors } = useMemo(() => {
    const pos = new Float32Array(nodeCount * 3);
    const nodes: THREE.Vector3[] = [];

    for (let i = 0; i < nodeCount; i++) {
      const x = (Math.random() - 0.5) * 120;
      const y = (Math.random() - 0.5) * 260 - 100;
      const z = (Math.random() - 0.5) * 240 - 100;

      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;

      nodes.push(new THREE.Vector3(x, y, z));
    }

    // Connect close nodes with synaptic lines
    const lineCoords: number[] = [];
    const colors: number[] = [];
    const maxDist = 18;

    const color1 = new THREE.Color('#38BDF8');
    const color2 = new THREE.Color('#2563EB');

    for (let i = 0; i < nodeCount; i++) {
      for (let j = i + 1; j < nodeCount; j++) {
        const dist = nodes[i].distanceTo(nodes[j]);
        if (dist < maxDist) {
          lineCoords.push(nodes[i].x, nodes[i].y, nodes[i].z);
          lineCoords.push(nodes[j].x, nodes[j].y, nodes[j].z);

          const alpha = 1 - dist / maxDist;
          colors.push(color1.r * alpha, color1.g * alpha, color1.b * alpha);
          colors.push(color2.r * alpha, color2.g * alpha, color2.b * alpha);
        }
      }
    }

    return {
      positions: pos,
      linePositions: new Float32Array(lineCoords),
      lineColors: new Float32Array(colors),
    };
  }, [nodeCount]);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (pointsRef.current) {
      pointsRef.current.rotation.y = time * 0.02;
    }
    if (linesRef.current) {
      linesRef.current.rotation.y = time * 0.02;
    }
  });

  return (
    <group>
      {/* Neural Nodes (Points) */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.7}
          color="#38BDF8"
          transparent
          opacity={0.8}
          sizeAttenuation
        />
      </points>

      {/* Synaptic Connections (LineSegments) */}
      <lineSegments ref={linesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[linePositions, 3]}
          />
          <bufferAttribute
            attach="attributes-color"
            args={[lineColors, 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial
          vertexColors
          transparent
          opacity={0.4}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>
    </group>
  );
};
