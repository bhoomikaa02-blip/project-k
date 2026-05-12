import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function CustomCursor() {
  const outerRef = useRef(null);
  const innerRef = useRef(null);

  useEffect(() => {
    // Check if touch device, don't show custom cursor
    if (window.innerWidth < 768 || 'ontouchstart' in window) return;

    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const outerPos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      
      // Instantly move inner dot
      gsap.set(innerRef.current, { x: mouse.x, y: mouse.y });
    };

    // Use GSAP ticker for lerping the outer ring
    const updateOuter = () => {
      outerPos.x += (mouse.x - outerPos.x) * 0.1;
      outerPos.y += (mouse.y - outerPos.y) * 0.1;
      gsap.set(outerRef.current, { x: outerPos.x, y: outerPos.y });
    };
    
    gsap.ticker.add(updateOuter);
    window.addEventListener('mousemove', handleMouseMove);

    // Hover effects
    const handleMouseOver = (e) => {
      if (e.target.closest('.hoverable')) {
        gsap.to(outerRef.current, {
          scale: 2,
          backgroundColor: 'rgba(106,13,173,0.2)',
          duration: 0.3
        });
      }
    };
    
    const handleMouseOut = (e) => {
      if (e.target.closest('.hoverable')) {
        gsap.to(outerRef.current, {
          scale: 1,
          backgroundColor: 'transparent',
          duration: 0.3
        });
      }
    };

    const handleMouseDown = () => {
      gsap.to(outerRef.current, { scale: 0.8, duration: 0.1 });
    };
    
    const handleMouseUp = () => {
      gsap.to(outerRef.current, { scale: 1, duration: 0.1 });
    };

    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('mouseout', handleMouseOut);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mouseout', handleMouseOut);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      gsap.ticker.remove(updateOuter);
    };
  }, []);

  if (typeof window !== 'undefined' && (window.innerWidth < 768 || 'ontouchstart' in window)) return null;

  return (
    <>
      <div 
        ref={outerRef}
        className="fixed top-0 left-0 w-10 h-10 border border-[rgba(106,13,173,0.6)] rounded-full pointer-events-none z-[9999] -ml-5 -mt-5"
      />
      <div 
        ref={innerRef}
        className="fixed top-0 left-0 w-[6px] h-[6px] bg-[#6a0dad] rounded-full pointer-events-none z-[9999] -ml-[3px] -mt-[3px]"
      />
    </>
  );
}
