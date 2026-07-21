import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';
import { SectionId, ProjectItem } from '../../types/portfolio';
import { SECTIONS } from '../../data/portfolioData';
import { NeuralNetworkBackground } from './NeuralNetworkBackground';
import { CortexCluster } from './CortexCluster';
import { MemoryCoreCluster } from './MemoryCoreCluster';
import { SynapticPathCluster } from './SynapticPathCluster';
import { ConstellationGridCluster } from './ConstellationGridCluster';
import { HolographicGalleryCluster } from './HolographicGalleryCluster';
import { TrophyVaultCluster } from './TrophyVaultCluster';
import { GitHubDataStreamCluster } from './GitHubDataStreamCluster';
import { TransmissionHubCluster } from './TransmissionHubCluster';

interface CameraRigProps {
  activeSection: SectionId;
}

const CameraRig: React.FC<CameraRigProps> = ({ activeSection }) => {
  const cameraRef = useRef<THREE.PerspectiveCamera>(null);

  useFrame((state) => {
    const targetSection = SECTIONS.find((s) => s.id === activeSection);
    if (!targetSection) return;

    const [tx, ty, tz] = targetSection.position;
    // Position camera slightly back and above target node
    const targetCamPos = new THREE.Vector3(tx, ty + 1, tz + 16);
    const targetLookAt = new THREE.Vector3(tx, ty, tz);

    // Smooth lerp camera movement
    state.camera.position.lerp(targetCamPos, 0.04);
    
    // Add subtle mouse parallax
    const mouseX = (state.pointer.x * 1.5);
    const mouseY = (state.pointer.y * 1.5);
    state.camera.position.x += (mouseX - state.camera.position.x + tx) * 0.01;
    state.camera.position.y += (-mouseY - state.camera.position.y + ty + 1) * 0.01;

    state.camera.lookAt(targetLookAt);
  });

  return <PerspectiveCamera ref={cameraRef} makeDefault fov={55} position={[0, 1, 16]} />;
};

interface NeuralCanvasProps {
  activeSection: SectionId;
  onNavigate: (sectionId: SectionId) => void;
  onSelectProject: (project: ProjectItem) => void;
  onOpenContactForm: () => void;
}

export const NeuralCanvas: React.FC<NeuralCanvasProps> = ({
  activeSection,
  onNavigate,
  onSelectProject,
  onOpenContactForm,
}) => {
  return (
    <div className="fixed inset-0 w-full h-full z-0 bg-black pointer-events-auto">
      <Canvas
        gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
        onCreated={({ gl }) => {
          gl.setClearColor('#000000', 1);
        }}
      >
        <CameraRig activeSection={activeSection} />

        {/* Ambient & Point Lighting */}
        <ambientLight intensity={0.4} />
        <pointLight position={[10, 20, 10]} intensity={1.2} color="#38BDF8" />
        <pointLight position={[-10, -20, -10]} intensity={0.8} color="#2563EB" />
        <directionalLight position={[0, 10, 20]} intensity={1.0} color="#FFFFFF" />

        {/* Cosmic Background Fog */}
        <fog attach="fog" args={['#000000', 10, 250]} />

        {/* Procedural 3D Neural Network Nodes & Connections */}
        <NeuralNetworkBackground nodeCount={140} />

        {/* 3D Clusters */}
        <CortexCluster
          position={SECTIONS[0].position}
          onEnterWorld={() => onNavigate('memory')}
        />
        <MemoryCoreCluster position={SECTIONS[1].position} />
        <SynapticPathCluster position={SECTIONS[2].position} />
        <ConstellationGridCluster position={SECTIONS[3].position} />
        <HolographicGalleryCluster
          position={SECTIONS[4].position}
          onSelectProject={onSelectProject}
        />
        <TrophyVaultCluster position={SECTIONS[5].position} />
        <GitHubDataStreamCluster position={SECTIONS[6].position} />
        <TransmissionHubCluster
          position={SECTIONS[7].position}
          onOpenContactForm={onOpenContactForm}
        />
      </Canvas>
    </div>
  );
};
