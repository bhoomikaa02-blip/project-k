import React, { useEffect, useRef } from 'react';

export default function ScrollProgress() {
  const barRef = useRef(null);
  const dotRefs = useRef([]);

  useEffect(() => {
    const handleScroll = () => {
      // Calculate scroll percentage
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;
      const progress = totalScroll > 0 ? (currentScroll / totalScroll) * 100 : 0;
      
      if (barRef.current) {
        barRef.current.style.height = `${progress}%`;
      }

      // Update dots
      const sectionIndex = Math.round((currentScroll / totalScroll) * 4); // 5 sections total (0 to 4)
      dotRefs.current.forEach((dot, index) => {
        if (!dot) return;
        if (index === sectionIndex) {
          dot.style.backgroundColor = '#6a0dad';
          dot.style.boxShadow = '0 0 10px #6a0dad';
        } else {
          dot.style.backgroundColor = 'rgba(106,13,173,0.3)';
          dot.style.boxShadow = 'none';
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Trigger once on mount
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed right-0 top-0 w-[3px] h-screen bg-[rgba(106,13,173,0.15)] z-50 pointer-events-none hidden md:block">
      <div 
        ref={barRef} 
        className="w-full bg-[#6a0dad] transition-all duration-100 ease-out" 
        style={{ height: '0%' }} 
      />
      
      {/* 5 Dots evenly spaced */}
      <div className="absolute top-0 right-0 h-full w-full flex flex-col justify-between py-[10vh]">
        {[0, 1, 2, 3, 4].map((i) => (
          <div 
            key={i}
            ref={el => dotRefs.current[i] = el}
            className="w-[7px] h-[7px] rounded-full bg-[rgba(106,13,173,0.3)] transition-colors duration-300 relative right-[2px]"
          />
        ))}
      </div>
    </div>
  );
}
