import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, Float, PresentationControls, ContactShadows } from '@react-three/drei';
import { motion } from 'framer-motion';
import Scene from './Scene';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="hero-content">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <h2 className="hero-subtitle">ELEVATE YOUR SENSES</h2>
          <h1 className="hero-title">
            Mocha Café <span className="gold-gradient-text">& Bar</span>
          </h1>
          <p className="hero-description">
            Experience culinary excellence in the heart of Patiala. 
            Indulge in our exquisite menu, happy hours, and vibrant ambiance.
          </p>
          <div className="hero-buttons">
            <a href="#menu" className="btn-primary">Explore Menu</a>
            <a href="https://mocha.co.in/locations/mocha-patiala.html" target="_blank" rel="noreferrer" className="btn-secondary">Order Online</a>
          </div>
        </motion.div>
      </div>

      <div className="hero-3d-container">
        <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
          <ambientLight intensity={0.5} />
          <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
          <PresentationControls 
            global 
            config={{ mass: 2, tension: 500 }} 
            snap={{ mass: 4, tension: 1500 }} 
            rotation={[0, 0.3, 0]} 
            polar={[-Math.PI / 3, Math.PI / 3]} 
            azimuth={[-Math.PI / 1.4, Math.PI / 2]}
          >
            <Float rotationIntensity={0.4} floatIntensity={2} speed={2}>
              <Suspense fallback={null}>
                <Scene />
                <Environment preset="city" />
              </Suspense>
            </Float>
          </PresentationControls>
          <ContactShadows position={[0, -1.4, 0]} opacity={0.75} scale={10} blur={2.5} far={4} />
        </Canvas>
      </div>
      
      <div className="scroll-indicator">
        <div className="mouse">
          <div className="wheel"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
