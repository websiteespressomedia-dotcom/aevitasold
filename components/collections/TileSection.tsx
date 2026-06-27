"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function TileSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  const grid1Ref = useRef<HTMLDivElement>(null);
  const grid2Ref = useRef<HTMLDivElement>(null);

  const g1_imgLeft = useRef<HTMLDivElement>(null);
  const g1_imgRight = useRef<HTMLDivElement>(null);
  const g2_imgLeft = useRef<HTMLDivElement>(null);
  const g2_imgRight = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    const mm = gsap.matchMedia();

    mm.add({
      isDesktop: "(min-width: 768px)",
      isMobile: "(max-width: 767px)",
    }, (context) => {
      // @ts-expect-error: conditions are dynamic
      const { isMobile } = context.conditions;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=400%", // Increased slightly to give the exit animation room
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // --- INITIAL SETUP ---
      gsap.set([grid1Ref.current, grid2Ref.current], { y: "115vh" }); // Start slightly lower
      
      gsap.set([g1_imgLeft.current, g2_imgLeft.current], { x: isMobile ? "45%" : "80%" });
      gsap.set([g1_imgRight.current, g2_imgRight.current], { x: isMobile ? "-45%" : "-80%" });
      
      gsap.set(textRef.current, { opacity: 0, scale: isMobile ? 0.8 : 1.2 });

      // --- GRID 1 ANIMATION ---
      tl.to(grid1Ref.current, {
        y: isMobile ? "22vh" : "25vh",
        duration: 2.5,
        ease: "power2.out",
      }, 0)
      .to(g1_imgLeft.current, { x: "0%", duration: 2.5, ease: "power1.inOut" }, 0)
      .to(g1_imgRight.current, { x: "0%", duration: 2.5, ease: "power1.inOut" }, 0)
      .to(grid1Ref.current, {
        y: "-130vh", // Deep exit to clear screen
        duration: 2,
        ease: "power2.in",
      }, 3);

      // --- GRID 2 ANIMATION (Overlap adjusted) ---
      // We start this at 3.5 so it begins rising while Grid 1 is halfway through exiting
      tl.to(grid2Ref.current, {
        y: isMobile ? "22vh" : "25vh",
        duration: 2.5,
        ease: "power2.out",
      }, 3.5)
      .to(g2_imgLeft.current, { x: "0%", duration: 2.5, ease: "power1.inOut" }, 3.5)
      .to(g2_imgRight.current, { x: "0%", duration: 2.5, ease: "power1.inOut" }, 3.5)
      .to(grid2Ref.current, {
        y: "-130vh", // Deep exit
        duration: 2,
        ease: "power2.in",
      }, 6.5); // Grid 2 now finishes well before the 400% scroll ends

      // VIDEO & TEXT ANIMATION
      tl.fromTo(videoRef.current, 
        { scale: isMobile ? 0.8 : 1, opacity: 0.8 }, 
        { scale: isMobile ? 0.55 : 0.7, opacity: 0.3, duration: isMobile ? 6 : 10, ease: "none" }, 0);

      tl.to(textRef.current, {
        opacity: 1,
        scale: 1,
        duration: 2,
        ease: "power2.out",
      }, 0);
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative z-0 h-screen w-full bg-black flex items-center justify-center overflow-hidden">
      
      {/* VIDEO */}
      <div ref={videoRef} className="absolute z-0 w-[95vw] md:w-[50vw] h-[55vh] md:h-[65vh] overflow-hidden rounded-xl bg-zinc-900 shadow-2xl border border-white/5">
        <video autoPlay muted loop playsInline className="w-full h-full object-cover opacity-60">
          <source src="/videos/tile-section-vid.mp4" type="video/mp4" />
        </video>
      </div>

      <div ref={textRef} className="absolute z-20 text-center pointer-events-none select-none">
        <h2 className="text-white text-4xl md:text-7xl font-bold tracking-tighter uppercase italic leading-tight">
          Premium <br className="md:hidden" /> Collections
        </h2>
        <p className="text-white/60 text-[10px] md:text-xl mt-3 font-light tracking-[0.4em] uppercase">
          Crafted for Elegance
        </p>
      </div>

      {/* GRID 1 */}
      <div ref={grid1Ref} className="absolute z-10 w-full max-w-[95vw] md:max-w-[80vw] left-1/2 -translate-x-1/2 flex justify-between items-center pointer-events-none px-4">
        <div ref={g1_imgLeft} className="relative w-[115px] h-[230px] md:w-[220px] md:h-[420px] mb-20 md:mb-40 shadow-2xl rounded-md bg-zinc-950/40 backdrop-blur-sm border border-white/20 flex flex-col items-center justify-center p-4">
          <div className="absolute inset-1 border border-white/5 rounded pointer-events-none" />
          <div className="absolute top-0 left-0 w-2.5 h-2.5 border-t border-l border-orange-500/80" />
          <div className="absolute top-0 right-0 w-2.5 h-2.5 border-t border-r border-orange-500/80" />
          <div className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b border-l border-orange-500/80" />
          <div className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b border-r border-orange-500/80" />

          <span className="text-[7px] md:text-[10px] tracking-[0.2em] text-zinc-500 uppercase font-bold mb-1 md:mb-2 text-center">Dimensions</span>
          <span className="text-sm md:text-2xl font-serif text-white tracking-tight font-medium text-center">800x1600</span>
          <span className="text-[7px] md:text-[9px] text-orange-500/80 mt-0.5 md:mt-1 font-semibold tracking-widest text-center">MM</span>
        </div>
        <div ref={g1_imgRight} className="relative w-[115px] h-[290px] md:w-[220px] md:h-[560px] mt-20 md:mt-40 shadow-2xl rounded-md bg-zinc-950/40 backdrop-blur-sm border border-white/20 flex flex-col items-center justify-center p-4">
          <div className="absolute inset-1 border border-white/5 rounded pointer-events-none" />
          <div className="absolute top-0 left-0 w-2.5 h-2.5 border-t border-l border-orange-500/80" />
          <div className="absolute top-0 right-0 w-2.5 h-2.5 border-t border-r border-orange-500/80" />
          <div className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b border-l border-orange-500/80" />
          <div className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b border-r border-orange-500/80" />

          <span className="text-[7px] md:text-[10px] tracking-[0.2em] text-zinc-500 uppercase font-bold mb-1 md:mb-2 text-center">Dimensions</span>
          <span className="text-sm md:text-2xl font-serif text-white tracking-tight font-medium text-center">800x2400</span>
          <span className="text-[7px] md:text-[9px] text-orange-500/80 mt-0.5 md:mt-1 font-semibold tracking-widest text-center">MM</span>
        </div>
      </div>

      {/* GRID 2 */}
      <div ref={grid2Ref} className="absolute z-10 w-full max-w-[95vw] md:max-w-[80vw] left-1/2 -translate-x-1/2 flex justify-between items-center pointer-events-none px-4">
        <div ref={g2_imgLeft} className="relative w-[105px] h-[190px] md:w-[190px] md:h-[340px] mb-20 md:mb-40 shadow-2xl rounded-md bg-zinc-950/40 backdrop-blur-sm border border-white/20 flex flex-col items-center justify-center p-4">
          <div className="absolute inset-1 border border-white/5 rounded pointer-events-none" />
          <div className="absolute top-0 left-0 w-2.5 h-2.5 border-t border-l border-orange-500/80" />
          <div className="absolute top-0 right-0 w-2.5 h-2.5 border-t border-r border-orange-500/80" />
          <div className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b border-l border-orange-500/80" />
          <div className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b border-r border-orange-500/80" />

          <span className="text-[7px] md:text-[10px] tracking-[0.2em] text-zinc-500 uppercase font-bold mb-1 md:mb-2 text-center">Dimensions</span>
          <span className="text-sm md:text-2xl font-serif text-white tracking-tight font-medium text-center">600x1200</span>
          <span className="text-[7px] md:text-[9px] text-orange-500/80 mt-0.5 md:mt-1 font-semibold tracking-widest text-center">MM</span>
        </div>
        <div ref={g2_imgRight} className="relative w-[135px] h-[250px] md:w-[250px] md:h-[440px] mt-20 md:mt-40 shadow-2xl rounded-md bg-zinc-950/40 backdrop-blur-sm border border-white/20 flex flex-col items-center justify-center p-4">
          <div className="absolute inset-1 border border-white/5 rounded pointer-events-none" />
          <div className="absolute top-0 left-0 w-2.5 h-2.5 border-t border-l border-orange-500/80" />
          <div className="absolute top-0 right-0 w-2.5 h-2.5 border-t border-r border-orange-500/80" />
          <div className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b border-l border-orange-500/80" />
          <div className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b border-r border-orange-500/80" />

          <span className="text-[7px] md:text-[10px] tracking-[0.2em] text-zinc-500 uppercase font-bold mb-1 md:mb-2 text-center">Dimensions</span>
          <span className="text-sm md:text-2xl font-serif text-white tracking-tight font-medium text-center">1200x1800</span>
          <span className="text-[7px] md:text-[9px] text-orange-500/80 mt-0.5 md:mt-1 font-semibold tracking-widest text-center">MM</span>
        </div>
      </div>
    </section>
  );
}