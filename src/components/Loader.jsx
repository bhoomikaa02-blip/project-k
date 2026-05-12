import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Howl } from 'howler';
import { startAmbient } from '../hooks/useSound';

const slashSound = new Howl({ src: ['/sounds/slash.mp3'], volume: 0.8 });

export default function Loader({ onComplete }) {
  const [soundEnabled, setSoundEnabled] = useState(false);
  const topRef = useRef(null);
  const bottomRef = useRef(null);
  const progressRef = useRef(null);
  const textRef = useRef(null);
  const loaderRef = useRef(null);

  useEffect(() => {
    if (!soundEnabled) return;

    const ctx = gsap.context(() => {
      // Loader sequence
      const tl = gsap.timeline();

      // Fill progress bar over 2 seconds
      tl.to(progressRef.current, {
        width: '100%',
        duration: 2,
        ease: 'linear',
        onComplete: () => {
          // Play slash sound
          slashSound.play();
        }
      });

      // Screen split
      tl.to(topRef.current, {
        y: '-100vh',
        duration: 0.7,
        ease: 'power4.in'
      }, '+=0.1'); // slight delay after sound

      tl.to(bottomRef.current, {
        y: '100vh',
        duration: 0.7,
        ease: 'power4.in'
      }, '<'); // Play at the same time as the top split

      // Hide the loader container
      tl.to(loaderRef.current, {
        display: 'none',
        duration: 0.1,
        onComplete: () => {
          if (onComplete) onComplete();
        }
      });
    });

    return () => ctx.revert();
  }, [soundEnabled, onComplete]);

  return (
    <div ref={loaderRef} className="fixed inset-0 z-[999] flex flex-col items-center justify-center bg-black">
      {/* Split Screens */}
      <div 
        ref={topRef} 
        className="fixed top-0 left-0 w-full h-1/2 bg-black z-[998]"
        style={{ borderBottom: '1px solid rgba(106,13,173,0.3)' }}
      />
      <div 
        ref={bottomRef} 
        className="fixed bottom-0 left-0 w-full h-1/2 bg-black z-[998]"
        style={{ borderTop: '1px solid rgba(106,13,173,0.3)' }}
      />

      <div className="z-[1000] flex flex-col items-center">
        {!soundEnabled ? (
          <button 
            onClick={() => {
              setSoundEnabled(true);
              startAmbient();
            }}
            className="px-6 py-3 border border-purple-600 text-purple-400 font-['Rajdhani'] uppercase tracking-widest hover:bg-purple-900/30 transition-colors hoverable"
          >
            Click to Enable Sound
          </button>
        ) : (
          <>
            <h1 ref={textRef} className="text-white text-3xl md:text-5xl tracking-[0.3em] font-['Cinzel'] mb-8">
              LOADING THE SCENE
            </h1>
            <div className="w-64 md:w-96 h-[2px] bg-gray-800 relative overflow-hidden">
              <div 
                ref={progressRef}
                className="absolute top-0 left-0 h-full bg-purple-600 w-0"
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
