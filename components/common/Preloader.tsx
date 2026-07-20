"use client";

import React, { useEffect, useState, useRef } from 'react';
import gsap from 'gsap';

interface PreloaderProps {
  onReadyToReveal: () => void;
  onComplete: () => void;
}

export default function Preloader({ onReadyToReveal, onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Lock scrolling while preloader is active
    document.body.style.overflow = "hidden";

    let currentProgress = 0;
    
    // 1. Simulate fast network progress up to 80%
    const fakeProgress = setInterval(() => {
      currentProgress += Math.random() * 12;
      if (currentProgress > 80) {
        currentProgress = 80;
        clearInterval(fakeProgress);
      }
      setProgress(Math.floor(currentProgress));
    }, 150);

    const completeLoading = () => {
      clearInterval(fakeProgress);
      
      // 2. Animate progress from 80% to 100% smoothly
      gsap.to({ val: currentProgress }, {
        val: 100,
        duration: 0.8,
        ease: "power2.out",
        onUpdate: function() {
          setProgress(Math.floor(this.targets()[0].val));
        },
        onComplete: () => {
          // Tell Homepage that we are at 100% and about to reveal
          onReadyToReveal();

          // 3. Cinematic Exit Animation
          const tl = gsap.timeline({
            onComplete: onComplete // Tells parent to unmount
          });
          
          tl.to(textRef.current, { y: -20, opacity: 0, duration: 0.4, ease: "power3.in" })
            .to(barRef.current, { scaleX: 0, opacity: 0, duration: 0.6, transformOrigin: "right", ease: "power3.inOut" }, "<0.1")
            .to(containerRef.current, { yPercent: -100, duration: 1.2, ease: "power4.inOut" }, "-=0.1");
        }
      });
    };

    // 4. Check if the page (including massive images) has completely loaded
    if (document.readyState === 'complete') {
      setTimeout(completeLoading, 500);
    } else {
      window.addEventListener('load', completeLoading);
      return () => {
        window.removeEventListener('load', completeLoading);
        clearInterval(fakeProgress);
      };
    }
    
    return () => {
      document.body.style.overflow = "auto";
      clearInterval(fakeProgress);
    };
  }, [onReadyToReveal, onComplete]);

  // Sync GSAP bar width with React state progress
  useEffect(() => {
    if (barRef.current) {
      gsap.to(barRef.current, { scaleX: progress / 100, duration: 0.2, ease: "none" });
    }
  }, [progress]);

  return (
    <div ref={containerRef} className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#111111] overflow-hidden">
      
      <div className="relative z-10 flex flex-col items-center justify-center w-full max-w-sm sm:max-w-md px-8">
        
        <div ref={textRef} className="text-white/50 text-xs sm:text-sm tracking-[0.4em] uppercase mb-8 font-medium">
          Aevitas Ceramics
        </div>

        {/* Progress Bar Container */}
        <div className="w-full h-[1px] bg-white/20 relative overflow-hidden">
          <div 
            ref={barRef} 
            className="absolute top-0 left-0 h-full w-full bg-white origin-left scale-x-0"
          />
        </div>
        
      </div>
    </div>
  );
}
