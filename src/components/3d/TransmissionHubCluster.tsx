import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, Float, MeshTransmissionMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { soundEngine } from '../../audio/soundEngine';

interface TransmissionHubClusterProps {
  position: [number, number, number];
  onOpenContactForm: () => void;
}

export const TransmissionHubCluster: React.FC<TransmissionHubClusterProps> = ({
  position,
  onOpenContactForm,
}) => {
  const portalCoreRef = useRef<THREE.Mesh>(null);
  const socialRingRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (portalCoreRef.current) {
      portalCoreRef.current.rotation.x = time * 0.3;
      portalCoreRef.current.rotation.y = time * 0.4;
    }
    if (socialRingRef.current) {
      socialRingRef.current.rotation.y = time * 0.15;
    }
  });

  const socials = [
    { name: 'GitHub', url: PERSONAL_INFO.github, color: '#38BDF8' },
    { name: 'LinkedIn', url: PERSONAL_INFO.linkedin, color: '#2563EB' },
    { name: 'Email', url: `mailto:${PERSONAL_INFO.email}`, color: '#10B981' },
    { name: 'Phone', url: `tel:${PERSONAL_INFO.phone}`, color: '#F59E0B' },
  ];

  return (
    <group position={position}>
      {/* Cluster Header */}
      <Text
        fontSize={0.8}
        color="#38BDF8"
        anchorX="center"
        anchorY="middle"
        position={[0, 6, 0]}
      >
        THE TRANSMISSION HUB
      </Text>
      <Text
        fontSize={0.3}
        color="#94A3B8"
        anchorX="center"
        anchorY="middle"
        position={[0, 5.2, 0]}
      >
        INITIATE NEURAL TRANSMISSION & CONNECT
      </Text>

      {/* Central Interactive Sci-Fi Terminal Sphere */}
      <Float speed={2} floatIntensity={0.6}>
        <mesh
          ref={portalCoreRef}
          position={[0, 1, 0]}
          onPointerOver={() => soundEngine.playSynapticPop()}
          onClick={() => {
            soundEngine.playParticleBurst();
            onOpenContactForm();
          }}
        >
          <icosahedronGeometry args={[2.2, 1]} />
          <MeshTransmissionMaterial
            color="#38BDF8"
            roughness={0.05}
            thickness={0.6}
            ior={1.5}
            chromaticAberration={0.1}
          />
        </mesh>
      </Float>

      <Text
        fontSize={0.35}
        color="#F8FAFC"
        position={[0, -2, 0]}
        anchorX="center"
        anchorY="middle"
      >
        [ CLICK SPHERE TO OPEN TRANSMISSION TERMINAL ]
      </Text>

      {/* Orbiting Social Media Satellites */}
      <group ref={socialRingRef} position={[0, 1, 0]}>
        {socials.map((soc, idx) => {
          const angle = (idx / socials.length) * Math.PI * 2;
          const r = 5.2;
          const x = Math.cos(angle) * r;
          const z = Math.sin(angle) * r;

          return (
            <group key={soc.name} position={[x, 0, z]}>
              <mesh
                onPointerOver={() => soundEngine.playSynapticPop()}
                onClick={() => {
                  soundEngine.playParticleBurst();
                  window.open(soc.url, '_blank');
                }}
              >
                <sphereGeometry args={[0.4, 16, 16]} />
                <meshStandardMaterial color={soc.color} emissive={soc.color} emissiveIntensity={0.6} />
              </mesh>
              <Text
                fontSize={0.25}
                color="#F8FAFC"
                position={[0, 0.7, 0]}
                anchorX="center"
                anchorY="middle"
              >
                {soc.name}
              </Text>
            </group>
          );
        })}
      </group>
    </group>
  );
};
