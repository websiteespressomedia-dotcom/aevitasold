"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import SplitType from "split-type";

// ─── Image Data ──────────────────────────────────────────────────────────────
const IMAGES = [
  { src: "/images/previews/high_glossy/CRYSTAL GOLD.jpg", alt: "Crystal Gold - Luxury Living Room" },
  { src: "/images/previews/Glossy/TRAVERTINO CLASSICO.jpg.jpg", alt: "Travertino Classico - Modern Interior" },
  { src: "/images/previews/carving/ADLINE STATUARIO_EN-CR.jpg.jpg", alt: "Adline Statuario - Premium Bathroom" },
  { src: "/images/previews/high_glossy/RAIN FOREST.jpg", alt: "Rain Forest - Open Kitchen" },
  { src: "/images/previews/carving/CORTEN BEIGE.jpg.jpg", alt: "Corten Beige - Architectural Space" },
  { src: "/images/previews/high_glossy/ARMANI TAUPE.jpg", alt: "Armani Taupe - High Gloss Interior" },
  { src: "/images/previews/Glossy/BELLAGIO CREMA.jpg.jpg", alt: "Bellagio Crema - Elegant Floor" },
  { src: "/images/previews/carving/MOCA RIVER.png.jpg", alt: "Moca River - Bedroom Preview" },
  { src: "/images/previews/high_glossy/PERSIAN BLUE.jpg", alt: "Persian Blue - Luxury Bathroom" },
  { src: "/images/previews/Glossy/TRI LITE GREY.jpg.jpg", alt: "Tri Lite Grey - Outdoor Terrace" },
  { src: "/images/previews/high_glossy/MOUNTAIN BLACK.jpg", alt: "Mountain Black - Commercial Space" },
  { src: "/images/previews/carving/ALEXA MOON_EN.jpg.jpg", alt: "Alexa Moon - Hotel Lobby" },
];

const FULL_IMAGE = {
  src: "/images/previews/high_glossy/ARMANI TAUPE.jpg",
  alt: "Armani Taupe high gloss porcelain tile — luxury interior by Aevitas Ceramics",
};

