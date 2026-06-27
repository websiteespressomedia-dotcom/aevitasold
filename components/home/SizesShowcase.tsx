"use client";

import { useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const SIZES_DATA = [
  { 
    size: "800x1600", 
    w: 180, h: 360, 
    img: "/images/products/1200x1800/Liso/CARRARA%20DELCICATO_F1.jpg.jpg" 
  },
  { 
    size: "800x2400", 
    w: 180, h: 540, 
    img: "/images/products/1200x1800/Carving/ADLINE%20STATUARIO.jpg" 
  },
  { 
    size: "600x1200", 
    w: 135, h: 270, 
    img: "/images/products/1200x1800/Highglossy/CRYSTAL%20GOLD_F3.jpg.jpg" 
  },
  { 
    size: "1200x1800", 
    w: 270, h: 405, 
    img: "/images/products/1200x1800/Liso%2BCarving/ASH%20FORD%20TUNISIA_F1.jpg.jpg" 
  },
];

export default function SizeShowcase() {
  const containerRef = useRef<HTMLElement>(null);
  const tilesRef = useRef<(HTMLDivElement | null)[]>([]);

  const setTileRef = (el: HTMLDivElement | null, index: number) => {
    tilesRef.current[index] = el;
  };

  useEffect(() => {
    // Safely register plugin on the client-side
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Clear any previous inline styles just in case
      gsap.set(tilesRef.current, { clearProps: "all" });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",   // Only trigger when the section fully covers the screen
          end: "+=250%",      // Increased scroll distance dramatically to make the animation much slower
          scrub: 2.5,         // Increased inertia for a heavier, slower, and smoother feel
          pin: true,          // Locks the section in place while the spin entrance happens
        }
      });

      // Animate tiles completely bulletproof using fromTo
      tl.fromTo(tilesRef.current, 
        {
          transformPerspective: 1500, // Fixes CSS 3D flattening from overflow-x-auto!
          x: -600,        // Comes from the far left
          z: -1000,       // Comes from far away back in deep space
          rotationY: 180, // Rotated 180 degrees (spin)
          opacity: 0,
          scale: 0.8,
        },
        {
          transformPerspective: 1500,
          x: 0,
          z: 0,
          rotationY: 0,
          opacity: 1,
          scale: 1,
          transformOrigin: "center center",
          ease: "power2.out",
          stagger: 0.35, // Increased stagger so each tile comes in more slowly after the other
        }
      );

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-20 md:py-32 w-full min-h-screen flex flex-col justify-center relative font-sans bg-[#EDE7DF] overflow-hidden">
      
      {/* Decorative leaf shadow / abstract circle */}
      <div className="absolute top-0 right-0 w-[800px] 2xl:w-[1200px] h-[800px] 2xl:h-[1200px] rounded-full border-[1px] border-[#362C26]/5 -translate-y-1/2 translate-x-1/4 pointer-events-none"></div>

      <div className="w-full max-w-[1440px] 2xl:max-w-[2200px] mx-auto px-6 md:px-12 2xl:px-24 flex flex-col lg:flex-row items-start justify-between z-10 gap-10">
        
        {/* LEFT COLUMN: TEXT */}
        <div className="w-full lg:w-1/3 xl:w-1/4 flex flex-col items-start justify-start mb-10 lg:mb-0 lg:mt-12 2xl:mt-24 shrink-0">
          
          <div className="flex flex-col items-start gap-3 2xl:gap-5 mb-8 2xl:mb-12">
            <span className="text-[10px] md:text-[11px] 2xl:text-[14px] uppercase tracking-[0.25em] font-bold text-[#A87B5D]">
              Dimensions
            </span>
            <div className="w-12 2xl:w-16 h-[1.5px] 2xl:h-[2px] bg-[#A87B5D]"></div>
          </div>

          <h2 className="text-5xl md:text-7xl 2xl:text-[7.5rem] font-serif text-[#362C26] tracking-tight mb-6 2xl:mb-10 leading-tight">
            Available <span className="text-[#A87B5D] italic font-normal">Sizes</span>
          </h2>
          
          <p className="text-[#362C26]/80 text-base md:text-lg 2xl:text-2xl font-medium leading-relaxed max-w-sm 2xl:max-w-xl mb-12 2xl:mb-16">
            Curated sizes to bring your vision to life.
          </p>

          <Link href="/collections" className="flex items-center gap-3 2xl:gap-5 group">
            <div className="flex flex-col">
              <span className="text-[10px] 2xl:text-[13px] font-bold uppercase tracking-widest text-[#A87B5D] group-hover:text-[#362C26] transition-colors pb-1">
                VIEW COLLECTION
              </span>
              <div className="w-full h-[1.5px] 2xl:h-[2px] bg-[#A87B5D] group-hover:bg-[#362C26] transition-colors"></div>
            </div>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-[#A87B5D] group-hover:text-[#362C26] transition-colors group-hover:translate-x-1 2xl:w-6 2xl:h-6"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </Link>

        </div>

        {/* RIGHT COLUMN: TILES */}
        <div 
          className="w-full lg:flex-1 flex items-end justify-start gap-6 md:gap-10 2xl:gap-16 overflow-x-auto pb-10 lg:mt-24 2xl:mt-32 snap-x [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
          style={{ perspective: "1200px", transformStyle: "preserve-3d" }}
        >
          {SIZES_DATA.map((item, i) => (
            <div 
              key={i} 
              ref={(el) => setTileRef(el, i)}
              className={`flex flex-col items-center cursor-pointer shrink-0 snap-center pt-8 2xl:pt-12 ${i === 0 ? 'lg:ml-auto' : ''}`}
              style={{ transformStyle: "preserve-3d" }}
            >
              <Link href={`/collections?size=${item.size}#product-listing`} className="relative flex flex-col items-center group">
                {/* Static Tile Container */}
                <div 
                  className="relative bg-[#D9D1C7] shadow-[0_20px_40px_-15px_rgba(0,0,0,0.2)] rounded-[2px] overflow-hidden group-hover:-translate-y-4 transition-transform duration-500"
                  style={{ 
                    width: `clamp(${item.w}px, ${(item.w / 1440) * 100}vw, ${item.w * 1.8}px)`, 
                    height: `clamp(${item.h}px, ${(item.h / 1440) * 100}vw, ${item.h * 1.8}px)`,
                  }}
                >
                  <Image src={item.img} alt={item.size} fill className="object-cover" />
                </div>

                {/* Shadow on the floor */}
                <div className="w-[80%] h-3 2xl:h-4 bg-black/20 blur-[8px] 2xl:blur-[12px] rounded-[100%] mt-6 2xl:mt-8 transition-all duration-500 group-hover:w-[95%] group-hover:blur-[14px] group-hover:opacity-30"></div>
              </Link>

              {/* Label under tile */}
              <div className="mt-6 2xl:mt-10 flex flex-col items-center">
                <div className="flex items-center gap-3 2xl:gap-4 mb-3 2xl:mb-5 text-[#A87B5D]">
                  <div className="w-5 2xl:w-8 h-[1.5px] 2xl:h-[2px] bg-current opacity-60"></div>
                  <div className="w-1.5 h-1.5 2xl:w-2 2xl:h-2 rounded-full bg-current"></div>
                  <div className="w-5 2xl:w-8 h-[1.5px] 2xl:h-[2px] bg-current opacity-60"></div>
                </div>
                <span className="text-sm md:text-[15px] 2xl:text-[22px] font-serif text-[#362C26] tracking-wide">
                  {item.size} mm
                </span>
              </div>
            </div>
          ))}

          {/* Spacer to allow scrolling perfectly past the last tile, ensuring its hover hitbox is never clipped by the edge */}
          <div className="w-10 2xl:w-24 shrink-0 pointer-events-none"></div>
        </div>
      </div>

      {/* BOTTOM FEATURES */}
      <div className="w-full max-w-[1440px] 2xl:max-w-[2200px] mx-auto px-6 md:px-12 2xl:px-24 mt-12 lg:mt-16 2xl:mt-24">
        <div className="border-t border-[#362C26]/10 pt-10 2xl:pt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 2xl:gap-12 lg:divide-x divide-[#362C26]/10">
          
          <div className="flex items-center gap-5 2xl:gap-8 sm:px-4 lg:px-8 2xl:px-12">
            <div className="w-12 h-12 2xl:w-16 2xl:h-16 rounded-full border border-[#362C26]/20 flex items-center justify-center text-[#362C26] shrink-0">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="2xl:w-8 2xl:h-8"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/></svg>
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] md:text-[11px] 2xl:text-[14px] font-bold uppercase tracking-widest text-[#362C26] mb-1 2xl:mb-2">VERSATILE SIZES</span>
              <span className="text-[11px] md:text-xs 2xl:text-base text-[#362C26]/70">Perfect for every space</span>
            </div>
          </div>

          <div className="flex items-center gap-5 2xl:gap-8 sm:px-4 lg:px-8 2xl:px-12">
            <div className="w-12 h-12 2xl:w-16 2xl:h-16 rounded-full border border-[#362C26]/20 flex items-center justify-center text-[#362C26] shrink-0">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="2xl:w-8 2xl:h-8"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] md:text-[11px] 2xl:text-[14px] font-bold uppercase tracking-widest text-[#362C26] mb-1 2xl:mb-2">PREMIUM QUALITY</span>
              <span className="text-[11px] md:text-xs 2xl:text-base text-[#362C26]/70">Built for perfection</span>
            </div>
          </div>

          <div className="flex items-center gap-5 2xl:gap-8 sm:px-4 lg:px-8 2xl:px-12">
            <div className="w-12 h-12 2xl:w-16 2xl:h-16 rounded-full border border-[#362C26]/20 flex items-center justify-center text-[#362C26] shrink-0">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="2xl:w-8 2xl:h-8"><path d="M6 3h12l4 6-10 13L2 9Z"/><path d="M11 3 8 9l4 13"/><path d="M13 3l3 6-4 13"/><path d="M2 9h20"/></svg>
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] md:text-[11px] 2xl:text-[14px] font-bold uppercase tracking-widest text-[#362C26] mb-1 2xl:mb-2">TIMELESS DESIGNS</span>
              <span className="text-[11px] md:text-xs 2xl:text-base text-[#362C26]/70">Endless possibilities</span>
            </div>
          </div>

          <div className="flex items-center gap-5 2xl:gap-8 sm:px-4 lg:px-8 2xl:px-12">
            <div className="w-12 h-12 2xl:w-16 2xl:h-16 rounded-full border border-[#362C26]/20 flex items-center justify-center text-[#362C26] shrink-0">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="2xl:w-8 2xl:h-8"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] md:text-[11px] 2xl:text-[14px] font-bold uppercase tracking-widest text-[#362C26] mb-1 2xl:mb-2">SUSTAINABLE CHOICE</span>
              <span className="text-[11px] md:text-xs 2xl:text-base text-[#362C26]/70">Crafted with care</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}