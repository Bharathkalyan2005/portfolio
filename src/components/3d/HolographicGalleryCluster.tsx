import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, Float, MeshTransmissionMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { PROJECTS } from '../../data/portfolioData';
import { ProjectItem } from '../../types/portfolio';
import { soundEngine } from '../../audio/soundEngine';

interface HolographicGalleryClusterProps {
  position: [number, number, number];
  onSelectProject: (project: ProjectItem) => void;
}

export const HolographicGalleryCluster: React.FC<HolographicGalleryClusterProps> = ({
  position,
  onSelectProject,
}) => {
  const suciModelRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (suciModelRef.current) {
      suciModelRef.current.rotation.y = time * 0.5;
    }
  });

  return (
    <group position={position}>
      {/* Cluster Header */}
      <Text
        fontSize={0.8}
        color="#F59E0B"
        anchorX="center"
        anchorY="middle"
        position={[0, 6.5, 0]}
      >
        THE HOLOGRAPHIC GALLERY
      </Text>
      <Text
        fontSize={0.3}
        color="#94A3B8"
        anchorX="center"
        anchorY="middle"
        position={[0, 5.7, 0]}
      >
        PROJECTS & HOLOGRAPHIC DEMONSTRATIONS
      </Text>

      {/* Featured Spotlight: Suci Home EMS */}
      {PROJECTS.filter((p) => p.featured).map((featuredProj) => (
        <group key={featuredProj.id} position={[0, 2, 0]}>
          {/* Rotating 3D Energy Dashboard Hologram */}
          <Float speed={2} floatIntensity={0.5}>
            <mesh
              ref={suciModelRef}
              position={[0, 0, 0]}
              onPointerOver={() => soundEngine.playSynapticPop()}
              onClick={() => {
                soundEngine.playParticleBurst();
                onSelectProject(featuredProj);
              }}
            >
              <octahedronGeometry args={[1.5, 0]} />
              <MeshTransmissionMaterial
                color="#F59E0B"
                roughness={0.1}
                thickness={0.4}
                ior={1.4}
                chromaticAberration={0.08}
              />
            </mesh>
          </Float>

          <Text
            fontSize={0.45}
            color="#F59E0B"
            position={[0, 1.8, 0]}
            anchorX="center"
            anchorY="middle"
          >
            ⭐ FEATURED: {featuredProj.title}
          </Text>
          <Text
            fontSize={0.25}
            color="#CBD5E1"
            position={[0, -1.8, 0]}
            anchorX="center"
            anchorY="middle"
            maxWidth={10}
            textAlign="center"
          >
            {featuredProj.description}
          </Text>
        </group>
      ))}

      {/* Other Project 3D Hologram Cards Grid */}
      {PROJECTS.filter((p) => !p.featured).map((proj, idx) => {
        const xPos = (idx % 2 === 0 ? -1 : 1) * 6;
        const yPos = -3 - Math.floor(idx / 2) * 4;

        return (
          <group key={proj.id} position={[xPos, yPos, 0]}>
            <Float speed={1.8} floatIntensity={0.4}>
              <mesh
                onPointerOver={() => soundEngine.playSynapticPop()}
                onClick={() => {
                  soundEngine.playParticleBurst();
                  onSelectProject(proj);
                }}
              >
                <boxGeometry args={[4.5, 2.2, 0.2]} />
                <meshStandardMaterial
                  color="#0F172A"
                  roughness={0.2}
                  metalness={0.8}
                />
              </mesh>
            </Float>

            <Text
              fontSize={0.3}
              color="#38BDF8"
              position={[0, 0.5, 0.2]}
              anchorX="center"
              anchorY="middle"
              maxWidth={4}
            >
              {proj.title}
            </Text>
            <Text
              fontSize={0.2}
              color="#94A3B8"
              position={[0, -0.3, 0.2]}
              anchorX="center"
              anchorY="middle"
              maxWidth={4}
              textAlign="center"
            >
              {proj.description.slice(0, 75)}...
            </Text>
          </group>
        );
      })}
    </group>
  );
};
