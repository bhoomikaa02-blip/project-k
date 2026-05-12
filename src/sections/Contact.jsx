import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { playWhoosh } from '../hooks/useSound';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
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

  const SocialLink = ({ icon, label, href }) => (
    <a 
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="block w-full py-4 border-b border-[rgba(106,13,173,0.4)] text-gray-300 font-['Rajdhani'] text-xl hover:text-purple-400 hover:translate-x-2 hover:border-purple-500 transition-all duration-300 hoverable flex items-center gap-4"
    >
      <span className="text-2xl">{icon}</span>
      {label}
    </a>
  );

  return (
    <div className="w-full h-full flex items-center justify-end relative">
      <div 
        ref={panelRef}
        className="absolute md:right-0 md:w-[38vw] w-[90vw] right-[5vw] md:min-h-[80vh] min-h-[60vh] bg-black/75 backdrop-blur-[16px] md:border-l border-l-[rgba(106,13,173,0.3)] md:border-y-0 border border-[rgba(106,13,173,0.3)] p-8 md:p-16 text-white z-20 flex flex-col justify-center"
      >
        <span className="text-purple-500 font-['Rajdhani'] uppercase tracking-widest text-sm mb-4 block">
          // CONTACT
        </span>
        <h2 className="font-['Cinzel'] text-4xl mb-4">Let's Work Together</h2>
        <p className="text-gray-400 font-['Rajdhani'] text-lg mb-12">
          Open to freelance, collabs, and full-time roles.
        </p>
        
        <div className="space-y-2 mb-16">
          <SocialLink icon="📧" label="Email" href="mailto:krish@example.com" />
          <SocialLink icon="🐙" label="GitHub" href="https://github.com/krish" />
          <SocialLink icon="💼" label="LinkedIn" href="https://linkedin.com/in/krish" />
          <SocialLink icon="🐦" label="Twitter/X" href="https://x.com/krish" />
        </div>

        <div className="mt-auto pt-8">
          <p className="text-gray-500 text-sm font-['Rajdhani'] uppercase tracking-widest">
            © 2026 KRISH
          </p>
        </div>
        
        {/* Bottom separator line */}
        <div className="absolute bottom-0 left-0 w-full h-[1px] bg-[rgba(106,13,173,0.4)]" />
      </div>
    </div>
  );
}
