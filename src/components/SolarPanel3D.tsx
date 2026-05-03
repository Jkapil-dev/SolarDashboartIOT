import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Mesh } from 'three';

interface SolarPanel3DProps {
  azimuth: number;
  elevation: number;
}

export default function SolarPanel3D({ azimuth, elevation }: SolarPanel3DProps) {
  const groupRef = useRef<THREE.Group>(null!);

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y = (azimuth * Math.PI) / 180;
      groupRef.current.rotation.x = ((90 - elevation) * Math.PI) / 180;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Solar Panel */}
      <mesh position={[0, 0, 0]} castShadow>
        <boxGeometry args={[5, 0.2, 3.5]} />
        <meshStandardMaterial color="#1e2937" metalness={0.8} roughness={0.3} />
      </mesh>

      {/* Solar Cells Grid */}
      {Array.from({ length: 6 }).map((_, i) => (
        <mesh key={i} position={[0, 0.12, -1.2 + i * 0.45]}>
          <planeGeometry args={[4.2, 0.35]} />
          <meshStandardMaterial color="#0ea5e9" metalness={0.9} emissive="#1e40af" emissiveIntensity={0.2} />
        </mesh>
      ))}

      {/* Frame */}
      <mesh position={[0, 0.3, 0]}>
        <boxGeometry args={[5.3, 0.3, 3.8]} />
        <meshStandardMaterial color="#475569" metalness={0.6} />
      </mesh>

      {/* Support Pole */}
      <mesh position={[0, -2, 0]}>
        <cylinderGeometry args={[0.15, 0.2, 4]} />
        <meshStandardMaterial color="#334155" />
      </mesh>
    </group>
  );
}