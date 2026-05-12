import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { playWhoosh } from '../hooks/useSound';

gsap.registerPlugin(ScrollTrigger);

export default function Skills() {
  const panelRef = useRef(null);

  useEffect(() => {
    const isMobile = window.innerWidth < 768;

    gsap.fromTo(panelRef.current,
      { x: isMobile ? "0vw" : "100vw", opacity: 0 },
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

  const SkillPill = ({ children }) => (
    <span className="inline-block px-4 py-2 bg-[rgba(106,13,173,0.2)] border border-[rgba(106,13,173,0.4)] text-white font-['Rajdhani'] rounded-[4px] hover:bg-[rgba(106,13,173,0.5)] hover:scale-105 transition-all duration-300 cursor-default hoverable">
      {children}
    </span>
  );

  return (
    <div className="w-full h-full flex items-center justify-end relative">
      <div 
        ref={panelRef}
        className="absolute md:right-0 md:w-[38vw] w-[90vw] right-[5vw] md:min-h-[80vh] min-h-[60vh] bg-black/75 backdrop-blur-[16px] md:border-l border-l-[rgba(106,13,173,0.3)] md:border-y-0 border border-[rgba(106,13,173,0.3)] p-8 md:p-16 text-white z-20 flex flex-col justify-center"
      >
        <span className="text-purple-500 font-['Rajdhani'] uppercase tracking-widest text-sm mb-4 block">
          // SKILLS
        </span>
        <h2 className="font-['Cinzel'] text-4xl mb-8">What I Know</h2>
        
        <div className="space-y-8">
          <div>
            <h3 className="text-gray-400 mb-3 text-sm uppercase tracking-widest font-['Rajdhani']">Frontend</h3>
            <div className="flex flex-wrap gap-3">
              <SkillPill>React</SkillPill>
              <SkillPill>JavaScript</SkillPill>
              <SkillPill>HTML/CSS</SkillPill>
              <SkillPill>TypeScript</SkillPill>
            </div>
          </div>
          
          <div>
            <h3 className="text-gray-400 mb-3 text-sm uppercase tracking-widest font-['Rajdhani']">3D & Animation</h3>
            <div className="flex flex-wrap gap-3">
              <SkillPill>Three.js</SkillPill>
              <SkillPill>React Three Fiber</SkillPill>
              <SkillPill>GSAP</SkillPill>
              <SkillPill>WebGL</SkillPill>
            </div>
          </div>

          <div>
            <h3 className="text-gray-400 mb-3 text-sm uppercase tracking-widest font-['Rajdhani']">Backend</h3>
            <div className="flex flex-wrap gap-3">
              <SkillPill>Node.js</SkillPill>
              <SkillPill>PostgreSQL</SkillPill>
              <SkillPill>MongoDB</SkillPill>
            </div>
          </div>

          <div>
            <h3 className="text-gray-400 mb-3 text-sm uppercase tracking-widest font-['Rajdhani']">Tools</h3>
            <div className="flex flex-wrap gap-3">
              <SkillPill>Git</SkillPill>
              <SkillPill>Figma</SkillPill>
              <SkillPill>VS Code</SkillPill>
            </div>
          </div>
        </div>
        
        {/* Bottom separator line */}
        <div className="absolute bottom-0 left-0 w-full h-[1px] bg-[rgba(106,13,173,0.4)]" />
      </div>
    </div>
  );
}
