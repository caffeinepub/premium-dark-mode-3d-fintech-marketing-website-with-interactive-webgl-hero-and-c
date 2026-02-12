import { Canvas } from '@react-three/fiber';
import { OrbitControls, Float, MeshDistortMaterial } from '@react-three/drei';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useRef } from 'react';
import * as THREE from 'three';

function FloatingCard({ position }: { position: [number, number, number] }) {
  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh position={position}>
        <boxGeometry args={[2, 1.2, 0.1]} />
        <meshStandardMaterial 
          color="#4a9eff" 
          metalness={0.8} 
          roughness={0.2}
          emissive="#4a9eff"
          emissiveIntensity={0.3}
        />
      </mesh>
    </Float>
  );
}

function AnimatedSphere() {
  const meshRef = useRef<THREE.Mesh>(null);
  
  return (
    <Float speed={1.5} rotationIntensity={1} floatIntensity={2}>
      <mesh ref={meshRef} position={[0, 0, 0]}>
        <sphereGeometry args={[1.5, 64, 64]} />
        <MeshDistortMaterial
          color="#8b5cf6"
          attach="material"
          distort={0.4}
          speed={2}
          roughness={0.2}
          metalness={0.8}
        />
      </mesh>
    </Float>
  );
}

export default function HeroScene() {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return (
      <div className="w-full h-full bg-gradient-radial flex items-center justify-center">
        <div className="w-64 h-64 rounded-full bg-primary/20 blur-3xl animate-pulse" />
      </div>
    );
  }

  return (
    <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <pointLight position={[-10, -10, -10]} color="#8b5cf6" intensity={0.5} />
      
      <AnimatedSphere />
      <FloatingCard position={[-3, 2, -2]} />
      <FloatingCard position={[3, -1, -1]} />
      <FloatingCard position={[0, 2.5, -3]} />
      
      <OrbitControls 
        enableZoom={false} 
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.5}
      />
    </Canvas>
  );
}
