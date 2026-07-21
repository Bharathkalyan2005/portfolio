import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, Float } from '@react-three/drei';
import * as THREE from 'three';
import { CERTIFICATIONS } from '../../data/portfolioData';
import { soundEngine } from '../../audio/soundEngine';

interface TrophyVaultClusterProps {
  position: [number, number, number];
}

export const TrophyVaultCluster: React.FC<TrophyVaultClusterProps> = ({ position }) => {
  const spiralGroupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (spiralGroupRef.current) {
      spiralGroupRef.current.rotation.y = time * 0.1;
    }
  });

  return (
    <group position={position}>
      {/* Cluster Header */}
      <Text
        fontSize={0.8}
        color="#EC4899"
        anchorX="center"
        anchorY="middle"
        position={[0, 6, 0]}
      >
        THE TROPHY VAULT
      </Text>
      <Text
        fontSize={0.3}
        color="#94A3B8"
        anchorX="center"
        anchorY="middle"
        position={[0, 5.2, 0]}
      >
        VERIFIED CERTIFICATIONS & CREDENTIAL ARCHIVE
      </Text>

      {/* 3D Spiral Formation Container */}
      <group ref={spiralGroupRef}>
        {CERTIFICATIONS.map((cert, idx) => {
          const angle = (idx / CERTIFICATIONS.length) * Math.PI * 2;
          const r = 5.5;
          const x = Math.cos(angle) * r;
          const z = Math.sin(angle) * r;
          const y = (idx - 1.5) * 1.8;

          return (
            <group key={cert.id} position={[x, y, z]}>
              <Float speed={2} floatIntensity={0.3}>
                <mesh
                  onPointerOver={() => soundEngine.playSynapticPop()}
                  onClick={() => soundEngine.playParticleBurst()}
                >
                  <boxGeometry args={[3.2, 1.8, 0.15]} />
                  <meshStandardMaterial
                    color="#0F172A"
                    emissive={cert.badgeColor}
                    emissiveIntensity={0.4}
                    roughness={0.3}
                  />
                </mesh>
              </Float>

              <Text
                fontSize={0.24}
                color="#F8FAFC"
                position={[0, 0.3, 0.15]}
                anchorX="center"
                anchorY="middle"
                maxWidth={2.8}
                textAlign="center"
              >
                {cert.title}
              </Text>
              <Text
                fontSize={0.18}
                color={cert.badgeColor}
                position={[0, -0.3, 0.15]}
                anchorX="center"
                anchorY="middle"
              >
                {cert.issuer} • {cert.date}
              </Text>
            </group>
          );
        })}
      </group>
    </group>
  );
};
