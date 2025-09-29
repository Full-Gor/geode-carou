import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface GeodesicSphereProps {
  radius?: number;
  detail?: number;
}

export function GeodesicSphere({ radius = 5, detail = 1 }: GeodesicSphereProps) {
  const meshRef = useRef<THREE.Mesh>(null);

  const geometry = useMemo(() => {
    return new THREE.IcosahedronGeometry(radius, detail);
  }, [radius, detail]);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.005;
    }
  });

  return (
    <mesh ref={meshRef} geometry={geometry}>
      <meshPhongMaterial 
        color="#1a1a2e" 
        wireframe={true}
        transparent={true}
        opacity={0.3}
      />
    </mesh>
  );
}