// ─── Magnetic Button Component ───────────────────────────────────────────────
function MagneticButton({ children, className, href, primary }: { children: React.ReactNode, className?: string, href: string, primary?: boolean }) {
  const btnRef = useRef<HTMLAnchorElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  
  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!btnRef.current || !textRef.current) return;
    const { width, height, left, top } = btnRef.current.getBoundingClientRect();
    const x = (e.clientX - (left + width / 2)) * 0.2;
    const y = (e.clientY - (top + height / 2)) * 0.2;
    
    gsap.to(btnRef.current, { x, y, duration: 0.6, ease: "power3.out" });
    gsap.to(textRef.current, { x: x * 0.5, y: y * 0.5, duration: 0.6, ease: "power3.out" });
  };
  
  const handleMouseLeave = () => {
    if (!btnRef.current || !textRef.current) return;
    gsap.to(btnRef.current, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1, 0.4)" });
    gsap.to(textRef.current, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1, 0.4)" });
  };

  return (
    <Link 
      href={href} 
      ref={btnRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative inline-flex items-center justify-center overflow-hidden transition-all duration-300 rounded-sm hover:scale-105 active:scale-95 will-change-transform ${className} ${
        primary 
          ? 'bg-stone-900 text-white hover:shadow-[0_0_24px_rgba(0,0,0,0.2)]' 
          : 'border border-stone-400 text-stone-800 hover:border-stone-900 hover:shadow-[0_0_20px_rgba(0,0,0,0.1)]'
      }`}
    >
      <span ref={textRef} className="relative z-10 will-change-transform">{children}</span>
    </Link>
  );
}

// ─── Hero Component ──────────────────────────────────────────────────────────
export default function Hero() {
  const outerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const kickerRef = useRef<HTMLParagraphElement>(null);
  const subRef = useRef<HTMLDivElement>(null);
  const fullImgRef = useRef<HTMLDivElement>(null);
  
  const colLeftRef = useRef<HTMLDivElement>(null);
  const colCenterRef = useRef<HTMLDivElement>(null);
  const colRightRef = useRef<HTMLDivElement>(null);

  // Split images into 3 columns
  const col1 = IMAGES.filter((_, i) => i % 3 === 0);
  const col2 = IMAGES.filter((_, i) => i % 3 === 1);
  const col3 = IMAGES.filter((_, i) => i % 3 === 2);

  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    if (!outerRef.current || !titleRef.current) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // 1. Initial Load Animation
    const split = new SplitType(titleRef.current, { types: 'chars,words' });
    
    gsap.set(fullImgRef.current, { scale: 1.05, opacity: 0 });
    gsap.set(split.chars, { y: 80, opacity: 0, rotateX: -40 });
    gsap.set(kickerRef.current, { y: 20, opacity: 0 });
    gsap.set(subRef.current, { opacity: 0, y: 30 });
    
    // Position columns slightly below to give a nice scroll entrance
    gsap.set([colLeftRef.current, colCenterRef.current, colRightRef.current], { y: "15vh" });

    const loadTl = gsap.timeline({ defaults: { ease: "power4.out" } });
    
    loadTl
      .to(fullImgRef.current, { scale: 1, opacity: 1, duration: 1.6 })
      .to(kickerRef.current, { y: 0, opacity: 1, duration: 1 }, "-=1.0")
      .to(split.chars, {
        y: 0,
        opacity: 1,
        rotateX: 0,
        stagger: 0.02,
        duration: 1.4,
      }, "-=1.0");

    // 2. Scroll-driven Sequence
    if (!prefersReduced) {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: outerRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
        }
      });

      // Part A: Fade/scale out full image, and transition text color to black (0 -> 25%)
      scrollTl.to(fullImgRef.current, {
        opacity: 0,
        scale: 1.05,
        duration: 0.25,
        ease: "none"
      }, 0);
      
      scrollTl.to([titleRef.current, kickerRef.current], {
        color: "#1c1917", // text-stone-900
        duration: 0.25,
        ease: "none"
      }, 0);

      // Part B: Move columns up at different speeds AND spread to the walls!
      
      // Left column: scrolls up and pushes slightly left to hug the wall
      scrollTl.to(colLeftRef.current, {
        yPercent: -35,
        xPercent: -15, // Spread to wall
        duration: 1,
        ease: "none"
      }, 0);

      // Center column: scrolls up faster
      scrollTl.to(colCenterRef.current, {
        yPercent: -65,
        duration: 1,
        ease: "none"
      }, 0);

      // Right column: scrolls up and pushes slightly right to hug the wall
      scrollTl.to(colRightRef.current, {
        yPercent: -35,
        xPercent: 15, // Spread to wall
        duration: 1,
        ease: "none"
      }, 0);

      // Part C: Subtitle and CTAs fade in right below the title (75 -> 100%)
      scrollTl.to(subRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.25,
        ease: "power2.out"
      }, 0.75);
    }
  }, { scope: outerRef });

  return (
    <div ref={outerRef} className="relative h-[400vh] w-full bg-[#F3F0EB]">
      {/* ── Pinned fullscreen section ── */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        
        {/* ── 3-Column Image Grid (Spread to walls) ── */}
        <div className="absolute inset-0 z-10 w-full h-[200vh] pointer-events-none flex justify-between px-0 pt-[10vh]">
          
          {/* Col 1 (Outer Left) - pulled completely to the left edge */}
          <div ref={colLeftRef} className="w-[30%] lg:w-[25%] flex flex-col gap-16 sm:gap-24 lg:gap-32 will-change-transform -ml-[5%]">
            {col1.map((img, i) => (
              <div key={i} className="relative overflow-hidden rounded-md shadow-2xl aspect-[3/4]">
                <Image src={img.src} alt={img.alt} fill className="object-cover" sizes="(max-width: 640px) 33vw, 25vw" priority={i < 2} />
              </div>
            ))}
          </div>

          {/* Col 2 (Center) - offset vertically to create staggered layout */}
          <div ref={colCenterRef} className="w-[30%] lg:w-[25%] flex flex-col gap-16 sm:gap-24 lg:gap-32 mt-[20vh] will-change-transform">
            {col2.map((img, i) => (
              <div key={i} className="relative overflow-hidden rounded-md shadow-2xl aspect-[4/5]">
                <Image src={img.src} alt={img.alt} fill className="object-cover" sizes="(max-width: 640px) 33vw, 25vw" priority={i < 2} />
              </div>
            ))}
          </div>

          {/* Col 3 (Outer Right) - pulled completely to the right edge */}
          <div ref={colRightRef} className="w-[30%] lg:w-[25%] flex flex-col gap-16 sm:gap-24 lg:gap-32 mt-[10vh] will-change-transform -mr-[5%]">
            {col3.map((img, i) => (
              <div key={i} className="relative overflow-hidden rounded-md shadow-2xl aspect-[3/4]">
                <Image src={img.src} alt={img.alt} fill className="object-cover" sizes="(max-width: 640px) 33vw, 25vw" priority={i < 2} />
              </div>
            ))}
          </div>

        </div>

        {/* ── Fullbleed Hero Image (starts on top, fades out) ── */}
        <div ref={fullImgRef} className="absolute inset-0 z-20 will-change-transform pointer-events-none">
          <Image src={FULL_IMAGE.src} alt={FULL_IMAGE.alt} fill priority quality={90} className="object-cover" sizes="100vw" />
          <div className="absolute inset-0 bg-black/25" />
        </div>

        {/* ── Soft radial gradient for text legibility over the scrolling grid ── */}
        <div className="absolute inset-0 z-25 bg-[radial-gradient(circle_at_center,rgba(243,240,235,0.85)_0%,rgba(243,240,235,0)_60%)] pointer-events-none" />

        {/* ── Center Content (Always on top) ── */}
        <div className="relative z-30 flex flex-col items-center justify-center w-full px-4 h-full pointer-events-none">
          
          <div className="flex flex-col items-center w-full text-white">
            <p ref={kickerRef} className="text-[9px] uppercase tracking-[0.5em] mb-6 font-medium">
              Est. 2012 · India
            </p>
            <h1 
              ref={titleRef} 
              className="text-[15vw] sm:text-[12vw] lg:text-[9.5vw] leading-[0.85] font-serif text-center tracking-tighter"
              style={{ perspective: "1000px" }}
            >
              <span className="block">Aevitas</span>
              <span className="block italic font-light">Ceramics</span>
            </h1>

            {/* Subtitle and CTAs grouped DIRECTLY below the title, exactly like the reference screenshot */}
            <div ref={subRef} className="mt-8 flex flex-col items-center gap-8 w-full pointer-events-auto">
              <p className="text-[10px] sm:text-[11px] lg:text-xs uppercase tracking-[0.4em] text-stone-800 text-center font-bold max-w-sm sm:max-w-md lg:max-w-none">
                Porcelain Tile Manufacturer &amp; Exporter
              </p>
              <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
                <MagneticButton href="/collections" primary className="px-8 sm:px-10 py-3.5 sm:py-4 text-[10px] sm:text-[11px] uppercase tracking-[0.25em] font-semibold w-full sm:w-auto">
                  Explore Collections
                </MagneticButton>
                <MagneticButton href="/contact" className="px-8 sm:px-10 py-3.5 sm:py-4 text-[10px] sm:text-[11px] uppercase tracking-[0.25em] font-semibold w-full sm:w-auto">
                  Trade Enquiry
                </MagneticButton>
              </div>
            </div>
          </div>
          
        </div>

      </div>
    </div>
  );
}
