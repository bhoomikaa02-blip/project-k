import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Hero() {
  const nameRef = useRef(null);
  const subtitleRef = useRef(null);
  const taglineRef = useRef(null);

  useEffect(() => {
    if (!nameRef.current) return;

    const ctx = gsap.context(() => {
      // Glitch flicker effect on name
      gsap.fromTo(nameRef.current, 
        { opacity: 0 },
        { 
          opacity: 1, 
          duration: 0.05,
          repeat: 8,
          yoyo: true,
          ease: "none",
          onComplete: () => {
            if (nameRef.current) gsap.set(nameRef.current, { opacity: 1 });
            // Fade up animations for subtitle and tagline
            if (subtitleRef.current) gsap.fromTo(subtitleRef.current, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power3.out' });
            if (taglineRef.current) gsap.fromTo(taglineRef.current, { y: 40, opacity: 0 }, { y: 0, opacity: 1, delay: 0.2, duration: 1, ease: 'power3.out' });
          }
        }
      );
      gsap.fromTo(nameRef.current, { y: 40 }, { y: 0, duration: 0.4, ease: 'power3.out' });
    });

    return () => ctx.revert(); // Cleanup GSAP context
  }, []);

  return (
    <div className="absolute top-0 left-0 w-full h-full flex flex-col items-center justify-center pointer-events-none px-4 text-center z-20">
      <div className="pointer-events-auto">
        <h1 ref={nameRef} className="font-['Cinzel'] text-white text-5xl md:text-8xl lg:text-9xl font-bold mb-4 uppercase tracking-[0.15em] text-shadow-glow">
          KRISH
        </h1>
        <h2 ref={subtitleRef} className="font-['Rajdhani'] text-2xl md:text-3xl text-red-600 tracking-[0.2em] mb-6">
          FULL STACK DEVELOPER & 3D ARTIST
        </h2>
        <p ref={taglineRef} className="text-gray-400 italic text-lg md:text-xl font-light">
          "I build things that move."
        </p>
      </div>
    </div>
  );
}
