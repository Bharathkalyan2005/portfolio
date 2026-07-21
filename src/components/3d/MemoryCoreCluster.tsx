import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, Float, MeshTransmissionMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { soundEngine } from '../../audio/soundEngine';

interface MemoryCoreClusterProps {
  position: [number, number, number];
}

export const MemoryCoreCluster: React.FC<MemoryCoreClusterProps> = ({ position }) => {
  const cubeRef = useRef<THREE.Mesh>(null);
  const dnaGroupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (cubeRef.current) {
      cubeRef.current.rotation.x = time * 0.2;
      cubeRef.current.rotation.y = time * 0.3;
    }
    if (dnaGroupRef.current) {
      dnaGroupRef.current.rotation.y = time * 0.4;
    }
  });

  return (
    <group position={position}>
      {/* Title Header */}
      <Text
        fontSize={0.8}
        color="#38BDF8"
        anchorX="center"
        anchorY="middle"
        position={[0, 4.5, 0]}
      >
        THE MEMORY CORE
      </Text>
      <Text
        fontSize={0.3}
        color="#94A3B8"
        anchorX="center"
        anchorY="middle"
        position={[0, 3.8, 0]}
      >
        BIOLOGICAL CODE & NEURAL DNA
      </Text>

      {/* Central Glassmorphism Bio Cube */}
      <Float speed={2} rotationIntensity={0.3} floatIntensity={0.8}>
        <mesh
          ref={cubeRef}
          position={[-3, 0, 0]}
          onPointerOver={() => soundEngine.playSynapticPop()}
        >
          <boxGeometry args={[2.5, 2.5, 2.5]} />
          <MeshTransmissionMaterial
            backside
            samples={4}
            thickness={0.5}
            roughness={0.1}
            ior={1.5}
            chromaticAberration={0.06}
            distortion={0.2}
            color="#38BDF8"
          />
        </mesh>
      </Float>

      {/* Bio Information Glass Panel in 3D */}
      <group position={[3, 0, 0]}>
        <Text
          fontSize={0.38}
          color="#F8FAFC"
          position={[0, 1.2, 0]}
          anchorX="left"
          anchorY="middle"
          maxWidth={7}
        >
          {PERSONAL_INFO.bio}
        </Text>
        <Text
          fontSize={0.25}
          color="#38BDF8"
          position={[0, -1.2, 0]}
          anchorX="left"
          anchorY="middle"
        >
          📍 {PERSONAL_INFO.location} | 📧 {PERSONAL_INFO.email}
        </Text>
      </group>

      {/* Double Helix DNA Code Model */}
      <group ref={dnaGroupRef} position={[0, -3, 0]}>
        {Array.from({ length: 16 }).map((_, idx) => {
          const t = idx * 0.4;
          const y = (idx - 8) * 0.35;
          const x1 = Math.sin(t) * 2;
          const z1 = Math.cos(t) * 2;
          const x2 = Math.sin(t + Math.PI) * 2;
          const z2 = Math.cos(t + Math.PI) * 2;

          return (
            <group key={idx}>
              <mesh position={[x1, y, z1]}>
                <sphereGeometry args={[0.12, 12, 12]} />
                <meshBasicMaterial color="#38BDF8" />
              </mesh>
              <mesh position={[x2, y, z2]}>
                <sphereGeometry args={[0.12, 12, 12]} />
                <meshBasicMaterial color="#2563EB" />
              </mesh>
            </group>
          );
        })}
      </group>
    </group>
  );
};
