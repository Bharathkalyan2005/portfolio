import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, Float, Line } from '@react-three/drei';
import * as THREE from 'three';
import { SKILL_CATEGORIES } from '../../data/portfolioData';
import { soundEngine } from '../../audio/soundEngine';

interface ConstellationGridClusterProps {
  position: [number, number, number];
}

export const ConstellationGridCluster: React.FC<ConstellationGridClusterProps> = ({ position }) => {
  const galaxyRef = useRef<THREE.Group>(null);
  const [hoveredSkill, setHoveredSkill] = useState<{
    name: string;
    level: number;
    description?: string;
  } | null>(null);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (galaxyRef.current) {
      galaxyRef.current.rotation.y = time * 0.08;
    }
  });

  return (
    <group position={position}>
      {/* Cluster Header */}
      <Text
        fontSize={0.8}
        color="#14B8A6"
        anchorX="center"
        anchorY="middle"
        position={[0, 6.5, 0]}
      >
        THE SKILLS GALAXY
      </Text>
      <Text
        fontSize={0.3}
        color="#94A3B8"
        anchorX="center"
        anchorY="middle"
        position={[0, 5.7, 0]}
      >
        CONSTELLATION NETWORKS & TECH CAPABILITIES
      </Text>

      {/* Rotating Galaxy Container */}
      <group ref={galaxyRef}>
        {SKILL_CATEGORIES.map((cat) => (
          <group key={cat.name} position={cat.position}>
            {/* Category Center Hub */}
            <Text
              fontSize={0.35}
              color={cat.color}
              position={[0, 2.5, 0]}
              anchorX="center"
              anchorY="middle"
            >
              {cat.name}
            </Text>

            {/* Constellation Star Nodes */}
            {cat.skills.map((skill, sIdx) => {
              const angle = (sIdx / cat.skills.length) * Math.PI * 2;
              const r = 2.2;
              const sx = Math.cos(angle) * r;
              const sy = Math.sin(angle) * r;
              const isHovered = hoveredSkill?.name === skill.name;

              return (
                <group key={skill.name} position={[sx, sy, 0]}>
                  {/* Star Sphere */}
                  <Float speed={3} floatIntensity={0.2}>
                    <mesh
                      onPointerOver={() => {
                        soundEngine.playSynapticPop();
                        setHoveredSkill(skill);
                      }}
                      onPointerOut={() => setHoveredSkill(null)}
                    >
                      <sphereGeometry args={[isHovered ? 0.35 : 0.22, 16, 16]} />
                      <meshStandardMaterial
                        color={isHovered ? '#FFFFFF' : cat.color}
                        emissive={cat.color}
                        emissiveIntensity={isHovered ? 2.0 : 0.8}
                      />
                    </mesh>
                  </Float>

                  {/* Skill Label */}
                  <Text
                    fontSize={0.24}
                    color="#F1F5F9"
                    position={[0, -0.4, 0]}
                    anchorX="center"
                    anchorY="middle"
                  >
                    {skill.name}
                  </Text>
                </group>
              );
            })}

            {/* Constellation Connecting Lines */}
            {cat.skills.map((_, sIdx) => {
              const nextIdx = (sIdx + 1) % cat.skills.length;
              const a1 = (sIdx / cat.skills.length) * Math.PI * 2;
              const a2 = (nextIdx / cat.skills.length) * Math.PI * 2;
              const r = 2.2;

              return (
                <Line
                  key={`line-${sIdx}`}
                  points={[
                    [Math.cos(a1) * r, Math.sin(a1) * r, 0],
                    [Math.cos(a2) * r, Math.sin(a2) * r, 0],
                  ]}
                  color={cat.color}
                  lineWidth={1}
                  transparent
                  opacity={0.4}
                />
              );
            })}
          </group>
        ))}
      </group>

      {/* Hovered Skill Detail Hologram */}
      {hoveredSkill && (
        <group position={[0, -5, 0]}>
          <Text
            fontSize={0.45}
            color="#38BDF8"
            anchorX="center"
            anchorY="middle"
            position={[0, 0.6, 0]}
          >
            {hoveredSkill.name} — Proficiency: {hoveredSkill.level}%
          </Text>
          <Text
            fontSize={0.28}
            color="#94A3B8"
            anchorX="center"
            anchorY="middle"
            position={[0, 0, 0]}
            maxWidth={12}
            textAlign="center"
          >
            {hoveredSkill.description}
          </Text>
        </group>
      )}
    </group>
  );
};
