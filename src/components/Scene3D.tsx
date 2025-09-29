import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, Stars } from '@react-three/drei';
import { GeodesicSphere } from './GeodesicSphere';
import { FloatingCarousel } from './FloatingCarousel';
import { ParticleField } from './ParticleField';

// Fonction pour créer une structure sphérique simple avec 3 niveaux
function createSphericalStructure() {
  const carouselData: any[] = [];
  const sphereRadius = 5; // Rayon de la sphère

  // Niveau 1: Pôle Nord
  carouselData.push({
    position: [0, sphereRadius, 0] as [number, number, number],
    rotationSpeed: 0.02,
    radius: 1.5,
    level: 1,
    cards: [
      { title: "Innovation", content: "Repenser l'avenir", color: "#00FFFF" },
      { title: "Créativité", content: "Idées révolutionnaires", color: "#8B5CF6" },
      { title: "Design", content: "Esthétique moderne", color: "#EC4899" },
      { title: "Tech", content: "Solutions avancées", color: "#F97316" },
    ]
  });

  // Niveau 1: Pôle Sud
  carouselData.push({
    position: [0, -sphereRadius, 0] as [number, number, number],
    rotationSpeed: -0.02,
    radius: 1.5,
    level: 1,
    cards: [
      { title: "Données", content: "Analyse précise", color: "#10B981" },
      { title: "IA", content: "Intelligence artificielle", color: "#3B82F6" },
      { title: "Cloud", content: "Infrastructures scalables", color: "#F59E0B" },
      { title: "Mobile", content: "Expériences natives", color: "#EF4444" },
    ]
  });

  // Niveau 2: Anneau équatorial (4 carrousels principaux)
  for (let i = 0; i < 4; i++) {
    const angle = (i / 4) * Math.PI * 2;
    carouselData.push({
      position: [sphereRadius * Math.cos(angle), 0, sphereRadius * Math.sin(angle)] as [number, number, number],
      rotationSpeed: 0.015 + (i % 2 === 0 ? 0.01 : -0.01),
      radius: 1.2,
      level: 2,
      cards: [
        { title: ["Frontend", "Backend", "Database", "API"][i], content: "Couche technique", color: ["#00FFFF", "#8B5CF6", "#EC4899", "#F97316"][i] },
        { title: ["React", "Node.js", "MongoDB", "REST"][i], content: "Technologies", color: ["#10B981", "#3B82F6", "#F59E0B", "#EF4444"][i] },
        { title: ["UX/UI", "Architecture", "Optimisation", "Sécurité"][i], content: "Domaines clés", color: ["#A855F7", "#22D3EE", "#FB7185", "#06B6D4"][i] },
      ]
    });
  }

  // Niveau 3: Anneau intermédiaire supérieur (6 carrousels)
  const upperLevelY = sphereRadius * 0.6;
  const upperLevelRadius = sphereRadius * Math.sin(Math.acos(0.6));

  for (let i = 0; i < 6; i++) {
    const angle = (i / 6) * Math.PI * 2;
    carouselData.push({
      position: [upperLevelRadius * Math.cos(angle), upperLevelY, upperLevelRadius * Math.sin(angle)] as [number, number, number],
      rotationSpeed: 0.025 + (i % 2 === 0 ? 0.005 : -0.005),
      radius: 1.0,
      level: 3,
      cards: [
        { title: `Tech${i+1}`, content: "Technologie innovante", color: ["#00FFFF", "#8B5CF6", "#EC4899", "#F97316", "#10B981", "#3B82F6"][i] },
        { title: `Solution${i+1}`, content: "Solution moderne", color: ["#F59E0B", "#EF4444", "#A855F7", "#22D3EE", "#FB7185", "#06B6D4"][i] },
      ]
    });
  }

  // Niveau 3: Anneau intermédiaire inférieur (6 carrousels)
  const lowerLevelY = -sphereRadius * 0.6;
  const lowerLevelRadius = sphereRadius * Math.sin(Math.acos(-0.6));

  for (let i = 0; i < 6; i++) {
    const angle = (i / 6) * Math.PI * 2;
    carouselData.push({
      position: [lowerLevelRadius * Math.cos(angle), lowerLevelY, lowerLevelRadius * Math.sin(angle)] as [number, number, number],
      rotationSpeed: -0.025 + (i % 2 === 0 ? -0.005 : 0.005),
      radius: 1.0,
      level: 3,
      cards: [
        { title: `Infra${i+1}`, content: "Infrastructure", color: ["#00FFFF", "#8B5CF6", "#EC4899", "#F97316", "#10B981", "#3B82F6"][i] },
        { title: `Ops${i+1}`, content: "Opérations", color: ["#F59E0B", "#EF4444", "#A855F7", "#22D3EE", "#FB7185", "#06B6D4"][i] },
      ]
    });
  }

  return carouselData;
}

const carouselData = createSphericalStructure();

export function Scene3D() {
  return (
    <div className="w-full h-screen">
      <Canvas
        camera={{ position: [0, 0, 18], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          {/* Éclairage */}
          <ambientLight intensity={0.3} />
          <pointLight position={[10, 10, 10]} intensity={1} color="#00FFFF" />
          <pointLight position={[-10, -10, -10]} intensity={0.5} color="#8B5CF6" />
          <spotLight 
            position={[0, 10, 0]} 
            angle={0.3} 
            intensity={1} 
            color="#EC4899"
            castShadow 
          />

          {/* Environnement */}
          <Stars 
            radius={50} 
            depth={50} 
            count={1000} 
            factor={2} 
            saturation={0} 
            fade 
          />
          <Environment preset="night" />

          {/* Éléments de la scène */}
          <GeodesicSphere radius={4} detail={1} />
          <ParticleField />
          
          {/* Carrousels flottants */}
          {carouselData.map((carousel, index) => (
            <FloatingCarousel
              key={index}
              position={carousel.position}
              rotationSpeed={carousel.rotationSpeed}
              cards={carousel.cards}
              radius={carousel.radius}
              level={carousel.level}
            />
          ))}

          {/* Contrôles */}
          <OrbitControls
            enablePan={true}
            enableZoom={true}
            enableRotate={true}
            minDistance={8}
            maxDistance={30}
            autoRotate={false}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}