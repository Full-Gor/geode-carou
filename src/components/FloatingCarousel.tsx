import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { CarouselCard } from './CarouselCard';

interface FloatingCarouselProps {
  position: [number, number, number];
  rotationSpeed: number;
  cards: Array<{
    title: string;
    content: string;
    color: string;
  }>;
  radius: number;
  level?: number;
}

export function FloatingCarousel({
  position,
  rotationSpeed,
  cards,
  radius,
  level = 1
}: FloatingCarouselProps) {
  const groupRef = useRef<THREE.Group>(null);

  // Calculer l'orientation pour que le carrousel soit tangent à la sphère
  const sphereRadius = 5; // Rayon de la sphère géodésique (même que dans Scene3D)
  const [x, y, z] = position;
  const distance = Math.sqrt(x * x + y * y + z * z);

  // Calculer la normale à la surface (direction radiale)
  const normalX = x / distance;
  const normalY = y / distance;
  const normalZ = z / distance;

  // Créer une matrice de rotation pour orienter le carrousel
  // Le carrousel doit être perpendiculaire à la normale
  const upVector = new THREE.Vector3(0, 1, 0);
  const normalVector = new THREE.Vector3(normalX, normalY, normalZ);

  // Ajuster la taille et la distance factor selon le niveau
  const distanceFactor = level === 1 ? 12 : level === 2 ? 8 : 6;

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y += rotationSpeed;
    }
  });

  return (
    <group ref={groupRef} position={position}>
      {cards.map((card, index) => {
        const angle = (index / cards.length) * Math.PI * 2;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;

        return (
          <Html
            key={index}
            position={[x, 0, z]}
            transform
            occlude
            distanceFactor={distanceFactor}
            center
          >
            <CarouselCard
              title={card.title}
              content={card.content}
              color={card.color}
              index={index}
              level={level}
            />
          </Html>
        );
      })}
    </group>
  );
}