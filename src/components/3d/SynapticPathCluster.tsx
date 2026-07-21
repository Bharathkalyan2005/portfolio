import React, { useState } from 'react';
import { Text, Float } from '@react-three/drei';
import * as THREE from 'three';
import { EXPERIENCES } from '../../data/portfolioData';
import { soundEngine } from '../../audio/soundEngine';

interface SynapticPathClusterProps {
  position: [number, number, number];
}

export const SynapticPathCluster: React.FC<SynapticPathClusterProps> = ({ position }) => {
  const [activeExpId, setActiveExpId] = useState<string>(EXPERIENCES[0].id);

  return (
    <group position={position}>
      {/* Cluster Header */}
      <Text
        fontSize={0.8}
        color="#A855F7"
        anchorX="center"
        anchorY="middle"
        position={[0, 5, 0]}
      >
        THE SYNAPTIC PATH
      </Text>
      <Text
        fontSize={0.3}
        color="#94A3B8"
        anchorX="center"
        anchorY="middle"
        position={[0, 4.2, 0]}
      >
        CAREER PROGRESSION & EXPERIENCE NODES
      </Text>

      {/* 3D Curved Pathway Line */}
      <mesh rotation={[0, 0, 0]}>
        <tubeGeometry
          args={[
            new THREE.CatmullRomCurve3([
              new THREE.Vector3(-14, 0, 0),
              new THREE.Vector3(-4, 1, -2),
              new THREE.Vector3(6, -1, 2),
              new THREE.Vector3(14, 0, 0),
            ]),
            64,
            0.08,
            8,
            false,
          ]}
        />
        <meshBasicMaterial color="#A855F7" transparent opacity={0.6} />
      </mesh>

      {/* Job Nodes */}
      {EXPERIENCES.map((exp, idx) => {
        const xPos = (idx - 1) * 10;
        const isActive = activeExpId === exp.id;

        return (
          <group key={exp.id} position={[xPos, 0, 0]}>
            {/* Interactive Glowing Synaptic Node */}
            <Float speed={2} floatIntensity={0.4}>
              <mesh
                onPointerOver={() => soundEngine.playSynapticPop()}
                onClick={() => {
                  soundEngine.playParticleBurst();
                  setActiveExpId(exp.id);
                }}
              >
                <sphereGeometry args={[isActive ? 0.7 : 0.4, 24, 24]} />
                <meshStandardMaterial
                  color={isActive ? '#A855F7' : '#38BDF8'}
                  emissive={isActive ? '#A855F7' : '#2563EB'}
                  emissiveIntensity={isActive ? 1.5 : 0.3}
                  roughness={0.2}
                />
              </mesh>
            </Float>

            {/* Role Header */}
            <Text
              fontSize={0.35}
              color={isActive ? '#F8FAFC' : '#94A3B8'}
              position={[0, 1.2, 0]}
              anchorX="center"
              anchorY="middle"
            >
              {exp.company}
            </Text>
            <Text
              fontSize={0.24}
              color="#A855F7"
              position={[0, 0.8, 0]}
              anchorX="center"
              anchorY="middle"
            >
              {exp.period}
            </Text>
          </group>
        );
      })}

      {/* Selected Experience Detail Panel */}
      {EXPERIENCES.map((exp) => {
        if (exp.id !== activeExpId) return null;
        return (
          <group key={`detail-${exp.id}`} position={[0, -2.5, 2]}>
            <Text
              fontSize={0.4}
              color="#F8FAFC"
              position={[0, 0.8, 0]}
              anchorX="center"
              anchorY="middle"
            >
              {exp.role} @ {exp.company}
            </Text>
            <Text
              fontSize={0.25}
              color="#CBD5E1"
              position={[0, 0.2, 0]}
              anchorX="center"
              anchorY="middle"
              maxWidth={12}
              textAlign="center"
            >
              {exp.description.join(' ')}
            </Text>
            <Text
              fontSize={0.22}
              color="#38BDF8"
              position={[0, -0.6, 0]}
              anchorX="center"
              anchorY="middle"
            >
              Stack: {exp.skillsUsed.join(' • ')}
            </Text>
          </group>
        );
      })}
    </group>
  );
};
