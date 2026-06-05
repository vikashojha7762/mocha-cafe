import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useScroll, MeshDistortMaterial, MeshWobbleMaterial } from '@react-three/drei';

const Scene = () => {
  const meshRef = useRef();
  
  useFrame((state, delta) => {
    meshRef.current.rotation.x += delta * 0.2;
    meshRef.current.rotation.y += delta * 0.3;
  });

  return (
    <group>
      <mesh ref={meshRef}>
        <torusKnotGeometry args={[1, 0.3, 128, 64]} />
        <MeshDistortMaterial 
          color="#d4af37" 
          envMapIntensity={1} 
          clearcoat={1} 
          clearcoatRoughness={0.1} 
          metalness={0.8}
          roughness={0.2}
          distort={0.4}
          speed={2}
        />
      </mesh>
      
      {/* Floating particles/spheres */}
      {Array.from({ length: 5 }).map((_, i) => (
        <mesh 
          key={i} 
          position={[
            (Math.random() - 0.5) * 5, 
            (Math.random() - 0.5) * 5, 
            (Math.random() - 0.5) * 5
          ]}
        >
          <sphereGeometry args={[0.1 + Math.random() * 0.1, 32, 32]} />
          <MeshWobbleMaterial 
            color="#ffdf73" 
            metalness={0.5} 
            roughness={0.2} 
            factor={1} 
            speed={2} 
          />
        </mesh>
      ))}
    </group>
  );
};

export default Scene;
