import React, { useState } from 'react';
import Loader from './components/Loader';
import Scene from './components/Scene';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Contact from './sections/Contact';
import CustomCursor from './components/CustomCursor';
import ScrollProgress from './components/ScrollProgress';
import { useLenis } from './hooks/useLenis';

function App() {
  useLenis();
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className="bg-black min-h-screen text-white font-['Rajdhani']">
      <CustomCursor />
      <ScrollProgress />
      
      {/* 3D Scene - Always rendered, Loader is on top */}
      <Scene />
      
      {isLoading && <Loader onComplete={() => setIsLoading(false)} />}

      {!isLoading && (
        <div className="relative w-full z-10" style={{ height: '500vh', pointerEvents: 'none' }}>
            <div style={{ position: 'absolute', top: '0vh', width: '100%', height: '100vh', pointerEvents: 'auto' }}>
              <Hero />
            </div>
            <div style={{ position: 'absolute', top: '100vh', width: '100%', height: '100vh', pointerEvents: 'auto' }}>
              <About />
            </div>
            <div style={{ position: 'absolute', top: '200vh', width: '100%', height: '100vh', pointerEvents: 'auto' }}>
              <Skills />
            </div>
            <div style={{ position: 'absolute', top: '300vh', width: '100%', height: '100vh', pointerEvents: 'auto' }}>
              <Projects />
            </div>
            <div style={{ position: 'absolute', top: '400vh', width: '100%', height: '100vh', pointerEvents: 'auto' }}>
              <Contact />
            </div>
        </div>
      )}
    </div>
  );
}

export default App;
