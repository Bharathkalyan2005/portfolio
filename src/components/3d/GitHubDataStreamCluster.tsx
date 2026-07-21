import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, Float } from '@react-three/drei';
import * as THREE from 'three';
import { GITHUB_STATS } from '../../data/portfolioData';
import { soundEngine } from '../../audio/soundEngine';

interface GitHubDataStreamClusterProps {
  position: [number, number, number];
}

export const GitHubDataStreamCluster: React.FC<GitHubDataStreamClusterProps> = ({ position }) => {
  const barsGroupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (barsGroupRef.current) {
      barsGroupRef.current.rotation.y = Math.sin(time * 0.2) * 0.15;
    }
  });

  return (
    <group position={position}>
      {/* Cluster Header */}
      <Text
        fontSize={0.8}
        color="#10B981"
        anchorX="center"
        anchorY="middle"
        position={[0, 6, 0]}
      >
        GITHUB LIVE DATA STREAM
      </Text>
      <Text
        fontSize={0.3}
        color="#94A3B8"
        anchorX="center"
        anchorY="middle"
        position={[0, 5.2, 0]}
      >
        3D CONTRIBUTION SKYLINE & REPOSITORY METRICS
      </Text>

      {/* Stats Summary Text */}
      <group position={[0, 3.8, 0]}>
        <Text fontSize={0.35} color="#10B981" anchorX="center" anchorY="middle">
          ⚡ {GITHUB_STATS.totalCommits} Commits | 🔥 {GITHUB_STATS.streakDays} Day Active Streak
        </Text>
      </group>

      {/* 3D Skyline Contribution Bars */}
      <group ref={barsGroupRef} position={[0, 0, 0]}>
        {GITHUB_STATS.weeklyActivity.map((count, idx) => {
          const x = (idx - 5.5) * 1.0;
          const height = (count / 110) * 3.5 + 0.3;

          return (
            <group key={idx} position={[x, height / 2, 0]}>
              <mesh
                onPointerOver={() => soundEngine.playSynapticPop()}
                onClick={() => soundEngine.playParticleBurst()}
              >
                <boxGeometry args={[0.7, height, 0.7]} />
                <meshStandardMaterial
                  color="#10B981"
                  emissive="#059669"
                  emissiveIntensity={count > 80 ? 0.8 : 0.2}
                  roughness={0.2}
                />
              </mesh>
            </group>
          );
        })}
      </group>

      {/* Top Languages 3D Rings */}
      <group position={[0, -3.2, 0]}>
        {GITHUB_STATS.topLanguages.map((lang, idx) => {
          const x = (idx - 2) * 3.2;

          return (
            <group key={lang.name} position={[x, 0, 0]}>
              <Float speed={2} floatIntensity={0.3}>
                <mesh onPointerOver={() => soundEngine.playSynapticPop()}>
                  <torusGeometry args={[0.8, 0.12, 16, 32]} />
                  <meshBasicMaterial color={lang.color} />
                </mesh>
              </Float>
              <Text
                fontSize={0.26}
                color="#F8FAFC"
                position={[0, 1.2, 0]}
                anchorX="center"
                anchorY="middle"
              >
                {lang.name}
              </Text>
              <Text
                fontSize={0.22}
                color={lang.color}
                position={[0, -1.2, 0]}
                anchorX="center"
                anchorY="middle"
              >
                {lang.percentage}%
              </Text>
            </group>
          );
        })}
      </group>
    </group>
  );
};
