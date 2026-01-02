'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

function AnimatedStars() {
  const starsRef = useRef<THREE.Points>(null);

  useFrame((state) => {
    if (starsRef.current) {
      starsRef.current.rotation.x = state.clock.elapsedTime * 0.02;
      starsRef.current.rotation.y = state.clock.elapsedTime * 0.015;
    }
  });

  return (
    <Stars
      ref={starsRef}
      radius={400}
      depth={80}
      count={8000}
      factor={6}
      saturation={0}
      fade
      speed={0.3}
    />
  );
}

function NebulaPlane() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.z = state.clock.elapsedTime * 0.01;
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.1) * 0.5;
    }
  });

  return (
    <mesh ref={meshRef} position={[0, 0, -50]}>
      <planeGeometry args={[200, 200]} />
      <meshBasicMaterial
        color="#8b5cf6"
        transparent
        opacity={0.15}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

export default function GalaxyBackground() {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 1] }}
        style={{ background: 'linear-gradient(to bottom, #0a0a0f 0%, #0f0a1a 50%, #0a0a0f 100%)' }}
      >
        <AnimatedStars />
        <NebulaPlane />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableRotate={false}
          autoRotate
          autoRotateSpeed={0.15}
        />
      </Canvas>
      {/* Enhanced gradient overlays for depth and atmosphere */}
      <div className="absolute inset-0 bg-gradient-to-b from-purple-900/10 via-transparent to-purple-900/10 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-purple-900/5 to-transparent pointer-events-none" />
      {/* Subtle animated glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-transparent to-slate-500/5 pointer-events-none animate-pulse" style={{ animationDuration: '8s' }} />
    </div>
  );
}

