import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { soundEngine } from '../../audio/soundEngine';

interface CortexClusterProps {
  position: [number, number, number];
  onEnterWorld: () => void;
}

export const CortexCluster: React.FC<CortexClusterProps> = ({ position, onEnterWorld }) => {
  const groupRef = useRef<THREE.Group>(null);
  const satellitesRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (satellitesRef.current) {
      satellitesRef.current.rotation.y = time * 0.15;
    }
  });

  return (
    <group position={position} ref={groupRef}>
      {/* Sparkle particle field around the cortex */}
      <Sparkles count={120} scale={25} size={2.5} speed={0.4} color="#38BDF8" />

      {/* Hero Central Name & Title */}
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
        <Text
          font="https://fonts.gstatic.com/s/poppins/v20/pxiByp8kv8JHgFVrLDz8Z11lFc-U.woff"
          fontSize={1.4}
          color="#38BDF8"
          anchorX="center"
          anchorY="middle"
          position={[0, 1.5, 0]}
          maxWidth={12}
          textAlign="center"
        >
          {PERSONAL_INFO.name}
          <meshBasicMaterial color="#38BDF8" toneMapped={false} />
        </Text>

        <Text
          fontSize={0.5}
          color="#94A3B8"
          anchorX="center"
          anchorY="middle"
          position={[0, 0.4, 0]}
          letterSpacing={0.15}
        >
          THE NEURAL ARCHITECT
        </Text>

        <Text
          fontSize={0.25}
          color="#64748B"
          anchorX="center"
          anchorY="middle"
          position={[0, -0.2, 0]}
          maxWidth={8}
          textAlign="center"
        >
          {PERSONAL_INFO.tagline}
        </Text>
      </Float>

      {/* Orbiting Satellite Roles */}
      <group ref={satellitesRef}>
        {PERSONAL_INFO.roles.map((role, idx) => {
          const angle = (idx / PERSONAL_INFO.roles.length) * Math.PI * 2;
          const radius = 6.5;
          const x = Math.cos(angle) * radius;
          const z = Math.sin(angle) * radius;
          const y = (idx % 2 === 0 ? 1 : -1) * 0.8;

          return (
            <group key={role} position={[x, y, z]}>
              <mesh
                onPointerOver={() => soundEngine.playSynapticPop()}
                onClick={() => {
                  soundEngine.playParticleBurst();
                  onEnterWorld();
                }}
              >
                <sphereGeometry args={[0.3, 16, 16]} />
                <meshBasicMaterial color={idx % 2 === 0 ? '#38BDF8' : '#2563EB'} />
              </mesh>
              <Text
                fontSize={0.3}
                color="#E2E8F0"
                position={[0, 0.6, 0]}
                anchorX="center"
                anchorY="middle"
              >
                {role}
              </Text>
            </group>
          );
        })}
      </group>

      {/* Outer Synaptic Orbital Ring */}
      <mesh rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[6.5, 0.03, 16, 100]} />
        <meshBasicMaterial color="#2563EB" transparent opacity={0.4} />
      </mesh>
    </group>
  );
};
