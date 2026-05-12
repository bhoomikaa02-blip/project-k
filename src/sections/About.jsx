import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { playWhoosh } from '../hooks/useSound';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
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

  return (
    <div className="w-full h-full flex items-center relative">
      <div 
        ref={panelRef}
        className="absolute md:left-0 md:w-[38vw] w-[90vw] left-[5vw] md:min-h-[80vh] min-h-[60vh] bg-black/75 backdrop-blur-[16px] md:border-r border-r-0 border-[rgba(106,13,173,0.3)] md:border-y-0 border border-[rgba(106,13,173,0.3)] p-8 md:p-16 text-white z-20 flex flex-col justify-center"
      >
        <span className="text-purple-500 font-['Rajdhani'] uppercase tracking-widest text-sm mb-4 block">
          // ABOUT
        </span>
        <h2 className="font-['Cinzel'] text-4xl mb-8">Who I Am</h2>
        
        <p className="text-gray-300 mb-6 leading-relaxed text-lg">
          I am a passionate full-stack developer who loves blending robust backend architecture with immersive 3D frontend experiences. I strive to build applications that don't just work well, but feel alive.
        </p>
        
        <div className="mt-12 space-y-4">
          <div>
            <span className="text-purple-400 uppercase tracking-widest text-xs block mb-1">Inspired By</span>
            <span className="text-gray-300 font-['Rajdhani'] text-lg">Bruno Simon, Solo Leveling, Creative Dev Community</span>
          </div>
          <div>
            <span className="text-purple-400 uppercase tracking-widest text-xs block mb-1">Currently</span>
            <span className="text-green-400 font-['Rajdhani'] text-lg">Open to opportunities</span>
          </div>
        </div>
        
        {/* Bottom separator line */}
        <div className="absolute bottom-0 left-0 w-full h-[1px] bg-[rgba(106,13,173,0.4)]" />
      </div>
    </div>
  );
}
