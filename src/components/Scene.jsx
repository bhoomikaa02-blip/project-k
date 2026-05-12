import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { EffectComposer, Vignette } from '@react-three/postprocessing';
import IgrisModel from './IgrisModel';

export default function Scene() {
  return (
    <div className="fixed top-0 left-0 w-screen h-screen z-[5] bg-black">
      <Canvas 
        camera={{ position: [0, 0, 5], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
      >
        <color attach="background" args={['#050505']} />
        
        {/* WIDER LIGHTING FOR ORIGINAL COLORS */}
        <ambientLight intensity={1.2} />
        <directionalLight position={[5, 5, 5]} intensity={2} />
        <directionalLight position={[-5, 5, -5]} intensity={2} />
        <pointLight position={[0, 0, 5]} intensity={1.5} />

        <Suspense fallback={null}>
          <IgrisModel />
        </Suspense>

        <EffectComposer>
          <Vignette darkness={1.2} offset={0.1} />
        </EffectComposer>
      </Canvas>
    </div>
  );
}
