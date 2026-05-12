import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { playWhoosh } from '../hooks/useSound';

gsap.registerPlugin(ScrollTrigger);

export default function Projects() {
  const panelRef = useRef(null);

  useEffect(() => {
    const isMobile = window.innerWidth < 768;

    gsap.fromTo(panelRef.current,
      { x: isMobile ? "0vw" : "-100vw", opacity: 0 },
      {
        x: "0vw",
        opacity: 1,
        scrollTrigger: {
          trigger: panelRef.current,
          start: "top 80%",
          end: "top 30%",
          scrub: 1.5,
          onEnter: () => playWhoosh()
        }
      }
    );
  }, []);

  const TechPill = ({ children }) => (
    <span className="inline-block px-2 py-1 bg-[rgba(106,13,173,0.1)] border border-[rgba(106,13,173,0.3)] text-purple-300 font-['Rajdhani'] text-xs rounded hover:bg-purple-900/50 transition-colors">
      {children}
    </span>
  );

  return (
    <div className="w-full h-full flex items-center relative">
      <div 
        ref={panelRef}
        className="absolute md:left-0 md:w-[38vw] w-[90vw] left-[5vw] md:min-h-[80vh] min-h-[60vh] bg-black/75 backdrop-blur-[16px] md:border-r border-r-0 border-[rgba(106,13,173,0.3)] md:border-y-0 border border-[rgba(106,13,173,0.3)] p-8 md:p-12 text-white z-20 flex flex-col justify-center"
      >
        <span className="text-purple-500 font-['Rajdhani'] uppercase tracking-widest text-sm mb-4 block">
          // PROJECTS
        </span>
        <h2 className="font-['Cinzel'] text-4xl mb-8">What I've Built</h2>
        
        <div className="space-y-8 overflow-y-auto pr-4" style={{ maxHeight: '60vh' }}>
          
          {/* Project 1 */}
          <div className="border border-[rgba(106,13,173,0.2)] bg-black/40 p-6 hover:border-[rgba(106,13,173,0.5)] transition-colors">
            <h3 className="font-['Cinzel'] text-2xl mb-2">Project Alpha</h3>
            <p className="font-['Rajdhani'] text-gray-400 mb-4 text-lg">A full-stack web app</p>
            <div className="flex gap-2 mb-6">
              <TechPill>React</TechPill>
              <TechPill>Node.js</TechPill>
              <TechPill>MongoDB</TechPill>
            </div>
            <div className="flex gap-4">
              <button className="px-4 py-2 border border-purple-500 text-white font-['Rajdhani'] uppercase tracking-wider text-sm hover:bg-purple-600 transition-colors hoverable shadow-[0_0_0_rgba(106,13,173,0)] hover:shadow-[0_0_20px_rgba(106,13,173,0.5)]">
                Live &rarr;
              </button>
              <button className="px-4 py-2 border border-gray-600 text-white font-['Rajdhani'] uppercase tracking-wider text-sm hover:border-purple-500 hover:bg-purple-900/30 transition-colors hoverable shadow-[0_0_0_rgba(106,13,173,0)] hover:shadow-[0_0_20px_rgba(106,13,173,0.5)]">
                GitHub &rarr;
              </button>
            </div>
          </div>

          {/* Project 2 */}
          <div className="border border-[rgba(106,13,173,0.2)] bg-black/40 p-6 hover:border-[rgba(106,13,173,0.5)] transition-colors">
            <h3 className="font-['Cinzel'] text-2xl mb-2">3D Showcase</h3>
            <p className="font-['Rajdhani'] text-gray-400 mb-4 text-lg">Interactive 3D portfolio piece</p>
            <div className="flex gap-2 mb-6 flex-wrap">
              <TechPill>Three.js</TechPill>
              <TechPill>GSAP</TechPill>
              <TechPill>WebGL</TechPill>
            </div>
            <div className="flex gap-4">
              <button className="px-4 py-2 border border-purple-500 text-white font-['Rajdhani'] uppercase tracking-wider text-sm hover:bg-purple-600 transition-colors hoverable shadow-[0_0_0_rgba(106,13,173,0)] hover:shadow-[0_0_20px_rgba(106,13,173,0.5)]">
                Live &rarr;
              </button>
              <button className="px-4 py-2 border border-gray-600 text-white font-['Rajdhani'] uppercase tracking-wider text-sm hover:border-purple-500 hover:bg-purple-900/30 transition-colors hoverable shadow-[0_0_0_rgba(106,13,173,0)] hover:shadow-[0_0_20px_rgba(106,13,173,0.5)]">
                GitHub &rarr;
              </button>
            </div>
          </div>

          {/* Project 3 */}
          <div className="border border-[rgba(106,13,173,0.2)] bg-black/40 p-6 hover:border-[rgba(106,13,173,0.5)] transition-colors">
            <h3 className="font-['Cinzel'] text-2xl mb-2">API Engine</h3>
            <p className="font-['Rajdhani'] text-gray-400 mb-4 text-lg">REST API with auth</p>
            <div className="flex gap-2 mb-6 flex-wrap">
              <TechPill>Node.js</TechPill>
              <TechPill>Express</TechPill>
              <TechPill>PostgreSQL</TechPill>
            </div>
            <div className="flex gap-4">
              <button className="px-4 py-2 border border-purple-500 text-white font-['Rajdhani'] uppercase tracking-wider text-sm hover:bg-purple-600 transition-colors hoverable shadow-[0_0_0_rgba(106,13,173,0)] hover:shadow-[0_0_20px_rgba(106,13,173,0.5)]">
                Live &rarr;
              </button>
              <button className="px-4 py-2 border border-gray-600 text-white font-['Rajdhani'] uppercase tracking-wider text-sm hover:border-purple-500 hover:bg-purple-900/30 transition-colors hoverable shadow-[0_0_0_rgba(106,13,173,0)] hover:shadow-[0_0_20px_rgba(106,13,173,0.5)]">
                GitHub &rarr;
              </button>
            </div>
          </div>

        </div>
        
        {/* Bottom separator line */}
        <div className="absolute bottom-0 left-0 w-full h-[1px] bg-[rgba(106,13,173,0.4)]" />
      </div>
    </div>
  );
}
