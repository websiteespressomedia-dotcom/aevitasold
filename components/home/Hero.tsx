"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import SplitType from "split-type";
import Preloader from "@/components/common/Preloader";

// ─── Image Data (12 images for a long scroll, optimized for mobile) ───────────────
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

const FULL_VIDEO = {
  src: "/videos/Natural texture. Modern precision.The Liso Collection by Aevitas Ceramics delivers authentic sto.mp4",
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

  const [showPreloader, setShowPreloader] = useState(true);
  const [isReady, setIsReady] = useState(false);

  React.useEffect(() => {
    // Only show preloader once per session
    if (sessionStorage.getItem("aevitas_preloader_done")) {
      setShowPreloader(false);
      setIsReady(true);
    }
  }, []);

  // Split images into 3 columns
  const col1 = IMAGES.filter((_, i) => i % 3 === 0);
  const col2 = IMAGES.filter((_, i) => i % 3 === 1);
  const col3 = IMAGES.filter((_, i) => i % 3 === 2);

  useGSAP(() => {
    if (!isReady) return; // Wait for preloader to finish

    gsap.registerPlugin(ScrollTrigger);
    
    if (!outerRef.current || !titleRef.current) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // 1. Initial Load Animation
    const split = new SplitType(titleRef.current, { types: 'chars,words' });
    
    gsap.set(fullImgRef.current, { scale: 1.05, opacity: 0 });
    gsap.set(split.chars, { y: 80, opacity: 0, rotateX: -40 });
    gsap.set(kickerRef.current, { y: 20, opacity: 0 });
    gsap.set(subRef.current, { opacity: 0, y: 30 });
    
    // IMPORTANT SETUP FOR ALTERNATING SCROLL:
    // Left and Right columns start COMPLETELY off-screen ABOVE the screen
    gsap.set([colLeftRef.current, colRightRef.current], { yPercent: -100, y: 0 });
    // Center column starts COMPLETELY off-screen BELOW the screen
    gsap.set(colCenterRef.current, { yPercent: 0, y: "100vh" });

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

      // Part A: Full image fades out quickly
      scrollTl.fromTo(fullImgRef.current, 
        { opacity: 1, scale: 1 },
        {
          opacity: 0,
          scale: 1.05,
          duration: 0.1, 
          ease: "none",
          force3D: true
        }, 0);
      
      scrollTl.fromTo([titleRef.current, kickerRef.current], 
        { color: "#ffffff" },
        {
          color: "#4a3628", // Rich earthy brown
          duration: 0.1,
          ease: "none",
          force3D: true
        }, 0);

      // Part B: The Alternating Scroll!
      // Outer columns (1 and 3) move DOWN from completely out of frame (top)
      scrollTl.to([colLeftRef.current, colRightRef.current], {
        yPercent: -20, // Animates from -100 down to -20
        duration: 0.85,
        ease: "none",
        force3D: true
      }, 0.05);

      // Center column (2) moves UP from completely out of frame (bottom)
      scrollTl.to(colCenterRef.current, {
        yPercent: -80, // Animates from 0 up to -80
        y: "0vh",      // Animates from 100vh up to 0vh
        duration: 0.85,
        ease: "none",
        force3D: true
      }, 0.05);

      // Part C: The Grand Finale (Last 15% of the scroll)
      
      // 1. Remove the middle column (fades out completely)
      scrollTl.to(colCenterRef.current, {
        opacity: 0,
        duration: 0.05,
        ease: "power2.out",
        force3D: true
      }, 0.85);

      // 2. Spread first and last columns to the left and right walls
      scrollTl.to(colLeftRef.current, {
        x: "-12vw",
        duration: 0.1,
        ease: "power2.inOut",
        force3D: true
      }, 0.85);

      scrollTl.to(colRightRef.current, {
        x: "12vw",
        duration: 0.1,
        ease: "power2.inOut",
        force3D: true
      }, 0.85);

      // 3. Text description and 2 buttons show in the center space that just opened up
      scrollTl.to(subRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.1,
        ease: "power2.out",
        force3D: true
      }, 0.9);
    }
  }, { scope: outerRef, dependencies: [isReady] });

  return (
    <>
      {showPreloader && (
        <Preloader 
          onReadyToReveal={() => setIsReady(true)}
          onComplete={() => {
            setShowPreloader(false);
            sessionStorage.setItem("aevitas_preloader_done", "true");
          }} 
        />
      )}
      <div ref={outerRef} className="relative h-[600vh] w-full bg-[#F3F0EB]">
        {/* ── Pinned fullscreen section ── */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        
        {/* ── 3-Column Image Grid ── */}
        <div className="absolute inset-0 z-10 w-full h-[300vh] pointer-events-none flex justify-center gap-4 sm:gap-6 lg:gap-8 px-4 sm:px-8 lg:px-12">
          
          {/* Col 1 (Starts from Top, moves Down) */}
          <div ref={colLeftRef} className="w-[30%] lg:w-[25%] flex flex-col gap-6 sm:gap-10 lg:gap-16 will-change-transform">
            {col1.map((img, i) => (
              <div key={i} className="relative overflow-hidden rounded-md shadow-2xl aspect-[3/4]">
                <Image src={img.src} alt={img.alt} fill className="object-cover" sizes="(max-width: 640px) 33vw, 25vw" priority={i < 2} unoptimized={true} />
              </div>
            ))}
          </div>

          {/* Col 2 (Starts from Bottom, moves Up) */}
          <div ref={colCenterRef} className="w-[30%] lg:w-[25%] flex flex-col gap-6 sm:gap-10 lg:gap-16 mt-[10vh] will-change-transform">
            {col2.map((img, i) => (
              <div key={i} className="relative overflow-hidden rounded-md shadow-2xl aspect-[4/5]">
                <Image src={img.src} alt={img.alt} fill className="object-cover" sizes="(max-width: 640px) 33vw, 25vw" priority={i < 2} unoptimized={true} />
              </div>
            ))}
          </div>

          {/* Col 3 (Starts from Top, moves Down) */}
          <div ref={colRightRef} className="w-[30%] lg:w-[25%] flex flex-col gap-6 sm:gap-10 lg:gap-16 mt-[5vh] will-change-transform">
            {col3.map((img, i) => (
              <div key={i} className="relative overflow-hidden rounded-md shadow-2xl aspect-[3/4]">
                <Image src={img.src} alt={img.alt} fill className="object-cover" sizes="(max-width: 640px) 33vw, 25vw" priority={i < 2} unoptimized={true} />
              </div>
            ))}
          </div>

        </div>

        {/* ── Fullbleed Hero Video ── */}
        <div ref={fullImgRef} className="absolute inset-0 z-20 will-change-transform pointer-events-none bg-black">
          <video src={FULL_VIDEO.src} autoPlay loop muted playsInline className="object-cover w-full h-full" />
          <div className="absolute inset-0 bg-black/25" />
        </div>

        {/* ── Center Content ── */}
        <div className="relative z-30 flex flex-col items-center justify-center w-full px-4 h-full pointer-events-none">
          
          <div className="flex flex-col items-center w-full text-white">
            <p ref={kickerRef} className="text-[9px] uppercase tracking-[0.5em] mb-6 font-medium">
              Est. 2025 · India
            </p>
            <h1 
              ref={titleRef} 
              className="text-[15vw] sm:text-[12vw] lg:text-[9.5vw] leading-[0.85] font-serif text-center tracking-tighter"
              style={{ perspective: "1000px" }}
            >
              <span className="block">Aevitas</span>
              <span className="block italic font-light">Ceramics</span>
            </h1>

            {/* Subtitle and CTAs grouped directly below */}
            <div ref={subRef} className="mt-8 flex flex-col items-center gap-8 w-full pointer-events-auto opacity-0 translate-y-8">
              <p className="text-[10px] sm:text-[11px] lg:text-xs uppercase tracking-[0.4em] text-[#4a3628] text-center font-bold max-w-sm sm:max-w-md lg:max-w-none">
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
    </>
  );
}
